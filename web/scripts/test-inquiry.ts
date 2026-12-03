/** Run: npm run test:inquiry  (node:test, no network) */
import { test } from "node:test";
import assert from "node:assert/strict";
import { handleInquiry, type Deps, type StoredInquiry } from "../src/server/inquiry/handler.ts";
import { saveUploads, resolveLink, safeName } from "../src/server/inquiry/files.ts";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const good = {
  name: "Jane Architect", company: "Studio X", email: "jane@studiox.com", phone: "", role: "architect",
  location: "Denver, Colorado, USA", projectType: "new-residence", projectSize: "8,000 sq ft",
  designStage: "design-development", deliveryDate: "Spring 2027", description: "Cantilevered steel frame",
  drawingsUrl: "", budget: "", submissionId: "abc12345-def", source: "", website: "",
};
function setup(over: Partial<Deps> = {}) {
  const stored: StoredInquiry[] = [], fallback: StoredInquiry[] = [], mails: { to: string; subject: string; text: string }[] = [];
  const deps: Deps = {
    verifyBot: async () => true,
    rateLimit: () => true,
    store: async (r) => (stored.push(r), "created"),
    fallback: async (r) => void fallback.push(r),
    lead: () => "lead@example.com",
    mail: async (m) => void mails.push(m),
    saveFiles: async (_id, files) => files.map((f) => `${f.name}: link`),
    now: () => new Date("2026-11-19T12:00:00Z"),
    log: () => {},
    slaText: "",
    ...over,
  };
  return { deps, stored, fallback, mails };
}
const run = (fields: Record<string, unknown>, deps: Deps) => handleInquiry({ fields, ip: "1.2.3.4" }, deps);

test("valid inquiry is stored with Strapi enums, sent to the lead inbox, and acknowledged", async () => {
  const { deps, stored, mails } = setup();
  const r = await run(good, deps);
  assert.equal(r.status, 200);
  assert.equal(stored[0].role, "architect");
  assert.equal(stored[0].designStage, "design_development");
  assert.equal(stored[0].projectType, "new_residence");
  assert.equal(stored[0].assignedTo, "lead@example.com");
  assert.ok(!("website" in stored[0]));
  assert.deepEqual(mails.map((m) => m.to), ["lead@example.com", "jane@studiox.com"]);
  assert.ok(!mails[1].text.includes("[X business days]"));
});

test("honeypot returns success but stores and sends nothing", async () => {
  const { deps, stored, mails } = setup();
  const r = await run({ ...good, website: "http://spam.example" }, deps);
  assert.equal(r.status, 200);
  assert.equal(stored.length + mails.length, 0);
});

test("invalid input returns 422 with field errors", async () => {
  const { deps, stored } = setup();
  const r = await run({ ...good, email: "nope", role: "wizard", location: "" }, deps);
  assert.equal(r.status, 422);
  if (r.status === 422) assert.deepEqual(Object.keys(r.body.fieldErrors!).sort(), ["email", "location", "role"]);
  assert.equal(stored.length, 0);
});

test("rate limit rejects with 429 before storing", async () => {
  const { deps, stored } = setup({ rateLimit: () => false });
  assert.equal((await run(good, deps)).status, 429);
  assert.equal(stored.length, 0);
});

test("failed bot check is rejected", async () => {
  const { deps, stored } = setup({ verifyBot: async () => false });
  assert.equal((await run(good, deps)).status, 400);
  assert.equal(stored.length, 0);
});

test("duplicate submissionId is accepted without re-emailing", async () => {
  const { deps, mails } = setup({ store: async () => "duplicate" });
  assert.equal((await run(good, deps)).status, 200);
  assert.equal(mails.length, 0);
});

test("Strapi down: falls back to durable store, still emails the lead, still succeeds", async () => {
  const { deps, fallback, mails } = setup({ store: async () => { throw new Error("down"); } });
  assert.equal((await run(good, deps)).status, 200);
  assert.equal(fallback.length, 1);
  assert.equal(mails[0].to, "lead@example.com");
});

test("Strapi down and fallback down: lead email alone keeps the lead (success)", async () => {
  const { deps } = setup({ store: async () => { throw new Error("x"); }, fallback: async () => { throw new Error("y"); } });
  assert.equal((await run(good, deps)).status, 200);
});

