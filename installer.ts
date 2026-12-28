'use strict';

import fs from 'node:fs';
import { CoreInstaller, loopar } from 'loopar';
import { ensureRequirementTypes } from './modules/pwl-setup/shared/requirements.ts';

const STATEMENT = 'Capability Statement';
const SEEDED = ['models', 'contacts'];

const READ = ['view', 'list', 'search'];

/** Read-only access (view, list, search) to each document. */
const read = (...documents) => documents.flatMap(document => READ.map(action => ({document, action})));

/**
 * Day-to-day work on each document: everything except delete, bulkDelete,
 * rename and moderate (Manager only). Explicit actions instead of `*` + deny,
 * because a deny would also win over the Manager role for a user holding both.
 */
const WORK = ['view', 'list', 'search', 'create', 'update', 'print', 'addComment'];
// Workflow moves (`transition`) are granted per document below; the workflow
// itself narrows each transition to its allowed roles.
const work = (...documents) => documents.flatMap(document => WORK.map(action => ({document, action})));

/** E-signature requests sent for the rate contracts: read them, resend the link or revoke it. */
const SIGNATURES = [
    ...read('Signature Request'),
    {document: 'Signature Request', action: 'resend'},
    {document: 'Signature Request', action: 'revoke'},
];

/** erp CRM documents: Sales keeps the clients' customers, contacts and places (the sites' locations), the other roles read them. */
const CUSTOMERS_WORK = ['view', 'list', 'search', 'create', 'update'].flatMap(action =>
    ['Customer', 'Customer Contact', 'Customer Address'].map(document => ({document, action})));

/**
 * People are erp hr documents. Recruiting hires (openings, applicants,
 * employees and their documents); supervisors schedule shifts and submit
 * timesheets; the workflows keep approving, exporting and reopening for a
 * manager (see #grantWorkflows).
 */
const HIRING = [
    ...work('Job Opening', 'Job Applicant', 'Interview Evaluation', 'Employee', 'Employee Document'),
    {document: 'Job Applicant', action: 'transition'},
    ...read('Job Position', 'Employee Document Type'),
];
const SCHEDULING = [
    ...work('Shift', 'Timesheet', 'Employee Document'),
    {document: 'Timesheet', action: 'transition'},
    {document: 'Timesheet', action: 'generateWeek'},
    ...read('Employee', 'Job Position', 'Employee Document Type'),
];

/**
 * Transitions the erp keeps for its own manager roles, which the agency's
 * manager runs too: granted as the permission `transition:<Action>` on each
 * document (core workflow.js), so the erp's workflows name no role of this app.
 */
const MANAGER_TRANSITIONS = {
    Contract: ['Activate', 'Supersede', 'Terminate', 'Expire'],
    Timesheet: ['Approve', 'Reject', 'Mark exported'],
    'Job Applicant': ['Reopen'],
    Opportunity: ['Reopen'],
};
const MANAGER_MOVES = Object.entries(MANAGER_TRANSITIONS)
    .flatMap(([document, actions]) => actions.map(action => ({document, action: `transition:${action}`})));

/** Rate agreements are signed as erp Contracts (from the erp Contract Templates). */
const CONTRACTS = [
    ...work('Contract'),
    {document: 'Contract', action: 'transition'},
    ...read('Contract Template'),
];

/**
 * Client invoices are erp Invoices (generated from approved hours): work on
 * them, issue and send them, record and apply payments, credit them. Writing
 * a balance off stays with whoever holds an accounting role.
 */
const INVOICING = [
    ...work('Invoice', 'Payment'),
    ...['issue', 'send', 'cancel', 'price', 'creditNote', 'credits', 'openInvoices', 'applyCredit', 'unapplyCredit']
        .map(action => ({document: 'Invoice', action})),
    // Recording a payment is the Payment's: its own grants, not the invoice's.
    ...['receive', 'methods', 'post', 'cancel'].map(action => ({document: 'Payment', action})),
    ...read('Item', 'Payment Method', 'Payment Terms Template', 'Tax Template'),
];

/** Example process for the stations, created once (the admin may edit or delete it). */
const SAMPLE_PROCESS = {
    name: 'Vehicle Turn',
    active: 1,
    description: 'Sample: a returned rental car through wash, detail and inspection until it is ready to rent. Edit the stages to match each client.',
    stages: [
        {stage: 'Received', is_final: 0, target_minutes: 10},
        {stage: 'Washing', is_final: 0, target_minutes: 15},
        {stage: 'Detailing', is_final: 0, target_minutes: 20},
        {stage: 'Inspection', is_final: 0, target_minutes: 5},
        {stage: 'Ready', is_final: 1, target_minutes: null},
    ],
};

export default class installer extends CoreInstaller {
    constructor(props) {
        super(props);
    }

    async install(...args) {
        const result = await super.install(...args);
        await this.#statementRows();
        return result;
    }

