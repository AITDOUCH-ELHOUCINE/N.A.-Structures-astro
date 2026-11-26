/**
 * Content validation. Run: npm run validate   (build gate)
 *                         npm run validate:strict   (release gate)
 *
 * Errors (always fail): schema violations, unknown {{facts}} tokens, hard-coded
 *   facts that should be tokens, dead internal links, missing /media files.
 * Strict-only (fail with --strict, otherwise warn): unconfirmed facts,
 *   [CONFIRM]/[NEED]/[TO SOURCE]/[X business days] markers, answer blocks
 *   outside 40-60 words, images without alt text.
 */
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { pageSchema } from "../src/content/schema.ts";
import { facts } from "../src/content/facts.ts";
import { resolveFacts, factTokens } from "../src/content/resolve.ts";
import { approved } from "../src/i18n/config.ts";
import { loadEnglish, readFrench, translatable, getPath, wordCount, slugFor } from "./lib/pages.mjs";

const strict = process.argv.includes("--strict");
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = join(root, "src/content");
const SKIP = new Set(["index", "types", "schema", "facts", "resolve", "resolved", "market-pages", "project-pages", "registry", "local", "strapi-map", "strapi-source"]);

const errors: string[] = [];
const warnings: string[] = [];
const hard = (m: string) => errors.push(m);
const soft = (m: string) => (strict ? errors : warnings).push(m);

// Known routes, parsed from the IA so we don't need Astro's import.meta.env.
const siteSrc = readFileSync(join(root, "src/lib/site.ts"), "utf8");
const routes = new Set([...siteSrc.matchAll(/path:\s*"([^"]+)"/g)].map((m) => m[1]));

const strings = (node: unknown, path = ""): [string, string][] =>
  typeof node === "string" ? [[path, node]]
  : Array.isArray(node) ? node.flatMap((n, i) => strings(n, `${path}[${i}]`))
  : node && typeof node === "object" ? Object.entries(node).flatMap(([k, v]) => strings(v, path ? `${path}.${k}` : k))
  : [];

const MARKER = /\[(CONFIRM|NEED|TO SOURCE)[^\]]*\]|\[X business days\]/i;
const HARDCODED = [
  [/\b(founded|since)\s+(in\s+)?(19|20)\d\d\b/i, "founding year (use {{facts.founded}})"],
  [/\b(around|about|approximately)\s+\d+\s+specialists\b/i, "headcount (use {{facts.headcount}})"],
  [/\b\d{2},000\s+sq\s*ft\s+(facility|roof)\b|\bsame\s+\d{2},000\s+sq\s*ft\b/i, "facility size (use {{facts.facilitySqFt}})"],
] as const;

let pageCount = 0;
const seenPages = new WeakSet<object>();
for (const file of readdirSync(contentDir).filter((f) => f.endsWith(".ts")).sort()) {
  const name = file.replace(/\.ts$/, "");
  if (SKIP.has(name)) continue;
  const mod = await import(pathToFileURL(join(contentDir, file)).href);
  for (const [exp, value] of Object.entries<any>(mod)) {
    if (!value || typeof value !== "object" || !("hero" in value) || !("meta" in value)) continue;
    if (seenPages.has(value)) continue; // skip default-export aliases
    seenPages.add(value);
    pageCount++;
    const where = `${name}:${exp}`;
    const rawStrings = strings(value);

    for (const [p, s] of rawStrings) {
      for (const key of factTokens(s)) if (!(key in facts)) hard(`${where} ${p}: unknown token {{facts.${key}}}`);
      for (const [re, what] of HARDCODED) if (re.test(s)) hard(`${where} ${p}: hard-coded ${what}`);
      if (MARKER.test(s)) soft(`${where} ${p}: unresolved marker "${s.match(MARKER)![0]}"`);
    }

    let resolved: any;
    try { resolved = resolveFacts(value, facts); } catch (e) { hard(`${where}: ${(e as Error).message}`); continue; }

    const parsed = pageSchema.safeParse(resolved);
    if (!parsed.success) for (const i of parsed.error.issues) hard(`${where} ${i.path.join(".")}: ${i.message}`);

    for (const [p, s] of strings(resolved)) {
      if (/(^|\.)(href)$/.test(p) || /\.(primaryCta|secondaryCta|cta)\.href$/.test(p)) {
        if (s.startsWith("/")) {
          const [path] = s.split("#");
          if (path !== "" && !routes.has(path) && !path.startsWith("/media/")) hard(`${where} ${p}: link to unknown route ${s}`);
        }
      }
      if (/(^|\.)image$/.test(p) && s.startsWith("/media/") && !existsSync(join(root, "public", s))) hard(`${where} ${p}: missing file public${s}`);
    }

    if (resolved.answer) {
      const n = resolved.answer.trim().split(/\s+/).length;
      if (n < 40 || n > 60) soft(`${where}: answer block is ${n} words (target 40-60)`);
    }
    if (resolved.meta.title.length > 70) soft(`${where}: meta title is ${resolved.meta.title.length} chars (target <= 70)`);
    if (resolved.meta.description.length > 200) soft(`${where}: meta description is ${resolved.meta.description.length} chars (target <= 200)`);
    const noAlt = (o: any, p: string) => { if (o?.image && !o.imageAlt) soft(`${where} ${p}: image without imageAlt`); };
    noAlt(resolved.hero, "hero");
    resolved.sections?.forEach((s: any, i: number) => s.type === "text" && noAlt(s, `sections[${i}]`));
  }
}


