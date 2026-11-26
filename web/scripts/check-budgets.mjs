/**
 * Static performance/markup budgets on the build output (dist/client). Run after `npm run build`.
 * Fails on: images without alt, autoplaying/preloading video, JS or image weight over budget.
 * Reports (does not fail): images without width/height.
 */
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const out = join(dirname(fileURLToPath(import.meta.url)), '../dist/client');
const BUDGET = { jsGzipKB: 50, cssGzipKB: 40, eagerImageKB: 600, totalImageKB: 4000 };

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const pages = walk(out).filter((f) => f.endsWith('.html'));
const fileSize = (url) => {
  const p = join(out, url.split('?')[0]);
  return existsSync(p) ? statSync(p).size : 0;
};
const gz = (url) => {
  const p = join(out, url.split('?')[0]);
  return existsSync(p) ? gzipSync(readFileSync(p)).length : 0;
};

const errors = [], notes = [];
const rows = [];
for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  const name = '/' + file.slice(out.length + 1).replace(/\\/g, '/').replace(/index\.html$/, '');
  const where = name === '/' ? '/' : name.replace(/\/$/, '');

  const js = [...html.matchAll(/<(?:script|link)[^>]+(?:src|href)="([^"]+\.js)"/g)].map((m) => m[1]);
  const css = [...html.matchAll(/<link[^>]+href="([^"]+\.css)"/g)].map((m) => m[1]);
  const jsKB = [...new Set(js)].reduce((n, u) => n + gz(u), 0) / 1024;
  const cssKB = [...new Set(css)].reduce((n, u) => n + gz(u), 0) / 1024;

  const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  let imageBytes = 0, eagerBytes = 0;
  for (const tag of imgs) {
    if (!/\salt=/.test(tag)) errors.push(`${where}: <img> without alt: ${tag.slice(0, 90)}`);
    const src = tag.match(/\ssrc="([^"]+)"/)?.[1];
    if (src?.startsWith('/')) {
      const b = fileSize(src);
      imageBytes += b;
      if (!/\sloading="lazy"/.test(tag)) eagerBytes += b;
    }
    if (!/\swidth=/.test(tag) || !/\sheight=/.test(tag)) notes.push(`${where}: image without width+height (${src})`);
  }

  for (const v of html.matchAll(/<video\b[^>]*>/g)) {
    if (/\sautoplay/.test(v[0])) errors.push(`${where}: <video autoplay> (loads the file for everyone); use scripts/hero-video.ts`);
    if (!/preload="none"/.test(v[0])) errors.push(`${where}: <video> without preload="none"`);
  }

  if (jsKB > BUDGET.jsGzipKB) errors.push(`${where}: JS ${jsKB.toFixed(1)} KB gzip > ${BUDGET.jsGzipKB}`);
  if (cssKB > BUDGET.cssGzipKB) errors.push(`${where}: CSS ${cssKB.toFixed(1)} KB gzip > ${BUDGET.cssGzipKB}`);
  if (eagerBytes / 1024 > BUDGET.eagerImageKB) errors.push(`${where}: above-the-fold (non-lazy) images ${(eagerBytes / 1024).toFixed(0)} KB > ${BUDGET.eagerImageKB}`);
  if (imageBytes / 1024 > BUDGET.totalImageKB) errors.push(`${where}: images ${(imageBytes / 1024).toFixed(0)} KB > ${BUDGET.totalImageKB}`);
  rows.push({ page: where, 'JS gz KB': +jsKB.toFixed(1), 'CSS gz KB': +cssKB.toFixed(1), 'img KB': Math.round(imageBytes / 1024), 'eager KB': Math.round(eagerBytes / 1024), imgs: imgs.length });
}

console.table(rows.sort((a, b) => b['img KB'] - a['img KB']).slice(0, 8));
console.log(`${pages.length} pages checked. Budgets: JS ${BUDGET.jsGzipKB} KB gz, CSS ${BUDGET.cssGzipKB} KB gz, eager images ${BUDGET.eagerImageKB} KB, all images ${BUDGET.totalImageKB} KB.`);
const uniq = [...new Set(notes)];
if (uniq.length) console.log(`note: ${uniq.length} image(s) without width+height, e.g. ${uniq.slice(0, 3).join('; ')}`);
for (const e of errors) console.error('  ERROR ' + e);
console.log(`${errors.length} error(s).`);
process.exit(errors.length ? 1 : 0);
