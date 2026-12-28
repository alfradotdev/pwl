import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { loopar, applyTransition } from "loopar";
import { bootTestTenant } from "loopar/testing";

/*
 * The agency on the erp hr module: a Pwl Worker is an Employee (same
 * code) with the agency's data; a website application opens a Job
 * Applicant and hiring makes the worker; the phone clock and the stations
 * work on erp Shifts.
 */

const root = process.cwd();
const pwl = (...p) => import(path.join(root, "apps", "pwl", ...p));
const erp = (...p) => import(path.join(root, "apps", "erp", "modules", ...p));
const q = () => loopar.db.qx();
const move = async (entity?, name?, action?, values: Record<string, any> = {}) => applyTransition(await loopar.getDocument(entity, name), action, values, { system: true });
const keep = async (entity?, data?) => {
  const doc = await loopar.newDocument(entity, data);
  doc.__KEEP_NAME__ = true;
  await doc.save();
  return doc.name;
};
const pad = (n?) => String(n).padStart(2, "0");
const localDate = (d?) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const localTime = (d?) => `${pad(d.getHours())}:${pad(d.getMinutes())}:00`;

let t, Installer, clients, workers, attendance;
let client, customer, place, site;

before(async () => {
  t = await bootTestTenant({ apps: ["erp"] });
  ({ default: Installer } = await pwl("installer.ts"));
  await t.run(() => new Installer({ app_name: "pwl" }).install());
  clients = await pwl("modules", "pwl-setup", "shared", "clients.ts");
  workers = await pwl("modules", "pwl-setup", "shared", "workers.ts");
  attendance = await erp("hr", "attendance.ts");

  await t.run(async () => {
    (loopar.mail as any).send = async () => ({ ok: true });
    client = await clients.createClient({ customer: { customer_name: "Acme Rentals", email: "ap@acme.test" } });
    customer = await clients.clientCustomerName(client);
    place = await (await erp("crm", "addresses.ts")).createAddress({ customer, title: "ATL Rental Car Center", city: "Atlanta", latitude: 33.6407, longitude: -84.4277, geofence_radius_m: 100 });
    const doc = await loopar.newDocument("Pwl Site", { customer_address: place, client, status: "Active" });
    await doc.save();
    site = doc.name;
    await keep("Job Position", { name: "Porter", default_pay_rate: 15, active: 1 });
  });
});
after(async () => { await t?.teardown(); });

test("a worker is its employee: same code, the employee's name as title and badge", async () => {
  await t.run(async () => {
    const employee = await (await erp("hr", "employees.ts")).createEmployee({ full_name: "Ana Lopez", preferred_name: "Anita", phone: "555-0100", email: "ana@x.test", status: "Active", positions: [{ job_position: "Porter" }] });
    const name = await workers.ensureWorker(employee, { languages: "Spanish", home_site: site });
    assert.equal(name, employee);
    assert.equal(await workers.ensureWorker(employee), employee, "once");

    const row = await q()("Pwl Worker").where({ name }).first();
    assert.deepEqual([row.employee, row.languages, row.home_site], [employee, "Spanish", site]);
    const badge = (await q()("Employee").where({ name }).first()).badge_code;
    assert.match(badge, /^[2-9A-HJ-NP-Z]{8}$/, "the badge is the employee's");

    const doc = await loopar.newDocument("Pwl Worker");
    assert.deepEqual(await doc.titlesFor([name]), { [name]: "Anita" });
    assert.deepEqual((await doc.getListToSelectElement("lopez")).rows.map((r) => [r.name, r.full_name]), [[name, "Anita"]]);
    await assert.rejects((await loopar.newDocument("Pwl Worker", { employee })).save(), /already is a worker/);

    const who = await workers.workerWithEmployee(name);
    assert.deepEqual([who.display_name, who.email, who.working, who.badge_code], ["Anita", "ana@x.test", true, badge]);

  });
});

test("a website application opens a Job Applicant; no offer before the background check; hiring makes the worker", async () => {
  await t.run(async () => {
    const opening = await loopar.newDocument("Job Opening", { title: "Night porter", job_position: "Porter", status: "Open", published: 1 });
    await opening.save();
    const form = await loopar.newDocument("Pwl Applicant", {
      full_name: "Ben Ruiz", email: "ben@x.test", phone: "555-0111", city_state: "Atlanta, GA", availability: "Nights",
      job_openings: `${opening.name},JOB-NOPE`, experience: "Two years at a rental counter.",
      applying_for: "Porter", languages: "Both",
    });
    await form.save();
    const stored = await q()("Pwl Applicant").where({ name: form.name }).first();
    assert.equal(stored.job_openings, opening.name, "only existing Job Openings are kept");
    const applicant = await q()("Job Applicant").where({ name: stored.job_applicant }).first();
    assert.deepEqual([applicant.full_name, applicant.stage, applicant.source, applicant.location, applicant.generator_document, applicant.generator_name],
      ["Ben Ruiz", "New", "Website", "Atlanta, GA", "Pwl Applicant", form.name]);
    assert.equal(applicant.job_opening, opening.name, "the pipeline follows the position picked");
    assert.match(applicant.notes, /Requested role: Porter\nPositions: Night porter/);

    const spam = await loopar.newDocument("Pwl Applicant", { full_name: "Spam Bot", email: "s@spam.test", status: "Spam" });
    await spam.save();
    assert.equal((await q()("Pwl Applicant").where({ name: spam.name }).first()).job_applicant || null, null, "spam opens nothing");

    await q()("Job Applicant").where({ name: applicant.name }).update({ job_position: "Porter" });
    await move("Job Applicant", applicant.name, "Start screening");
    await move("Job Applicant", applicant.name, "Schedule interview", { interview_at: "2026-11-05 10:00:00" });
    await move("Job Applicant", applicant.name, "Run background check");
    await assert.rejects(move("Job Applicant", applicant.name, "Make offer"), /background check must be Clear/);
    await q()("Pwl Applicant").where({ name: form.name }).update({ background_check_status: "Clear" });
    await move("Job Applicant", applicant.name, "Make offer");
    await move("Job Applicant", applicant.name, "Hire");

    const hired = await q()("Job Applicant").where({ name: applicant.name }).first();
    const worker = await q()("Pwl Worker").where({ name: hired.employee }).first();
    assert.deepEqual([hired.stage, worker.employee, worker.applicant, worker.languages],
      ["Hired", hired.employee, form.name, "Both"]);
    // The Clear background check is the employee's requirement to work, on record.
    const check = await q()("Employee Document").where({ employee: hired.employee, document_type: "Background check" }).first();
    assert.equal(check?.status, "Valid");
    assert.equal((await q()("Employee").where({ name: hired.employee }).first()).full_name, "Ben Ruiz");
  });
});

