/**
 * One-off importer: static design (HTML) -> Astro templates + editable content.
 *
 *   node scripts/import-design.mjs <path to NA-Structures-Demo>
 *
 * Markup goes to src/design/templates/*.html with {{t0}} text, {{m0}} media and {{l0}} link slots.
 * What fills the slots goes to src/design/content/*.json, which is also what seeds Strapi.
 */
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';

const source = process.argv[2];
if (!source) throw new Error('usage: node scripts/import-design.mjs <design folder>');
const web = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(web, 'src/design');

const ROUTES = {
  'index': '/', 'our-process': '/our-process', 'our-method': '/our-method', 'engineering': '/engineering',
  'manufactured-products': '/manufactured-products', 'floors': '/floors', 'walls': '/walls', 'roof': '/roof',
  'steel-lumber': '/steel-lumber', 'projects': '/projects', 'lake-michigan': '/projects/lake-michigan',
  'markets': '/markets', 'american-east': '/markets/american-east', 'for-whom': '/for-whom',
  'for-architects': '/for-architects', 'for-builders': '/for-builders',
  'for-owners-representatives': '/for-owners-representatives', 'about': '/about',
  'start-a-project': '/start-a-project', 'soon': '/soon',
};

const assets = new Set();
const missingPages = new Set();

