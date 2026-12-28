import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { loopar, applyTransition } from "loopar";
import { bootTestTenant } from "loopar/testing";

/*
 * The agency on the erp places and contracts: a Pwl Site links a
 * Customer Address of its client's Customer; a Rate Agreement keeps the
 * rates and is signed as an erp Contract (created with it), whose state and
 * validity decide whether the rates apply.
 */

const root = process.cwd();
const pwl = (...p) => import(path.join(root, "apps", "pwl", ...p));
const erp = (...p) => import(path.join(root, "apps", "erp", "modules", ...p));
const q = () => loopar.db.qx();

let t, Installer, clients, rates, addresses;
let client, customer, place, site;

const withWebsite = async (fn?) => {
  const previous = loopar.webApp;
  loopar.webApp = { name: "site", menu_items: [{ page: "Document Signing", link: "sign" }] };
  try { return await fn(); } finally { loopar.webApp = previous; }
};
const contractOf = async (agreement?) => (await q()("Pwl Rate Agreement").where({ name: agreement }).first()).contract;
const move = async (contract?, action?) => withWebsite(async () => applyTransition(await loopar.getDocument("Contract", contract), action, {}, { system: true }));

before(async () => {
  t = await bootTestTenant({ apps: ["erp"] });
  ({ default: Installer } = await pwl("installer.ts"));
  await t.run(() => new Installer({ app_name: "pwl" }).install());
  clients = await pwl("modules", "pwl-setup", "shared", "clients.ts");
  rates = await pwl("modules", "pwl-setup", "shared", "rates.ts");
  addresses = await erp("crm", "addresses.ts");

  await t.run(async () => {
    const settings = await loopar.getDocument("Email Settings");
    Object.assign(settings, { host: "smtp.test", port: 465, secure: 1, from_name: "T", from_email: "t@loopar.test" });
    await settings.save();
    (loopar.mail as any).getTransporter = async () => ({ sendMail: async () => ({ messageId: "m" }) });
    const sendLater = loopar.mail.sendLater.bind(loopar.mail);
    loopar.mail.sendLater = async (email) => { const queued = await sendLater(email); await queued.delivery; return queued; };

    const company = await loopar.getDocument("Company");
    Object.assign(company, { company_name: "Primstone", address: "10 Peachtree St", city: "Atlanta", state: "GA", postal_code: "30303" });
    await company.save();
    for (const [name, kind, title, body] of [
      ["MSA", "Master Agreement", "Master Services Agreement", "{{company.name}} staffs {{customer.name}}."],
      ["Rates", "Rate Schedule", "Rate Schedule", "Rates of {{agreement.name}} at {{agreement.site}}:\n\n{{rates_table}}"],
    ]) {
      const doc = await loopar.newDocument("Contract Template", { name, kind, document_title: title, body, active: 1, sign_once: name === "MSA" ? 1 : 0 });
      await doc.save();
    }

    client = await clients.createClient({ customer: { customer_name: "Acme Rentals", email: "ap@acme.test" }, client: { status: "Prospect" } });
    customer = await clients.clientCustomerName(client);
    place = await addresses.createAddress({ customer, title: "ATL Rental Car Center", address: "2 Rental Car Dr", city: "Atlanta", latitude: 33.6407, longitude: -84.4277, geofence_radius_m: 200, notes: "Badge at gate B" });
    const doc = await loopar.newDocument("Pwl Site", { customer_address: place, client, status: "Active" });
    await doc.save();
    site = doc.name;
    const item = await loopar.newDocument("Item", { name: "Porter hour", item_name: "Porter", item_type: "Service", rate: 20 });
    await item.save();
    const job = await loopar.newDocument("Job Position", { name: "Porter", active: 1, default_pay_rate: 14, item: "Porter hour" });
    await job.save();
  });
});
after(async () => { await t?.teardown(); });