    /**
     * The installer writes a record's own fields, not its child tables: the
     * capability statement's service models and contacts come from
     * installer.json here, only while the record has none (rows edited in
     * the desk stay). Idempotent.
     */
    async #statementRows() {
        try {
            if (!loopar.getRef(STATEMENT)) return;
            const { documents = {} } = JSON.parse(fs.readFileSync(new URL('./installer.json', import.meta.url), 'utf8'));
            for (const [key, data] of Object.entries(documents)) {
                if (!key.startsWith(`${STATEMENT}:`)) continue;
                const doc = await loopar.getDocument(STATEMENT, data.name, null, { ifNotFound: null });
                if (!doc) continue;
                let changed = false;
                for (const table of SEEDED) {
                    const rows = await doc[table];
                    const current = Array.isArray(rows) ? rows : loopar.utils.isJSON(rows) ? JSON.parse(rows) : [];
                    if (current.length || !Array.isArray(data[table]) || !data[table].length) continue;
                    doc[table] = data[table];
                    changed = true;
                }
                if (changed) await doc.save({ validate: false, forceChildren: true });
            }
        } catch (e) {
            console.error('[pwl] capability statement rows not seeded:', e.message);
        }
    }

    async installData(reinstall = false) {
        const result = await super.installData(reinstall);
        // Documents with child rows can't come from installer.json without
        // being re-applied on every update, so the sample is created here.
        if (!(await loopar.db.count('Pwl Process', {name: SAMPLE_PROCESS.name}))) {
            const process = await loopar.newDocument('Pwl Process', SAMPLE_PROCESS);
            await process.save({validate: false, forceChildren: true});
        }
        // The agency's requirements to work (I-9, background check, drug test): erp records.
        await ensureRequirementTypes();
        return result;
    }

    /**
     * Application roles (seeded idempotently by CoreInstaller.seedRoles).
     * By convention CoreInstaller also seeds "Pwl Manager" (the whole
     * app, including Settings and deletes) and
     * "Pwl User" (reads everything, edits only its own records).
     *
     * Job roles below follow the business flow. Nobody but the Manager
     * deletes or renames records or edits Pwl Settings.
     * Child tables (lines, worker positions) are saved through their parent
     * and need no grant of their own. Clients' companies and contacts are
     * core Customers / Customer Contacts, granted explicitly below.
     */
    static roles = [
        {
            // Convention role, declared to add what the agency's manager runs
            // in the erp: its module roles for customers and the pipeline
            // (CRM), rate contracts, billing and people (HR), each with
            // everything but restricted actions (write-offs, billing setup).
            name: 'Pwl Manager',
            description: 'Full access to every document of the Pwl app, plus the erp customers, contracts, billing and people it runs, and the e-signature requests it sends.',
            is_system_role: 1,
            includes: ['CRM Manager', 'Contracts Manager', 'Billing Manager', 'HR Manager'],
            grants: [
                {document: 'App:pwl', action: '*'},
                ...SIGNATURES,
                ...MANAGER_MOVES,
            ],
        },
        {
            name: 'Pwl Sales',
            description: 'Sells and bills the service: website inquiries (review, convert, discard), opportunities (pipeline), rate agreements and their contracts (e-signature), client invoices (generated from approved hours), clients, their sites and locations. Reads positions, job openings, workers and contract templates.',
            is_system_role: 1,
            grants: [
                ...work('Pwl Inquiry', 'Pwl Opportunity', 'Pwl Client', 'Pwl Site'),
                {document: 'Pwl Inquiry', action: 'transition'},
                // The pipeline itself is the erp Opportunity.
                ...work('Opportunity'),
                {document: 'Opportunity', action: 'transition'},
                ...work('Pwl Rate Agreement'),
                ...CUSTOMERS_WORK,
                ...CONTRACTS,
                ...read('Timesheet'),
                {document: 'Timesheet', action: 'generateInvoices'},
                ...INVOICING,
                ...read('Pwl Worker', 'Job Position', 'Job Opening', 'Employee', 'Shift'),
                ...SIGNATURES,
            ],
        },
        {
            name: 'Pwl Recruiter',
            description: 'Hires the workforce: job openings, applicants (screening to Hire), employees, their documents and their worker records. Reads clients, sites and positions.',
            is_system_role: 1,
            grants: [
                ...work('Pwl Applicant', 'Pwl Worker'),
                ...HIRING,
                {document: 'Employee', action: 'sendClockLink'},
                ...read('Job Position', 'Pwl Site', 'Pwl Client', 'Shift', 'Customer', 'Customer Address'),
            ],
        },
        {
            name: 'Pwl Supervisor',
            description: 'Runs a site day to day: schedules shifts and assignments, records check-in/out, sends clock links, sets up scanning stations, submits weekly timesheets and keeps worker documents up to date.',
            is_system_role: 1,
            grants: [
                ...read('Pwl Worker', 'Pwl Site', 'Pwl Client', 'Job Position', 'Customer', 'Customer Address'),
                ...SCHEDULING,
                ...work('Pwl Station', 'Pwl Unit'),
                ...read('Pwl Process', 'Pwl Unit Event'),
                {document: 'Pwl Station', action: 'linkDevice'},
                {document: 'Pwl Station', action: 'useThisDevice'},
                {document: 'Employee', action: 'sendClockLink'},
            ],
        },
    ];
}