/** Relative references of the static design -> absolute ones that work at any depth. */
function absolute(value) {
  const page = value.match(/^([\w-]+)\.html(#.*|\?.*)?$/);
  if (page) {
    if (!ROUTES[page[1]]) missingPages.add(page[1]);
    return (ROUTES[page[1]] ?? '/soon') + (page[2] ?? '');
  }
  return value.replace(/(^|[\s("',])assets\/([\w./-]+)/g, (_, lead, file) => {
    assets.add(file);
    return `${lead}/assets/${file}`;
  });
}

const attr = (node, name) => node.attrs?.find((a) => a.name === name)?.value;
const elements = (node) => (node.childNodes ?? []).filter((n) => n.tagName);
const clean = (s) => s.replace(/\s+/g, ' ').trim();
const TEXT_ATTRS = new Set(['alt', 'placeholder', 'aria-label', 'title']);
const MEDIA = /\.(jpe?g|png|webp|avif|gif|svg|mp4|webm)(\?[^"']*)?$/i;

/** Cut one block out of the page and turn its editable parts into slots. */
function toSection(html, node) {
  const { startOffset, endOffset } = node.sourceCodeLocation;
  const edits = []; // [from, to, replacement]
  const texts = [], media = [], links = [];
  const hint = (tag, value) => `${tag}: ${clean(value).slice(0, 60)}`;

  const addText = (tag, value) => {
    const key = `t${texts.length}`;
    texts.push({ key, hint: hint(tag, value), value });
    return `{{${key}}}`;
  };

  (function walk(el, parentTag) {
    if (el.nodeName === '#text') {
      const value = clean(el.value);
      if (!value || !/[\p{L}\p{N}]/u.test(value) || !el.sourceCodeLocation) return;
      const raw = html.slice(el.sourceCodeLocation.startOffset, el.sourceCodeLocation.endOffset);
      const lead = raw.match(/^\s*/)[0], tail = raw.match(/\s*$/)[0];
      edits.push([el.sourceCodeLocation.startOffset, el.sourceCodeLocation.endOffset, lead + addText(parentTag, value) + tail]);
      return;
    }
    if (!el.tagName || el.tagName === 'script' || el.tagName === 'style') return;

    for (const a of el.attrs) {
      const name = a.prefix ? `${a.prefix}:${a.name}` : a.name;
      const loc = el.sourceCodeLocation?.attrs?.[name];
      if (!loc) continue;
      const put = (v) => edits.push([loc.startOffset, loc.endOffset, `${name}="${v}"`]);
      const value = a.value;

      if (TEXT_ATTRS.has(name) && clean(value)) put(addText(`${el.tagName} ${name}`, value));
      else if ((name === 'src' || name === 'poster') && MEDIA.test(value) && !/^(https?:|data:)/.test(value)) {
        const key = `m${media.length}`;
        const path = absolute(value);
        media.push({ key, hint: hint(el.tagName, attr(el, 'alt') || attr(el, 'aria-label') || value), path });
        put(`{{${key}}}`);
      } else if (name === 'href' && el.tagName === 'a' && value !== '#') {
        const key = `l${links.length}`;
        const label = clean(textOf(el)) || attr(el, 'aria-label') || value;
        links.push({ key, hint: hint('link', label), href: absolute(value) });
        put(`{{${key}}}`);
      } else if (/assets\//.test(value) || /^[\w-]+\.html/.test(value)) put(absolute(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;'));
    }
    for (const child of el.content?.childNodes ?? el.childNodes ?? []) walk(child, el.tagName);
  })(node, node.tagName);

  edits.sort((a, b) => b[0] - a[0]);
  let template = html.slice(startOffset, endOffset);
  for (const [from, to, rep] of edits) template = template.slice(0, from - startOffset) + rep + template.slice(to - startOffset);
  // The current page is highlighted at render time, so one header serves every page.
  if (node.tagName === 'header' || node.tagName === 'footer') template = template.replace(/\s+aria-current="[^"]*"/g, '');
  // Inline scripts and styles inside a block keep working at any depth.
  template = template.replace(/(["'(])assets\/([\w./-]+)/g, (_, q, file) => { assets.add(file); return `${q}/assets/${file}`; });

  const cls = (attr(node, 'class') || node.tagName).split(/\s+/)[0].replace(/[^\w-]/g, '') || node.tagName;
  return { cls, template, texts, media, links };
}

function textOf(node) {
  if (node.nodeName === '#text') return node.value;
  return (node.childNodes ?? []).map(textOf).join(' ');
}

// Only the generated folders: render.ts and friends live in src/design too.
for (const folder of ['templates', 'content']) rmSync(join(out, folder), { recursive: true, force: true });
mkdirSync(join(out, 'templates'), { recursive: true });
mkdirSync(join(out, 'content'), { recursive: true });

const templates = new Map(); // hash -> name
const shared = new Map(); // key -> section

/** The static design only pretends to send its form: wire it to the real gateway. */
function wireForm(section) {
  const before = section.template;
  section.template = section.template
    .replace(/<script>[\s\S]*?<\/script>/, '<script src="/scripts/inquiry.js"></script>')
    .replace(/(<input type="file"[^>]*?)>/, '$1 accept=".pdf,.jpg,.jpeg,.png,.dwg,.dxf,.zip">')
    .replace(/<p style="margin:20px[^>]*>\{\{t\d+\}\}<\/p>/, '<p class="kt-form-status" role="alert" hidden style="margin:20px 0 0;color:#a1260d"></p>');
  if (section.template === before) throw new Error('the inquiry form changed: update wireForm');
  section.texts = section.texts.filter((t) => section.template.includes(`{{${t.key}}}`));
}

function register(section) {
  if (section.cls === 'kt-form') wireForm(section);
  const hash = createHash('sha1').update(section.template).digest('hex').slice(0, 8);
  if (!templates.has(hash)) {
    const name = `${section.cls}-${hash}`;
    templates.set(hash, name);
    writeFileSync(join(out, 'templates', `${name}.html`), section.template);
  }
  return { name: section.cls, template: templates.get(hash), texts: section.texts, media: section.media, links: section.links };
}

for (const [file, route] of Object.entries(ROUTES)) {
  const html = readFileSync(join(source, `${file}.html`), 'utf8');
  const doc = parse(html, { sourceCodeLocationInfo: true });
  const root = elements(doc).find((n) => n.tagName === 'html');
  const head = elements(root).find((n) => n.tagName === 'head');
  const body = elements(root).find((n) => n.tagName === 'body');
  const slice = (n) => absolute(html.slice(n.sourceCodeLocation.startOffset, n.sourceCodeLocation.endOffset));

  const page = {
    path: route,
    title: clean(textOf(elements(head).find((n) => n.tagName === 'title') ?? { childNodes: [] })),
    description: attr(elements(head).find((n) => attr(n, 'name') === 'description') ?? {}, 'content') ?? '',
    bodyAttributes: Object.fromEntries((body.attrs ?? []).map((a) => [a.name, a.value])),
    head: elements(head).filter((n) => n.tagName === 'link' || n.tagName === 'style' || n.tagName === 'script').map(slice),
    mainAttributes: {},
    wrapperOpen: '', wrapperClose: '',
    before: [], sections: [], after: [], scripts: [],
  };

  const holdsMain = (n) => n.tagName === 'main' || elements(n).some(holdsMain);
  let seenMain = false;
  function place(node) {
    if (!node.sourceCodeLocation) return;
    if (node.tagName === 'script') page.scripts.push(slice(node));
    else if (node.tagName === 'style' || node.tagName === 'link') page.head.push(slice(node));
    else if (node.tagName === 'main') {
      seenMain = true;
      page.mainAttributes = Object.fromEntries(node.attrs.map((a) => [a.name, a.value]));
      for (const child of elements(node)) {
        if (child.tagName === 'script') page.sections.push({ raw: slice(child) });
        else page.sections.push(register(toSection(html, child)));
      }
    } else if (holdsMain(node)) {
      // A wrapper around header/main/footer: keep its tags and look inside.
      page.wrapperOpen += absolute(html.slice(node.sourceCodeLocation.startTag.startOffset, node.sourceCodeLocation.startTag.endOffset));
      elements(node).forEach(place);
      page.wrapperClose = `</${node.tagName}>` + page.wrapperClose;
    } else {
      const section = register(toSection(html, node));
      const slot = seenMain ? page.after : page.before;
      if (node.tagName === 'header' || node.tagName === 'footer') {
        const hash = createHash('sha1').update(JSON.stringify(section)).digest('hex').slice(0, 6);
        const key = `${node.tagName}-${hash}`;
        shared.set(key, section);
        slot.push({ shared: key });
      } else slot.push(section);
    }
  }
  elements(body).forEach(place);
  writeFileSync(join(out, 'content', `${file}.json`), JSON.stringify(page, null, 1));
}

writeFileSync(join(out, 'shared.json'), JSON.stringify(Object.fromEntries(shared), null, 1));

// Copy what the pages use, then whatever those stylesheets and scripts ask for in turn.
const publicDir = join(web, 'public/assets');
rmSync(publicDir, { recursive: true, force: true });
mkdirSync(publicDir, { recursive: true });
const done = new Set(), missing = [];
const queue = [...assets];
while (queue.length) {
  const file = queue.shift();
  if (done.has(file)) continue;
  done.add(file);
  const from = join(source, 'assets', file);
  if (!existsSync(from)) { missing.push(file); continue; }
  const to = join(publicDir, file);
  mkdirSync(dirname(to), { recursive: true });
  if (/\.(js|css)$/.test(file)) {
    let code = readFileSync(from, 'utf8');
    for (const m of code.matchAll(/assets\/([\w./-]+\.\w+)/g)) queue.push(m[1]);
    for (const m of code.matchAll(/url\(\s*['"]?(?!data:|https?:|\/|#)([\w./-]+\.\w+)/g)) queue.push(m[1]);
    code = code.replace(/(["'`(])assets\//g, '$1/assets/').replace(/(["'`])([\w-]+)\.html(?=["'`#?])/g, (m, q, name) => (ROUTES[name] ? q + ROUTES[name] : m));
    writeFileSync(to, code);
  } else cpSync(from, to);
}

console.log(`${Object.keys(ROUTES).length} pages, ${templates.size} templates, ${shared.size} shared blocks, ${done.size - missing.length} assets`);
console.log('shared:', [...shared.keys()].join(' '));
if (missing.length) console.log('not found in design:', missing.join(' '));
if (missingPages.size) console.log('links sent to /soon:', [...missingPages].join(' '));
