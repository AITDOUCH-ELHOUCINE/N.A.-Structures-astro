/** Run: npm run test:health */
import { test } from "node:test";
import assert from "node:assert/strict";
import { checkHealth, type HealthDeps } from "../src/server/health.ts";

const full: Record<string, string> = {
  STRAPI_URL: "http://strapi", STRAPI_API_TOKEN: "t", POSTMARK_TOKEN: "p", MAIL_FROM: "a@b.c",
  LEAD_EMAIL_DEFAULT: "lead@x.com", TURNSTILE_SECRET: "s",
};
const deps = (env: Record<string, string>, over: Partial<HealthDeps> = {}): HealthDeps => ({
  env: (k) => env[k],
  fetch: (async (u: string) => new Response(null, { status: String(u).endsWith("/_health") ? 204 : 403 })) as typeof fetch,
  writable: async () => true,
  ...over,
});
const failed = (r: Awaited<ReturnType<typeof checkHealth>>) => r.checks.filter((c) => !c.ok).map((c) => c.name);

test("fully configured pipeline is healthy", async () => {
  const r = await checkHealth(deps(full));
  assert.equal(r.ok, true);
  assert.deepEqual(failed(r), []);
});

test("create-only token answering 403 counts as valid; 401 does not", async () => {
  const bad = await checkHealth(deps(full, { fetch: (async (u: string) => new Response(null, { status: String(u).endsWith("/_health") ? 204 : 401 })) as typeof fetch }));
  assert.ok(failed(bad).includes("strapi token valid"));
});

test("missing lead inboxes is critical", async () => {
  const { LEAD_EMAIL_DEFAULT, ...env } = full;
  const r = await checkHealth(deps(env));
  assert.equal(r.ok, false);
  assert.ok(failed(r).includes("every region has a lead inbox"));
});

test("Strapi down is survivable while the fallback and lead email work", async () => {
  const r = await checkHealth(deps(full, { fetch: (async () => { throw new Error("ECONNREFUSED"); }) as typeof fetch }));
  assert.equal(r.ok, true);
  assert.ok(failed(r).includes("strapi reachable"));
});

test("no durable channel at all is critical", async () => {
  const r = await checkHealth(deps({}, { fetch: (async () => { throw new Error("down"); }) as typeof fetch, writable: async () => false }));
  assert.equal(r.ok, false);
  assert.ok(failed(r).includes("at least one durable channel"));
});

test("missing Turnstile secret is reported but not critical", async () => {
  const { TURNSTILE_SECRET, ...env } = full;
  const r = await checkHealth(deps(env));
  assert.equal(r.ok, true);
  assert.ok(failed(r).includes("bot check configured"));
});
