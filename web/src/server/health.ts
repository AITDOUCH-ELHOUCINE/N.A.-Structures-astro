/**
 * Deep health check for the lead pipeline. A silently broken form is the costliest failure,
 * so this verifies every channel a lead travels through, without creating a lead.
 */
export type HealthDeps = {
  env: (key: string) => string | undefined;
  fetch: typeof fetch;
  writable: (path: string) => Promise<boolean>;
};

export type Check = { name: string; ok: boolean; detail?: string; critical: boolean };

export async function checkHealth(d: HealthDeps): Promise<{ ok: boolean; checks: Check[] }> {
  const checks: Check[] = [];
  const add = (name: string, ok: boolean, critical: boolean, detail?: string) => checks.push({ name, ok, critical, detail });

  const strapi = (d.env("STRAPI_URL") ?? d.env("PUBLIC_STRAPI_URL") ?? "http://localhost:1337").replace(/\/$/, "");
  const token = d.env("STRAPI_API_TOKEN");

  try {
    const r = await d.fetch(`${strapi}/_health`, { signal: AbortSignal.timeout(5000) });
    add("strapi reachable", r.status === 204 || r.ok, false, `HTTP ${r.status}`);
  } catch (e) {
    add("strapi reachable", false, false, String(e));
  }

  if (!token) add("strapi token valid", false, false, "STRAPI_API_TOKEN not set");
  else {
    try {
      // The token is create-only, so a read answers 403 (token accepted, not allowed) or 200; 401 means it is invalid.
      const r = await d.fetch(`${strapi}/api/project-inquiries?pagination[pageSize]=1`, { headers: { Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(5000) });
      add("strapi token valid", r.status !== 401, false, `HTTP ${r.status}`);
    } catch (e) {
      add("strapi token valid", false, false, String(e));
    }
  }

  const fallback = d.env("INQUIRY_FALLBACK_PATH") ?? ".data/inquiries-fallback.jsonl";
  add("fallback store writable", await d.writable(fallback), false, fallback);

  const mailOk = !!d.env("POSTMARK_TOKEN") && !!d.env("MAIL_FROM");
  add("email configured", mailOk, false, mailOk ? undefined : "POSTMARK_TOKEN / MAIL_FROM missing");

  const regions = ["AMERICAN_EAST", "MOUNTAIN_WEST", "SOUTHWEST_WEST"];
  const missing = regions.filter((r) => !d.env(`LEAD_EMAIL_${r}`) && !d.env("LEAD_EMAIL_DEFAULT"));
  add("every region has a lead inbox", missing.length === 0, true, missing.length ? `no inbox for ${missing.join(", ")}` : undefined);

  add("bot check configured", !!d.env("TURNSTILE_SECRET"), false, d.env("TURNSTILE_SECRET") ? undefined : "TURNSTILE_SECRET missing: spam protection is off");

  // A lead is safe if at least one durable channel works: store, fallback file, or lead email.
  const durable = checks.some((c) => ["strapi reachable", "fallback store writable"].includes(c.name) && c.ok) || (mailOk && missing.length === 0);
  add("at least one durable channel", durable, true);

  return { ok: checks.filter((c) => c.critical).every((c) => c.ok), checks };
}
