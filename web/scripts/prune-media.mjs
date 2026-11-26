/**
 * Post-build: drop /media files from the build output that no page, stylesheet or script
 * references (originals replaced by optimized variants, unused videos). public/ is untouched.
 */
import { readdirSync, readFileSync, statSync, rmSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), '../dist/client');
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const all = walk(out);
const TEXT = new Set(['.html', '.css', '.js', '.xml', '.txt', '.json', '.mjs']);
const corpus = all.filter((f) => TEXT.has(extname(f))).map((f) => readFileSync(f, 'utf8')).join('\n');

let removed = 0, saved = 0;
for (const f of all) {
  const rel = '/' + f.slice(out.length + 1).replaceAll('\\', '/');
  if (!rel.startsWith('/media/') || corpus.includes(rel)) continue;
  saved += statSync(f).size;
  rmSync(f);
  removed++;
}
console.log(`prune-media: removed ${removed} unreferenced file(s), ${(saved / 1e6).toFixed(1)} MB`);
