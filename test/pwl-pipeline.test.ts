import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { loopar, applyTransition } from "loopar";
import { bootTestTenant } from "loopar/testing";

/*
 * The sales pipeline is the erp Opportunity: a deal with a Customer or a
 * prospect, moved through its workflow; winning a prospect makes it a
 * Customer. A Pwl Opportunity details a deal (the staff a client asks
 * for), shares its code and reacts when it is won.
 */

const root = process.cwd();
const pwl = (...p) => import(path.join(root, "apps", "pwl", ...p));
const q = () => loopar.db.qx();
const move = async (name?, action?, values: Record<string, any> = {}) => applyTransition(await loopar.getDocument("Opportunity", name), action, values, { system: true });

let t, Installer, clients, client, customer;

before(async () => {
  t = await bootTestTenant({ apps: ["erp"] });
  ({ default: Installer } = await pwl("installer.ts"));
  await t.run(() => new Installer({ app_name: "pwl" }).install());
  clients = await pwl("modules", "pwl-setup", "shared", "clients.ts");
  await t.run(async () => {
    (loopar.mail as any).send = async () => ({ ok: true });
    client = await clients.createClient({ customer: { customer_name: "Acme Rentals", email: "ap@acme.test" }, client: { status: "Prospect" } });
    customer = await clients.clientCustomerName(client);
    const item = await loopar.newDocument("Item", { name: "Porter hour", item_name: "Porter", item_type: "Service", rate: 25 });
    await item.save();
    const job = await loopar.newDocument("Job Position", { name: "Porter", active: 1, default_pay_rate: 15, item: "Porter hour" });
    await job.save();
  });
});
after(async () => { await t?.teardown(); });

test("an erp opportunity is a deal with a customer or a prospect; winning a prospect makes it a customer", async () => {
  await t.run(async () => {
    await assert.rejects((await loopar.newDocument("Opportunity", { title: "Nobody" })).save(), /Choose the customer, or name the prospect/);
    const deal = await loopar.newDocument("Opportunity", { title: "Beta fleet wash", prospect_name: "Beta Fleet", contact_name: "Bo Beta", email: "Bo@beta.test", probability: 140, expected_value: 5000 });
    await deal.save();
    assert.match(deal.name, /^OPP-/);
    const row = await q()("Opportunity").where({ name: deal.name }).first();
    assert.deepEqual([row.stage, row.email, Number(row.probability)], ["New", "bo@beta.test", 100]);

    await assert.rejects(move(deal.name, "Mark lost"), /Lost reason is required/i);
    await move(deal.name, "Mark contacted");
    await move(deal.name, "Send proposal");
    await move(deal.name, "Mark won");
    const won = await q()("Opportunity").where({ name: deal.name }).first();
    const made = await q()("Customer").where({ name: won.customer }).first();
    assert.deepEqual([won.stage, made.customer_name, made.email], ["Won", "Beta Fleet", "bo@beta.test"]);
  });
});

test("a Pwl Opportunity opens its erp opportunity with the same code and feeds its value; winning activates the client and drafts the rates", async () => {
  await t.run(async () => {
    const doc = await loopar.newDocument("Pwl Opportunity", { client, expected_start: "2026-12-01", lines: [{ position: "Porter", headcount: 2, hours_per_week: 40 }] });
    doc.opportunityDefaults = { title: "Acme — porters", source: "Referral", notes: "Met at the expo." };
    await doc.save();

    const deal = await q()("Opportunity").where({ name: doc.name }).first();
    assert.equal(doc.opportunity, doc.name);
    assert.deepEqual([deal.title, deal.stage, deal.customer, deal.source, Number(deal.expected_value), deal.value_period, deal.generator_document, deal.generator_name, deal.notes],
      ["Acme — porters", "New", customer, "Referral", 2000, "Per week", "Pwl Opportunity", doc.name, "Met at the expo."]);
    assert.deepEqual(await (await loopar.newDocument("Pwl Opportunity")).titlesFor([doc.name]), { [doc.name]: "Acme — porters" });

    // The deal's value follows the requested staff while it is open.
    const stored = await loopar.getDocument("Pwl Opportunity", doc.name);
    stored.lines = [{ position: "Porter", headcount: 3, hours_per_week: 40, bill_rate: 30 }];
    await stored.save();
    assert.equal(Number((await q()("Opportunity").where({ name: doc.name }).first()).expected_value), 3600);
    assert.equal(Number((await q()("Opportunity").count({ c: "*" }).where({ generator_document: "Pwl Opportunity" }).first()).c), 1);

    await move(doc.name, "Qualify");
    await move(doc.name, "Send proposal");
    await move(doc.name, "Mark won");
    assert.equal(await loopar.db.getValue("Pwl Client", "status", client), "Active");
    const agreement = await q()("Pwl Rate Agreement").where({ opportunity: doc.name }).first();
    const contract = await q()("Contract").where({ name: agreement.contract }).first();
    assert.deepEqual([agreement.client, contract.status, contract.title, String(contract.valid_from).slice(0, 10)], [client, "Draft", "Acme Rentals rates", "2026-12-01"]);
    const { id } = agreement;
    const rate = await q()("Pwl Rate Line").where({ parent_document: "Pwl Rate Agreement", parent_id: id }).first();
    assert.deepEqual([rate.position, Number(rate.bill_rate)], ["Porter", 30]);
    await assert.rejects((await loopar.getDocument("Pwl Opportunity", doc.name)).delete(), /is Won/);
  });
});

test("a deal isn't won without its requested staff; deleting an open Pwl Opportunity takes its deal along", async () => {
  await t.run(async () => {
    const doc = await loopar.newDocument("Pwl Opportunity", { client });
    await doc.save();
    assert.equal((await q()("Opportunity").where({ name: doc.name }).first()).title, "Acme Rentals — staffing");
    await move(doc.name, "Mark contacted");
    await move(doc.name, "Send proposal");
    await assert.rejects(move(doc.name, "Mark won"), /Add the requested staff/);
    await (await loopar.getDocument("Pwl Opportunity", doc.name)).delete();
    assert.ok((await q()("Opportunity").where({ name: doc.name }).first()).__deleted_at__);
  });
});

test("a website inquiry becomes a Pwl Opportunity and its erp deal", async () => {
  await t.run(async () => {
    const inquiry = await loopar.newDocument("Pwl Inquiry", { company_name: "Gamma Parking", contact_name: "Gia Gamma", email: "gia@gamma.test", phone: "555-0133", message: "We need porters for our decks.", headcount: 4 });
    await inquiry.save();
    await applyTransition(await loopar.getDocument("Pwl Inquiry", inquiry.name), "Create opportunity", {}, { system: true });
    const converted = await q()("Pwl Inquiry").where({ name: inquiry.name }).first();
    const deal = await q()("Opportunity").where({ name: converted.opportunity }).first();
    const detail = await q()("Pwl Opportunity").where({ name: converted.opportunity }).first();
    assert.deepEqual([converted.stage, deal.title, deal.source, detail.inquiry, await clients.clientName(detail.client)], ["Converted", "Gamma Parking", "Website", inquiry.name, "Gamma Parking"]);
    assert.match(deal.notes, /Headcount: 4\n\nWe need porters for our decks\./);
  });
});