test("a site is a place of its client's customer: its title is the location's, one site per location", async () => {
  await t.run(async () => {
    const { siteName, siteWithPlace } = await pwl("modules", "pwl-setup", "shared", "sites.ts");
    assert.equal(await siteName(site), "ATL Rental Car Center");
    const full = await siteWithPlace(site);
    assert.deepEqual([full.title, Number(full.latitude), Number(full.geofence_radius_m), full.address_line], ["ATL Rental Car Center", 33.6407, 200, "2 Rental Car Dr, Atlanta"]);

    const doc = await loopar.newDocument("Pwl Site");
    assert.deepEqual(await doc.titlesFor([site]), { [site]: "ATL Rental Car Center" });
    const found = await doc.getListToSelectElement("Rental Car");
    assert.deepEqual(found.rows.map((r) => [r.name, r.title]), [[site, "ATL Rental Car Center"]]);

    const twice = await loopar.newDocument("Pwl Site", { customer_address: place, client });
    await assert.rejects(twice.save(), /already is site/);
    const otherClient = await clients.createClient({ customer: { customer_name: "Other Co" } });
    const wrong = await loopar.newDocument("Pwl Site", { customer_address: place, client: otherClient });
    await assert.rejects(wrong.save(), /not an address of the client's customer/);
  });
});

test("a rate agreement opens its Draft contract; the rates apply once it is signed, frozen until revised", async () => {
  await t.run(async () => {
    const agreement = await loopar.newDocument("Pwl Rate Agreement", { client, site, lines: [{ position: "Porter", bill_rate: 30, pay_rate: 18 }] });
    agreement.contractDefaults = { title: "Acme airport rates", valid_from: "2026-11-01" };
    await agreement.save();

    const contract = await contractOf(agreement.name);
    const row = await q()("Contract").where({ name: contract }).first();
    assert.deepEqual([row.status, row.title, row.customer, row.address, row.template, String(row.valid_from).slice(0, 10), row.generator_document, row.generator_name],
      ["Draft", "Acme airport rates", customer, place, "Rates", "2026-11-01", "Pwl Rate Agreement", agreement.name]);
    assert.deepEqual(await (await loopar.newDocument("Pwl Rate Agreement")).titlesFor([agreement.name]), { [agreement.name]: "Acme airport rates" });

    // A Draft contract prices nothing: the position's default applies.
    assert.deepEqual(await rates.pwlRates({ location: place, position: "Porter", date: "2026-11-10" }), { agreement: null, bill_rate: 20, pay_rate: null, overtime_multiplier: null });

    await move(contract, "Send for signature");
    const request = await loopar.getDocument("Signature Request", (await q()("Contract").where({ name: contract }).first()).signature_request);
    assert.match(request.content_html, /Primstone staffs Acme Rentals\./, "the client's first contract carries the MSA");
    assert.match(request.content_html, new RegExp(`Rates of ${agreement.name} at ATL Rental Car Center`));
    assert.match(request.content_html, /Porter.*\$30\.00.*\$45\.00/s);
    await withWebsite(() => request.sign({ signed_name: "Jane Boss", agree: true }));

    assert.equal(await loopar.db.getValue("Contract", "status", contract), "Active");
    assert.equal(await loopar.db.getValue("Pwl Client", "status", client), "Active", "a signed contract activates the prospect");
    const priced = await rates.pwlRates({ location: place, position: "Porter", date: "2026-11-10" });
    assert.deepEqual([priced.agreement, priced.bill_rate, priced.pay_rate], [agreement.name, 30, 18]);
    assert.equal((await rates.pwlRates({ location: place, position: "Porter", date: "2026-10-31" })).agreement, null, "outside its validity");

    // Signed: the rates stay what the client signed.
    const signed = await loopar.getDocument("Pwl Rate Agreement", agreement.name);
    signed.lines = [{ position: "Porter", bill_rate: 99 }];
    await signed.save();
    assert.equal((await rates.pwlRates({ location: place, position: "Porter", date: "2026-11-10" })).bill_rate, 30);
    await assert.rejects(signed.delete(), /is Active/);

    // Superseded: the agreement follows the new version; the rates reopen and no longer apply until it is signed.
    await move(contract, "Supersede");
    const next = await contractOf(agreement.name);
    assert.equal(next, `${contract}-1`);
    assert.equal(await loopar.db.getValue("Contract", "status", contract), "Superseded");
    const draft = await loopar.getDocument("Pwl Rate Agreement", agreement.name);
    draft.lines = [{ position: "Porter", bill_rate: 32, pay_rate: 18 }];
    await draft.save();
    assert.equal((await rates.pwlRates({ location: place, position: "Porter", date: "2026-11-10" })).bill_rate, 20);
    await move(next, "Activate");
    assert.equal((await rates.pwlRates({ location: place, position: "Porter", date: "2026-11-10" })).bill_rate, 32);
  });
});

test("an agreement without rates can't send its contract; deleting it takes its Draft contract along", async () => {
  await t.run(async () => {
    const empty = await loopar.newDocument("Pwl Rate Agreement", { client });
    await empty.save();
    const contract = await contractOf(empty.name);
    assert.equal(await loopar.db.getValue("Contract", "address", contract), null, "client-wide");
    await assert.rejects(move(contract, "Activate"), /Add at least one rate/);
    await (await loopar.getDocument("Pwl Rate Agreement", empty.name)).delete();
    assert.ok((await q()("Contract").where({ name: contract }).first()).__deleted_at__, "its Draft contract is deleted too");
  });
});