// ---------------- French ----------------
// Unapproved French may be incomplete (warnings). Once approved.fr is true, every problem below is an error.
const frGate = (m: string) => (approved.fr ? errors : warnings).push(m);
{
  const en = await loadEnglish();
  const fr = readFrench();
  const byFile = new Map<string, any>(fr.map((f: any) => [f.file, f.doc]));
  if (approved.fr) {
    for (const p of Object.keys(en.pages)) if (!byFile.has(`${slugFor(p)}.json`)) hard(`fr: missing ${slugFor(p)}.json (approved.fr is true)`);
    if (!byFile.has("form.json")) hard("fr: missing form.json (translated form fields)");
  }
  let untranslatedFiles = 0;
  for (const { file, doc } of fr as { file: string; doc: any }[]) {
    const isForm = file === "form.json";
    const enSrc: any = isForm ? { formFields: en.formFields } : en.pages[doc.path];
    if (!enSrc) { hard(`fr/${file}: no English page for path "${doc.path}"`); continue; }
    if (doc._needsTranslation) { untranslatedFiles++; frGate(`fr/${file}: flagged _needsTranslation`); }

    const all = strings(doc);
    for (const [p, s] of all) {
      for (const key of factTokens(s)) if (!(key in facts)) hard(`fr/${file} ${p}: unknown token {{facts.${key}}}`);
      if (MARKER.test(s)) frGate(`fr/${file} ${p}: unresolved marker "${s.match(MARKER)![0]}"`);
    }

    // Every translatable English string needs a French counterpart that is not just the English text.
    let same = 0, absent = 0, sample = "";
    for (const [key, enStr] of translatable(enSrc)) {
      const v = getPath(doc, key);
      if (typeof v !== "string" || v.trim() === "") { absent++; sample ||= key; }
      else if (v === enStr && wordCount(enStr) >= 4) { same++; sample ||= key; }
    }
    if (absent) frGate(`fr/${file}: ${absent} string(s) missing (e.g. ${sample})`);
    if (same) frGate(`fr/${file}: ${same} string(s) identical to English (e.g. ${sample})`);

    if (isForm) {
      // Values go to the server, which only accepts the English enum values: they must not change.
      const a = JSON.stringify(en.formFields.map((f: any) => [f.name, f.type, !!f.required, (f.options ?? []).map((o: any) => o.value)]));
      const b = JSON.stringify((doc.formFields ?? []).map((f: any) => [f.name, f.type, !!f.required, (f.options ?? []).map((o: any) => o.value)]));
      if (a !== b) hard("fr/form.json: field names, types, required flags and option values must match the English form");
      continue;
    }

    let resolved: any;
    try { const { path: _p, _needsTranslation: _n, ...page } = doc; resolved = resolveFacts(page, facts); } catch (e) { hard(`fr/${file}: ${(e as Error).message}`); continue; }
    const parsed = pageSchema.safeParse(resolved);
    if (!parsed.success) for (const i of parsed.error.issues) frGate(`fr/${file} ${i.path.join(".")}: ${i.message}`);
    const ids = (pg: any) => (pg.sections ?? []).map((x: any) => `${x.type}:${x.id}`).join(",");
    if (ids(resolved) !== ids(enSrc)) frGate(`fr/${file}: sections differ from English (types/ids/order must match)`);
    for (const [p, s] of strings(resolved)) {
      if (/(^|\.)(href)$/.test(p) && s.startsWith("/")) {
        const [path] = s.split("#");
        if (path !== "" && !routes.has(path) && !path.startsWith("/media/")) hard(`fr/${file} ${p}: link to unknown route ${s} (use the English path; the site adds /fr)`);
      }
    }
  }
  console.log(`French: ${fr.length} file(s), locale ${approved.fr ? "APPROVED" : "not approved (not built)"}.`);
}

for (const [k, f] of Object.entries(facts)) if (!f.confirmed) soft(`fact "${k}" = "${f.value}" is unconfirmed${"note" in f ? ` (${f.note})` : ""}`);

console.log(`Checked ${pageCount} pages (${strict ? "strict" : "standard"}).`);
for (const w of warnings) console.warn(`  warn  ${w}`);
for (const e of errors) console.error(`  ERROR ${e}`);
console.log(`${errors.length} error(s), ${warnings.length} warning(s).`);
process.exit(errors.length ? 1 : 0);
