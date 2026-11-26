/** Shared by scripts/i18n.mjs and scripts/validate-content.ts: the English pages and what in them is translatable. */
import { readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
export const contentDir = join(root, 'src/content');
export const frDir = join(contentDir, 'fr');

const SKIP = new Set(['index', 'types', 'schema', 'facts', 'resolve', 'resolved', 'market-pages', 'project-pages', 'registry', 'local', 'strapi-map', 'strapi-source']);
const pathFor = (name) =>
  name === 'home' ? '/' : name.startsWith('project-') ? `/projects/${name.slice(8)}` : name.startsWith('market-') ? `/markets/${name.slice(7)}` : `/${name}`;

/** { path -> raw PageContent (fact tokens unresolved) }, plus the form fields. */
export async function loadEnglish() {
  const pages = {};
  let formFields = [];
  for (const file of readdirSync(contentDir).filter((f) => f.endsWith('.ts')).sort()) {
    const name = file.slice(0, -3);
    if (SKIP.has(name)) continue;
    const mod = await import(pathToFileURL(join(contentDir, file)).href);
    const page = Object.values(mod).find((v) => v && typeof v === 'object' && v.hero && v.meta);
    if (page) pages[pathFor(name)] = page;
    if (mod.formFields) formFields = mod.formFields;
  }
  return { pages, formFields };
}

export const slugFor = (path) => (path === '/' ? 'home' : path.replace(/^\//, '').replace(/\//g, '-'));

// Keys whose string values are copy. Everything else (ids, hrefs, image paths, enums, field names, option values) is not.
const COPY_KEYS = new Set(['headline', 'subhead', 'kicker', 'label', 'heading', 'body', 'intro', 'title', 'receive', 'q', 'a', 'answer', 'imageAlt', 'helper', 'placeholder', 'description']);

/** [[jsonPath, string], ...] for every translatable string in a page (or form). */
export function translatable(node, path = '') {
  if (Array.isArray(node)) return node.flatMap((n, i) => translatable(n, `${path}[${i}]`));
  if (node && typeof node === 'object')
    return Object.entries(node).flatMap(([k, v]) => {
      const p = path ? `${path}.${k}` : k;
      if (typeof v === 'string') return COPY_KEYS.has(k) ? [[p, v]] : [];
      return translatable(v, p);
    });
  return [];
}

export function getPath(obj, path) {
  return path.split(/\.|\[(\d+)\]/).filter(Boolean).reduce((o, k) => (o == null ? o : o[k]), obj);
}
export function setPath(obj, path, value) {
  const keys = path.split(/\.|\[(\d+)\]/).filter(Boolean);
  const last = keys.pop();
  const target = keys.reduce((o, k) => o[k], obj);
  target[last] = value;
}

export const wordCount = (s) => s.trim().split(/\s+/).length;

export function readFrench() {
  let files = [];
  try { files = readdirSync(frDir).filter((f) => f.endsWith('.json')); } catch { /* no fr dir yet */ }
  return files.map((f) => ({ file: f, doc: JSON.parse(readFileSync(join(frDir, f), 'utf8')) }));
}
