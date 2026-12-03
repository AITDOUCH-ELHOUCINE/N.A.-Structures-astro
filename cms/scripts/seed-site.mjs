/**
 * Puts the website's content and media into Strapi, from web/src/design.
 *   npm run seed:site              create what is missing, never overwrite editor changes
 *   npm run seed:site -- --force   overwrite pages with the checked-in files
 * Stop `strapi develop` first (SQLite is single-writer).
 */
import { createRequire } from 'node:module';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { createStrapi, compileStrapi } = require('@strapi/strapi');

const force = process.argv.includes('--force');
// --only=/start-a-project limits the run to one page, leaving edits elsewhere alone.
const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7).replace(/^.*(?=\/)/, '');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const web = join(root, '../web');
const read = (file) => JSON.parse(readFileSync(join(web, 'src/design', file), 'utf8'));
const MIME = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif', '.mp4': 'video/mp4', '.webm': 'video/webm' };

const app = await createStrapi(await compileStrapi()).load();
app.log.level = 'warn';
const uploaded = new Map();

/** Upload a file once; SVG stays in the repository (Strapi refuses it for safety). */
async function upload(path) {
  if (uploaded.has(path)) return uploaded.get(path);
  const source = join(web, 'public', path.split('?')[0]);
  const type = MIME[extname(source).toLowerCase()];
  let id = null;
  if (type && existsSync(source)) {
    const name = basename(source);
    const existing = await app.db.query('plugin::upload.file').findOne({ where: { name } });
    if (existing) id = existing.id;
    else {
      // The upload service moves the file it is given, so hand it a copy.
      const tmp = join(root, '.tmp/seed');
      mkdirSync(tmp, { recursive: true });
      const copy = join(tmp, name);
      copyFileSync(source, copy);
      const [file] = await app.plugin('upload').service('upload').upload({
        data: {},
        files: { filepath: copy, originalFilename: name, mimetype: type, size: statSync(copy).size },
      });
      id = file.id;
    }
  }
  uploaded.set(path, id);
  return id;
}

async function block(b) {
  const media = [];
  for (const m of b.media ?? []) {
    const file = await upload(m.path);
    media.push({ ...m, ...(file ? { file } : {}) });
  }
  return { ...b, media };
}

async function save(uid, where, data) {
  const docs = app.documents(uid);
  const existing = await docs.findFirst({ filters: where });
  if (existing && !force) return 'kept';
  const saved = existing ? await docs.update({ documentId: existing.documentId, data }) : await docs.create({ data });
  await docs.publish({ documentId: saved.documentId });
  return existing ? 'updated' : 'created';
}

const count = {};
try {
  for (const file of readdirSync(join(web, 'src/design/content'))) {
    const page = read(`content/${file}`);
    if (only && page.path !== only) continue;
    const { path, title, description, before, sections, after, ...shell } = page;
    const data = { path, title, description, shell };
    for (const [field, blocks] of Object.entries({ before, sections, after })) {
      data[field] = [];
      for (const b of blocks) data[field].push(await block(b));
    }
    const result = await save('api::site-page.site-page', { path }, data);
    count[result] = (count[result] ?? 0) + 1;
    console.log(`${result} ${path}`);
  }
  for (const [key, b] of only ? [] : Object.entries(read('shared.json'))) {
    await save('api::site-block.site-block', { key }, { key, block: await block(b) });
  }
  console.log(`Pages: ${JSON.stringify(count)}; media files: ${[...uploaded.values()].filter(Boolean).length}`);
} finally {
  await app.destroy();
}