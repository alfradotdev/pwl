import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { loopar } from "loopar";
import { bootTestTenant } from "loopar/testing";

/*
 * One app for the whole company: the website and the agency's system install
 * together on top of the erp. The site's menu and forms point at pages and
 * entities the app ships, an update changes nothing, and an uninstall leaves
 * the tenant's users and email accounts alone.
 */

const root = process.cwd();
const q = () => loopar.db.qx();
let t, Installer;

before(async () => {
  t = await bootTestTenant({ apps: ["erp"] });
  ({ default: Installer } = await import(path.join(root, "apps", "pwl", "installer.ts")));
  await t.run(() => new Installer({ app_name: "pwl" }).install());
});
after(async () => { await t?.teardown(); });

const roles = async () => (await q()("Role").where({ app: "pwl" }).select("name")).map((r) => r.name).sort();

test("the app installs its modules, roles, workflow, services and sample process", async () => {
  await t.run(async () => {
    const modules = (await q()("Module").where({ app_name: "pwl" }).select("name")).map((m) => m.name).sort();
    assert.deepEqual(modules, ["pwl", "pwl-operations", "pwl-recruiting", "pwl-sales", "pwl-setup"]);
    assert.deepEqual(await roles(), ["Pwl Manager", "Pwl Recruiter", "Pwl Sales", "Pwl Supervisor", "Pwl User"]);
    assert.equal(await loopar.db.count("Workflow", { name: "Pwl Inquiry" }), 1);
    assert.equal(await loopar.db.count("Pwl Process", { name: "Vehicle Turn" }), 1);
    assert.equal(loopar.getRef("Staffing Client"), null, "it needs no other vertical");
  });
});

test("installer.json lists every entity of the app (one missing makes each update rewrite the file)", async () => {
  const { App, documents } = JSON.parse(fs.readFileSync(path.join(root, "apps", "pwl", "installer.json"), "utf8"));
  assert.deepEqual(App.requires, ["erp"]);
  const listed = new Set(Object.keys(documents).map((key) => key.split(":").slice(1).join(":")));
  await t.run(async () => {
    assert.deepEqual(loopar.getEntities("pwl").map((e) => e.name).filter((name) => !listed.has(name)), []);
  });
});

test("every page of the site's menu and every form in its pages exists", async () => {
  await t.run(async () => {
    const { id } = await q()("App").where({ name: "pwl" }).first("id");
    const pages = (await q()("Menu Item").where({ parent_document: "App", parent_id: id }).select("page")).map((m) => m.page).filter(Boolean);
    assert.ok(pages.includes("Pwl Station Kiosk"));
    // "Meeting Room" is the optional meet app's: its route answers only where that app is installed.
    for (const page of pages.filter((p) => p !== "Meeting Room")) assert.ok(loopar.getRef(page), `page ${page}`);
    for (const form of ["Pwl Applicant", "Pwl Inquiry"]) assert.ok(loopar.getRef(form), `form ${form}`);
  });
});

test("an update keeps the data; an uninstall keeps users and email accounts, and the app installs again", async () => {
  await t.run(async () => {
    const user = await loopar.newDocument("User");
    Object.assign(user, {
      name: "ana@pwl.test", email: "ana@pwl.test", first_name: "Ana", user_type: "System",
      password: "Desk-Pass-123!", confirm_password: "Desk-Pass-123!", __document_status__: "Active",
    });
    await user.save({ validate: false });
    await loopar.db.insertRow("Email Account", { name: "Hello", web_app: "pwl", enabled: 1 });
  });
  const kept = () => t.run(async () => [
    await loopar.db.count("User", { name: "ana@pwl.test" }),
    (await q()("Email Account").where({ name: "Hello" }).first("web_app"))?.web_app,
  ]);

  await t.run(() => new Installer({ app_name: "pwl" }).install(true));
  assert.deepEqual(await kept(), [1, "pwl"]);
  await t.run(async () => assert.equal(await loopar.db.count("Pwl Process", { name: "Vehicle Turn" }), 1));

  await t.run(() => new Installer({ app_name: "pwl" }).unInstall());
  assert.deepEqual(await kept(), [1, "pwl"]);
  await t.run(async () => assert.equal(loopar.getRef("Pwl Client"), null));

  await t.run(() => new Installer({ app_name: "pwl" }).install());
  assert.deepEqual(await kept(), [1, "pwl"]);
  await t.run(async () => assert.equal((await roles()).length, 5));
});
