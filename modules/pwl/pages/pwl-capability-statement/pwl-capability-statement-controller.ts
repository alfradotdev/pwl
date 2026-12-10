'use strict';

import { PageController, loopar, getCompany, fileManager } from 'loopar';

// What the public sheet may show of the Company record.
const COMPANY_FIELDS = ['company_name', 'legal_name', 'email', 'phone', 'website', 'address', 'city', 'state', 'postal_code'];

const STATEMENT = 'Capability Statement';
const STATEMENT_FIELDS = [
    'headline', 'subhead', 'ownership', 'overview',
    'visibility_title', 'visibility_text', 'visibility_closing',
    'differentiators', 'industries', 'approach',
    'naics_primary', 'naics_additional', 'certifications_note',
    'sam_status', 'uei', 'cage_code', 'duns', 'certifications_pending',
];
// Text fields that hold one item per line.
const LISTS = ['differentiators', 'industries', 'approach', 'naics_additional'];

const firstSrc = (files?) => fileManager.getMappedFiles(files)[0]?.src || null;
const lines = (text?) => String(text || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
const childRows = async (entity?, parentId?, fields?) => (parentId
    ? await loopar.db.getAll(entity, fields, { parent_document: STATEMENT, parent_id: parentId }, { orderBy: [{ column: 'id', order: 'asc' }] })
    : []);

export default class PwlCapabilityStatementController extends PageController {
    constructor(props){
        super(props);
    }

    /**
     * Everything the sheet shows, read live: the website's published
     * Capability Statement record (wording, service models, strengths,
     * NAICS, registration, contacts — edited in the desk), the services the site publishes
     * (its core capabilities, except those a service model links to) and the
     * Company record (address, website). Data endpoint: no `message` key, so
     * the client keeps the payload.
     */
    async publicActionStatement() {
        const webApp: Record<string, any> = loopar.webApp || {};
        const [company, rows, [record]] = await Promise.all([
            getCompany(),
            loopar.db.getAll('Service', ['name', 'title', 'tagline', 'summary', 'order'], { app: webApp.name, published: 1 }),
            loopar.getRef(STATEMENT)
                ? loopar.db.getAll(STATEMENT, ['id', 'name', ...STATEMENT_FIELDS], { app: webApp.name, published: 1 }, { orderBy: [{ column: 'id', order: 'asc' }] })
                : [[]],
        ]);

        const [models, contacts] = await Promise.all([
            childRows('Capability Statement Model', record?.id, ['title', 'description', 'service']),
            childRows('Capability Statement Contact', record?.id, ['full_name', 'title', 'email', 'phone']),
        ]);
        const modelServices = new Set<any>(models.map((m) => m.service).filter(Boolean));

        // Each other published service is a capability: its title and one
        // line (its tagline; the summary while it has none).
        const services = [...rows]
            .filter((row) => row.title && !modelServices.has(row.name))
            .sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
            .map((row) => ({ title: row.title, line: String(row.tagline || row.summary || '').trim() }));

        const statement = record
            ? Object.fromEntries(STATEMENT_FIELDS.map((f) => [f, LISTS.includes(f) ? lines(record[f]) : String(record[f] || '').trim()]))
            : null;

        return {
            statement: statement && {
                ...statement,
                models: models.map((m) => ({ title: m.title, description: m.description || '' })),
                contacts: contacts.map((c) => ({ name: c.full_name, title: c.title || '', email: c.email || '', phone: c.phone || '' })),
            },
            services,
            company: Object.fromEntries(COMPANY_FIELDS.map((field) => [field, company?.[field] || ''])),
            // The sheet's header is white: the regular logo.
            logo: firstSrc(webApp.logo) || firstSrc(webApp.logo_dark),
        };
    }
}
