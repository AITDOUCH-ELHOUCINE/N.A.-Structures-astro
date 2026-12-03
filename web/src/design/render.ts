/** Fills a block's template with its content. All content is escaped: editors write text, not markup. */
import type { Block, Page, Site } from './types.ts';

const escape = (v: string) =>
  v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const safeUrl = (v: string) => (/^\s*(javascript|data|vbscript):/i.test(v) ? '#' : v);

export function fill(template: string, block: Block): string {
  const values = new Map<string, string>();
  for (const t of block.texts ?? []) values.set(t.key, escape(t.value ?? ''));
  for (const m of block.media ?? []) values.set(m.key, escape(safeUrl(m.path)));
  for (const l of block.links ?? []) values.set(l.key, escape(safeUrl(l.href)));
  return template.replace(/\{\{([tml]\d+)\}\}/g, (_, key: string) => {
    const value = values.get(key);
    if (value === undefined) throw new Error(`${block.template}: nothing for slot {{${key}}}`);
    return value;
  });
}

export function renderBody(page: Page, site: Site, templates: Map<string, string>): string {
  const render = (block: Block): string => {
    if (block.raw) return block.raw;
    if (block.shared) {
      const shared = site.shared[block.shared];
      if (!shared) throw new Error(`${page.path}: unknown shared block "${block.shared}"`);
      return current(render(shared), page.path);
    }
    const template = templates.get(block.template ?? '');
    if (template === undefined) throw new Error(`${page.path}: unknown template "${block.template}"`);
    const html = fill(template, block);
    return /^<(header|footer)\b/.test(html) ? current(html, page.path) : html;
  };

  const main = page.sections.length
    ? `<main${attributes(page.mainAttributes)}>${page.sections.map(render).join('\n')}</main>`
    : '';
  return [page.wrapperOpen, ...page.before.map(render), main, ...page.after.map(render), page.wrapperClose, ...page.scripts].join('\n');
}

const current = (html: string, path: string) => html.replaceAll(`href="${path}"`, `href="${path}" aria-current="page"`);

export const attributes = (map: Record<string, string>) =>
  Object.entries(map ?? {}).map(([k, v]) => ` ${k}="${escape(v)}"`).join('');
