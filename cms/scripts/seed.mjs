/**
 * Seeds Strapi from the checked-in site content (the snapshot).
 *   npm run seed            create what is missing, never overwrite editor changes
 *   npm run seed -- --force overwrite pages from the checked-in files
 *
 * Runs Strapi in-process, so no API token is needed. Stop `strapi develop` first (SQLite is single-writer).
 */
import { createRequire } from 'node:module';
import { readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const { createStrapi, compileStrapi } = require('@strapi/strapi');

const force = process.argv.includes('--force');
const web = join(dirname(fileURLToPath(import.meta.url)), '../../web/src');
const { toStrapi } = await import(pathToFileURL(join(web, 'content/strapi-map.ts')).href);
const { facts } = await import(pathToFileURL(join(web, 'content/facts.ts')).href);

// path/label/layer come from the site IA (site.ts), parsed rather than imported (it needs Astro's import.meta.env).
const siteSrc = readFileSync(join(web, 'lib/site.ts'), 'utf8');
const ia = new Map(
  [...siteSrc.matchAll(/path:\s*"([^"]+)",\s*label:\s*"([^"]+)",\s*layer:\s*"([^"]+)"/g)].map((m) => [m[1], { label: m[2], layer: m[3] }])
);

const SKIP = new Set(['index', 'types', 'schema', 'facts', 'resolve', 'resolved', 'market-pages', 'project-pages', 'registry', 'local', 'strapi-map', 'strapi-source']);
const pathFor = (name) =>
  name === 'home' ? '/' : name.startsWith('project-') ? `/projects/${name.slice(8)}` : name.startsWith('market-') ? `/markets/${name.slice(7)}` : `/${name}`;

const pages = [];
for (const file of readdirSync(join(web, 'content')).filter((f) => f.endsWith('.ts'))) {
  const name = file.slice(0, -3);
  if (SKIP.has(name)) continue;
  const mod = await import(pathToFileURL(join(web, 'content', file)).href);
  const page = Object.values(mod).find((v) => v && typeof v === 'object' && v.hero && v.meta);
  if (!page) continue;
  const path = pathFor(name);
  const def = ia.get(path);
  if (!def) throw new Error(`${file}: ${path} is not in site.ts`);
  pages.push(toStrapi(path, def.layer, def.label, page));
}

const app = await createStrapi(await compileStrapi()).load();
app.log.level = 'warn';
const counts = { created: 0, updated: 0, skipped: 0 };

try {
  for (const data of pages) {
    const docs = app.documents('api::page.page');
    const existing = await docs.findFirst({ filters: { path: data.path } });
    if (existing && !force) { counts.skipped++; continue; }
    const saved = existing ? await docs.update({ documentId: existing.documentId, data }) : await docs.create({ data });
    await docs.publish({ documentId: saved.documentId });
    counts[existing ? 'updated' : 'created']++;
  }

  // Facts (single type). Raw values; `confirmed` stays false until the client signs off.
  const factRows = Object.entries(facts).map(([key, f]) => ({ key, value: f.value, confirmed: !!f.confirmed, note: f.note ?? null }));
  const sf = app.documents('api::site-fact.site-fact');
  const curFacts = await sf.findFirst({});
  if (!curFacts || force) {
    const saved = curFacts ? await sf.update({ documentId: curFacts.documentId, data: { items: factRows } }) : await sf.create({ data: { items: factRows } });
    await sf.publish({ documentId: saved.documentId });
  }

  // Leads named in the copy. publicOk stays false until each has cleared title, photo and contact for display.
  const leads = [
    ['Josh Silva', 'New England / USA', 'american_east'],
    ['Nicolas Auger', 'Québec', null],
    ['Dawn Canning', 'Ontario / USA', null],
    ['Lorne Kelly', 'International / USA', null],
  ];
  const people = app.documents('api::person.person');
  const ids = {};
  for (const [name, regionLabel] of leads) {
    const cur = await people.findFirst({ filters: { name } });
    const p = cur ?? (await people.create({ data: { name, regionLabel, publicOk: false } }));
    ids[name] = p.documentId;
  }
  const markets = app.documents('api::market.market');
  for (const [title, region, lead] of [
    ['American East', 'american_east', 'Josh Silva'],
    ['Mountain West', 'mountain_west', null],
    ['Southwest & West', 'southwest_west', null],
  ]) {
    if (await markets.findFirst({ filters: { region } })) continue;
    await markets.create({ data: { title, region, ...(lead ? { lead: ids[lead] } : {}) } });
  }
  console.log(`Seeded pages: ${JSON.stringify(counts)} of ${pages.length}. Facts, 4 leads, 3 markets ensured.`);
} finally {
  await app.destroy();
}
process.exit(0);
