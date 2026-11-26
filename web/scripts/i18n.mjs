/**
 * French workflow. English is the source; French lives in src/content/fr/*.json (a PageContent + its `path`).
 *   npm run i18n -- status      what is translated, what is missing
 *   npm run i18n -- scaffold    create missing French files as English copies flagged "_needsTranslation"
 *   npm run i18n -- export      translations/fr.csv: file, key, en, fr (fr prefilled where already translated)
 *   npm run i18n -- import      read the filled translations/fr.csv back into the JSON files
 * Nothing French is published until approved.fr is set (src/i18n/config.ts or I18N_APPROVED=fr).
 */
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { root, frDir, loadEnglish, slugFor, translatable, getPath, setPath, readFrench } from './lib/pages.mjs';

const cmd = process.argv[2] ?? 'status';
const csvPath = join(root, 'translations/fr.csv');
const { pages, formFields } = await loadEnglish();

/** One unit per French file: pages by slug, plus the form. */
const units = () => [
  ...Object.entries(pages).map(([path, page]) => ({ file: `${slugFor(path)}.json`, path, en: page })),
  { file: 'form.json', path: null, en: { formFields } },
];
const readFr = (file) => { const p = join(frDir, file); return existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : null; };
const writeFr = (file, doc) => { mkdirSync(frDir, { recursive: true }); writeFileSync(join(frDir, file), JSON.stringify(doc, null, 2) + '\n'); };

const csvCell = (v) => (/[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
function parseCsv(text) {
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell.replace(/\r$/, '')); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

if (cmd === 'scaffold') {
  let made = 0;
  for (const u of units()) {
    if (readFr(u.file)) continue;
    writeFr(u.file, u.path ? { path: u.path, _needsTranslation: true, ...structuredClone(u.en) } : { _needsTranslation: true, ...structuredClone(u.en) });
    made++;
  }
  console.log(`Created ${made} French file(s) in src/content/fr (English text, flagged _needsTranslation).`);
} else if (cmd === 'export') {
  const lines = ['file,key,en,fr'];
  let n = 0;
  for (const u of units()) {
    const fr = readFr(u.file);
    for (const [key, en] of translatable(u.en)) {
      const cur = fr && !fr._needsTranslation ? getPath(fr, key) : '';
      lines.push([u.file, key, en, typeof cur === 'string' && cur !== en ? cur : ''].map(csvCell).join(','));
      n++;
    }
  }
  mkdirSync(join(root, 'translations'), { recursive: true });
  writeFileSync(csvPath, '﻿' + lines.join('\r\n') + '\r\n', 'utf8');
  console.log(`Wrote ${n} strings to translations/fr.csv. Translators fill the "fr" column; keep {{facts.x}} tokens as they are.`);
} else if (cmd === 'import') {
  if (!existsSync(csvPath)) { console.error('translations/fr.csv not found. Run export first.'); process.exit(1); }
  const rows = parseCsv(readFileSync(csvPath, 'utf8').replace(/^﻿/, '')).slice(1).filter((r) => r.length >= 4);
  const byFile = new Map();
  for (const [file, key, en, fr] of rows) (byFile.get(file) ?? byFile.set(file, []).get(file)).push({ key, en, fr });
  let applied = 0, complete = 0;
  for (const u of units()) {
    const list = byFile.get(u.file);
    if (!list) continue;
    const doc = readFr(u.file) ?? (u.path ? { path: u.path, ...structuredClone(u.en) } : structuredClone(u.en));
    let missing = 0;
    for (const { key, fr } of list) {
      if (fr.trim()) { setPath(doc, key, fr); applied++; } else missing++;
    }
    if (missing === 0) { delete doc._needsTranslation; complete++; } else doc._needsTranslation = true;
    writeFr(u.file, doc);
  }
  console.log(`Applied ${applied} translated string(s); ${complete} file(s) fully translated.`);
} else {
  const fr = readFrench();
  const have = new Map(fr.map((f) => [f.file, f.doc]));
  let done = 0, flagged = 0, missing = 0;
  for (const u of units()) {
    const d = have.get(u.file);
    if (!d) { missing++; console.log(`  missing     ${u.file}`); }
    else if (d._needsTranslation) { flagged++; console.log(`  needs work  ${u.file}`); }
    else done++;
  }
  console.log(`French: ${done} translated, ${flagged} flagged, ${missing} missing, of ${units().length} files.`);
}