test("every channel down: 503, so the visitor knows to retry", async () => {
  const { deps } = setup({
    store: async () => { throw new Error("x"); },
    fallback: async () => { throw new Error("y"); },
    mail: async () => { throw new Error("z"); },
  });
  assert.equal((await run(good, deps)).status, 503);
});

test("ack email failure never fails the request", async () => {
  let n = 0;
  const { deps } = setup({ mail: async () => { if (n++ === 1) throw new Error("ack failed"); } });
  assert.equal((await run(good, deps)).status, 200);
});

test("SLA text appears only when configured", async () => {
  const { deps, mails } = setup({ slaText: "within 2 business days" });
  await run(good, deps);
  assert.match(mails[1].text, /within 2 business days/);
});

test("a drawings link must be a web address", async () => {
  const { deps, stored } = setup();
  assert.equal((await run({ ...good, drawingsUrl: "javascript:alert(1)" }, deps)).status, 422);
  assert.equal(stored.length, 0);
});
test("French locale: validation messages and acknowledgement email are French", async () => {
  const { deps, mails } = setup();
  const bad = await run({ ...good, locale: "fr", email: "nope" }, deps);
  assert.equal(bad.status, 422);
  if (bad.status === 422) {
    assert.equal(bad.body.fieldErrors!.email, "Entrez une adresse courriel valide.");
    assert.equal(bad.body.error, "Veuillez vérifier les champs signalés.");
  }
  await run({ ...good, locale: "fr" }, deps);
  assert.match(mails[1].subject, /Nous avons bien reçu/);
  assert.match(mails[1].text, /Merci, Jane Architect/);
});

test("unknown locale falls back to English", async () => {
  const { deps, mails } = setup();
  await run({ ...good, locale: "de" }, deps);
  assert.match(mails[1].subject, /We have your project/);
});

const pdf = { name: "plans.pdf", bytes: new TextEncoder().encode("%PDF-1.7 test") };
const send = (files: { name: string; bytes: Uint8Array }[], deps: Deps) => handleInquiry({ fields: good, files, ip: "1.2.3.4" }, deps);

test("attachments are saved and listed in the record and the lead email", async () => {
  const { deps, stored, mails } = setup();
  assert.equal((await send([pdf], deps)).status, 200);
  assert.equal(stored[0].attachments, "plans.pdf: link");
  assert.match(mails[0].text, /plans\.pdf: link/);
});

test("a file that is not what its name says, or of a type not allowed, is refused", async () => {
  const { deps, stored } = setup();
  const html = new TextEncoder().encode("<script>");
  for (const file of [{ name: "plans.pdf", bytes: html }, { name: "page.html", bytes: html }, { name: "x.exe", bytes: pdf.bytes }])
    assert.equal((await send([file], deps)).status, 422, file.name);
  assert.equal((await send(Array(6).fill(pdf), deps)).status, 422);
  assert.equal(stored.length, 0);
});

test("if the files cannot be saved the visitor is told to retry", async () => {
  const { deps, stored } = setup({ saveFiles: async () => { throw new Error("disk full"); } });
  assert.equal((await send([pdf], deps)).status, 503);
  assert.equal(stored.length, 0);
});

test("a signed link gives back the file; a changed or expired one does not", async () => {
  const dir = await mkdtemp(join(tmpdir(), "inq-"));
  const store = { dir, secret: "test-secret", siteUrl: "http://localhost", now: () => new Date("2026-11-19T12:00:00Z") };
  const [line] = await saveUploads(store, "abc12345-def", [{ ...pdf, name: "../../etc/plans.pdf" }]);
  const query = new URL(line.slice(line.indexOf("http"))).searchParams;
  const path = resolveLink(store, query);
  assert.equal(path, join(dir, "abc12345-def", "1-plans.pdf"));
  assert.match(await readFile(path!, "utf8"), /^%PDF/);
  assert.equal(resolveLink(store, new URLSearchParams({ ...Object.fromEntries(query), file: "2-other.pdf" })), null);
  assert.equal(resolveLink({ ...store, now: () => new Date("2027-06-01") }, query), null);
  assert.equal(safeName("..\\..\\.env"), "env");
  await rm(dir, { recursive: true, force: true });
});