test("the erp phone clock works for a worker: the employee's token, the location's geofence, the station's badge", async () => {
  await t.run(async () => {
    const stations = await pwl("modules", "pwl-setup", "shared", "stations.ts");
    const name = (await q()("Employee").where({ full_name: "Ana Lopez" }).first()).name;
    const token = "t".repeat(32);
    await q()("Employee").where({ name }).update({ clock_token_hash: attendance.clockTokenHash(token) });
    const worker = await attendance.employeeByClockToken(token);
    assert.deepEqual([worker.name, worker.display_name], [name, "Anita"]);
    assert.equal(await attendance.employeeByClockToken("x".repeat(32)), null);

    // She holds what the agency requires to work (I-9, background check).
    const { recordPassed } = await pwl("modules", "pwl-setup", "shared", "requirements.ts");
    await recordPassed(name, "I-9 (Form)");
    await recordPassed(name, "Background check");
    // A shift that started an hour ago, at the site's location.
    const start = new Date(Date.now() - 3600000), end = new Date(Date.now() + 3 * 3600000);
    const shift = await loopar.newDocument("Shift", {
      job_position: "Porter", location: place, shift_date: localDate(start), start_time: localTime(start), end_time: localTime(end),
      break_minutes: 0, headcount: 1, assignments: [{ employee: name }],
    });
    await shift.save();

    const [mine] = await attendance.employeeShifts(worker);
    assert.deepEqual([mine.shift, mine.site, mine.position, mine.geofenced, mine.can_clock_in], [shift.name, "ATL Rental Car Center", "Porter", true, true]);

    await assert.rejects(attendance.clock(worker, shift.name, "in", { lat: 33.7, lng: -84.4277 }), /from the site/);
    const { distance } = await attendance.clock(worker, shift.name, "in", { lat: 33.6408, lng: -84.4277 });
    assert.ok(distance < 150);
    const { id: shiftId } = await q()("Shift").where({ name: shift.name }).first("id");
    const seat = await q()("Shift Assignment").where({ parent_document: "Shift", parent_id: shiftId }).first();
    assert.deepEqual([seat.status, Number(seat.check_in_distance_m)], ["Checked In", distance]);
    const badge = (await q()("Employee").where({ name }).first()).badge_code;
    // At a station of the site, the badge finds her on the clock (no second clock-in).
    const signed = await stations.signOn({ name: "-", site, require_clock_in: 1 }, badge);
    assert.equal(signed.clocked_in, false);
    assert.deepEqual([signed.operator.worker, signed.operator.full_name, signed.operator.shift, signed.operator.status], [name, "Anita", shift.name, "working"]);

    await attendance.clock(worker, shift.name, "out", { lat: 33.6408, lng: -84.4277 });
    assert.equal((await q()("Shift").where({ name: shift.name }).first()).status, "Completed");
  });
});

test("the website application form is open only while there are vacancies, and picks among them", async () => {
  await t.run(async () => {
    await q()("Job Opening").update({ published: 0 });
    const closed = await (await loopar.newDocument("Pwl Applicant")).publicForm();
    assert.deepEqual([closed.open, closed.openings], [false, []], "no published opening: the form is closed");
    const late = await loopar.newDocument("Pwl Applicant", { full_name: "Cara Diaz", email: "cara@x.test" });
    await assert.rejects(late.submit({ humanVerified: true }), /not accepting submissions/);

    const open = await loopar.newDocument("Job Opening", { title: "Shuttle driver", job_position: "Porter", status: "Open", published: 1 });
    await open.save();
    const draft = await loopar.newDocument("Job Opening", { title: "Draft role", job_position: "Porter", status: "Draft", published: 1 });
    await draft.save();
    const form = await (await loopar.newDocument("Pwl Applicant")).publicForm();
    assert.deepEqual([form.open, form.openings.map((o) => o.title)], [true, ["Shuttle driver"]], "only open + published openings are offered");

    const none = await loopar.newDocument("Pwl Applicant", { full_name: "Dan Gil", email: "dan@x.test", phone: "555-0120", contact_consent: 1, job_openings: draft.name });
    await assert.rejects(none.submit({ humanVerified: true }), /Pick at least one position/);

    const app = await loopar.newDocument("Pwl Applicant", { full_name: "Eva Paz", email: "eva@x.test", phone: "555-0121", contact_consent: 1, job_openings: `${draft.name},${open.name}` });
    await app.submit({ humanVerified: true });
    const stored = await q()("Pwl Applicant").where({ name: app.name }).first();
    assert.equal(stored.job_openings, open.name, "a website pick must be offered now");
    assert.equal((await q()("Job Applicant").where({ name: stored.job_applicant }).first()).job_opening, open.name);
  });
});
