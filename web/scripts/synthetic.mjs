/**
 * Synthetic monitor. Run against production on a schedule (see .github/workflows/monitor.yml):
 *   BASE_URL=https://example.com HEALTH_TOKEN=... node scripts/synthetic.mjs
 * Exit code 1 on any failure, so the scheduler's failure notification is the alert.
 * Never creates a lead: the form check posts an invalid payload and expects a 422.
 */
const base = (process.env.BASE_URL ?? 'http://127.0.0.1:4321').replace(/\/$/, '');
const token = process.env.HEALTH_TOKEN;
const failures = [];
const ok = (name) => console.log(`ok   ${name}`);
const fail = (name, why) => { failures.push(`${name}: ${why}`); console.error(`FAIL ${name}: ${why}`); };

async function step(name, fn) {
  try { await fn(); ok(name); } catch (e) { fail(name, e.message); }
}
const get = (path, init) => fetch(base + path, { redirect: 'manual', signal: AbortSignal.timeout(15000), ...init });

for (const [path, mustHave] of [['/', '<h1'], ['/our-method', '<h1'], ['/engineering', '<h1'], ['/about', '<h1'], ['/start-a-project', 'action="/api/inquiry"']]) {
  await step(`page ${path}`, async () => {
    const r = await get(path);
    if (r.status !== 200) throw new Error(`HTTP ${r.status}`);
    const html = await r.text();
    if (!html.includes(mustHave)) throw new Error(`missing ${mustHave}`);
    if (html.includes('{{facts.')) throw new Error('unresolved fact token');
    const ld = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
    if (!ld) throw new Error('no JSON-LD');
    JSON.parse(ld[1].replace(/\\u003c/g, '<'));
  });
}

await step('sitemap.xml', async () => {
  const r = await get('/sitemap.xml');
  if (r.status !== 200 || !(await r.text()).includes('<urlset')) throw new Error(`HTTP ${r.status} or not a sitemap`);
});

await step('form endpoint rejects bad input with 422 (no lead created)', async () => {
  const r = await get('/api/inquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"role":"synthetic-check"}' });
  if (r.status !== 422) throw new Error(`expected 422, got ${r.status}`);
});

await step('lead pipeline health (deep)', async () => {
  if (!token) throw new Error('HEALTH_TOKEN not set');
  const r = await get('/api/health?deep=1', { headers: { Authorization: `Bearer ${token}` } });
  const body = await r.json().catch(() => ({}));
  if (r.status !== 200) throw new Error(`HTTP ${r.status}: ${(body.checks ?? []).filter((c) => !c.ok).map((c) => `${c.name} (${c.detail ?? ''})`).join('; ') || body.error}`);
  const soft = (body.checks ?? []).filter((c) => !c.ok);
  if (soft.length) console.warn(`warn non-critical: ${soft.map((c) => c.name).join(', ')}`);
});

console.log(failures.length ? `${failures.length} failure(s)` : 'all checks passed');
process.exit(failures.length ? 1 : 0);
