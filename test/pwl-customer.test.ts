import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { loopar } from "loopar";
import { bootTestTenant } from "loopar/testing";

/*
 * The agency on the core Customer: a Pwl Client keeps only the agency's
 * data and a `customer` link. Covers the
 * readers (title, select search, billing contact) and the inquiry flow.
 */

const root = process.cwd();
const pwl = (...p) => import(path.join(root, "apps", "pwl", ...p));

let t;
let Installer;
let clients;
before(async () => {
  t = await bootTestTenant({ apps: ["erp"] });
  ({ default: Installer } = await pwl("installer.ts"));
  clients = await pwl("modules", "pwl-setup", "shared", "clients.ts");
  await t.run(() => new Installer({ app_name: "pwl" }).install());
});
after(async () => { await t?.teardown(); });

test("the client's title and select search follow the Customer name", async () => {
  await t.run(async () => {
    const acme = await clients.createClient({
      customer: { customer_name: "Acme Parking", email: "jane@acme.test" },
      contact: { full_name: "Jane Boss", job_title: "CFO", email: "jane@acme.test" },
      client: { status: "Active", industry: "Parking" },
    });
    assert.equal((await clients.clientBillingContact(acme)).email, "jane@acme.test");
    const doc = await loopar.newDocument("Pwl Client");
    assert.deepEqual(await doc.titlesFor([acme]), { [acme]: "Acme Parking" });

    const found = await doc.getListToSelectElement("Parking");
    assert.deepEqual(found.title_fields, ["customer_name"]);
    assert.deepEqual(found.rows.map((r) => [r.name, r.customer_name]), [[acme, "Acme Parking"]]);
    assert.equal((await doc.getListToSelectElement("nothing-like-this")).rows.length, 0);

    const customer = (await loopar.db.getRow("Pwl Client", acme, ["customer"])).customer;
    const twin = await loopar.newDocument("Pwl Client", { customer, status: "Prospect" });
    await assert.rejects(twin.save(), new RegExp(`already is Pwl Client ${acme}`));
  });
});

test("an inquiry creates the client, its Customer and the sender as primary contact", async () => {
  await t.run(async () => {
    const name = await clients.createClient({
      customer: { customer_name: "Globex Fleet", email: "Sam@globex.test", phone: "555-0200" },
      contact: { full_name: "Sam Lee", job_title: "Fleet Manager", email: "Sam@globex.test", phone: "555-0200" },
      client: { status: "Prospect", notes: "From inquiry" },
    });
    assert.equal(await clients.findClientByCompany("Globex Fleet"), name);
    assert.equal(await clients.clientName(name), "Globex Fleet");

    const people = await clients.clientContacts(name);
    assert.deepEqual(people.map((p) => [p.full_name, p.email, p.job_title, p.is_primary]), [["Sam Lee", "sam@globex.test", "Fleet Manager", 1]]);
    const customer = await clients.clientCustomer(name, ["customer_type", "phone"]);
    assert.equal(customer.customer_type, "Company");
  });
});
