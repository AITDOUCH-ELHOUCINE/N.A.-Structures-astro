/**
 * Pages import content from here, never from the individual files, so that
 * {{facts.*}} tokens are always resolved against the single facts record.
 *
 * Source: CONTENT_SOURCE=strapi reads Strapi at build time (STRAPI_URL, optional
 * STRAPI_READ_TOKEN; STRAPI_PREVIEW=1 reads drafts). Anything else uses the
 * checked-in files, which is also the offline/dev fallback.
 */
import type { PageContent } from "./types";
import { facts } from "./facts";
import { resolveFacts } from "./resolve";
import { form as rawForm, formFields as rawFormFields } from "./start-a-project";
import { localPages } from "./local";
import { fetchStrapiContent } from "./strapi-source";
import { approved, localePath, type Locale } from "../i18n/config";
import { localizeNumbers } from "../i18n/ui";

const env = (k: string): string | undefined => (import.meta.env as Record<string, string | undefined>)[k] ?? process.env[k] ?? undefined;

let source: Record<string, PageContent> = localPages;

if (env("CONTENT_SOURCE") === "strapi") {
  const url = env("STRAPI_URL") ?? env("PUBLIC_STRAPI_URL") ?? "http://localhost:1337";
  try {
    const cms = await fetchStrapiContent(
      { url, token: env("STRAPI_READ_TOKEN"), draft: env("STRAPI_PREVIEW") === "1" },
      Object.keys(localPages).filter((p) => !/^\/(projects|markets)\/./.test(p)),
    );
    source = cms.pages;
    for (const row of cms.facts) {
      const f = (facts as Record<string, { value: string; confirmed: boolean; note?: string }>)[row.key];
      if (f) Object.assign(f, { value: row.value, confirmed: row.confirmed, ...(row.note ? { note: row.note } : {}) });
    }
  } catch (e) {
    // Production builds fail loudly; `astro dev` falls back to the checked-in snapshot.
    if (import.meta.env.PROD) throw e;
    console.warn(`[content] Strapi unavailable (${String(e).split("\n")[0]}). Using local content.`);
  }
}

const r = <T>(v: T): T => resolveFacts(v, facts);
const page = (p: string) => r(source[p]);
const under = (prefix: string): Record<string, PageContent> =>
  Object.fromEntries(
    Object.keys(source)
      .filter((p) => p.startsWith(prefix) && p.length > prefix.length)
      .map((p) => [p.slice(prefix.length), page(p)]),
  );

export const homePage = page("/");
export const ourMethodPage = page("/our-method");
export const engineeringPage = page("/engineering");
export const manufacturedProductsPage = page("/manufactured-products");
export const floorsPage = page("/floors");
export const roofPage = page("/roof");
export const wallsPage = page("/walls");
export const steelLumberPage = page("/steel-lumber");
export const projectsPage = page("/projects");
export const marketsPage = page("/markets");
export const forWhomPage = page("/for-whom");
export const forArchitectsPage = page("/for-architects");
export const forBuildersPage = page("/for-builders");
export const forOwnersRepresentativesPage = page("/for-owners-representatives");
export const aboutPage = page("/about");
export const startAProjectPage = page("/start-a-project");
export const formFields = r(rawFormFields);
export const form = r(rawForm);
export const marketPages: Record<string, PageContent> = under("/markets/");
export const projectPages: Record<string, PageContent> = under("/projects/");

/** Every page by path, resolved. Feeds the sitemap, llms.txt and the layout. */
export const pagesByPath: Record<string, PageContent> = Object.fromEntries(Object.keys(source).map((p) => [p, page(p)]));

// ---------- French. Files in ./fr/*.json: a PageContent plus its `path`; `form.json` holds the translated form fields.
// Nothing French is exposed until approved.fr is true (see src/i18n/config.ts); scripts/validate-content.ts then
// requires every English page to have a complete, translated counterpart.
const frFiles = import.meta.glob("./fr/*.json", { eager: true, import: "default" }) as Record<string, any>;
const frDocs = Object.values(frFiles);
const strip = ({ path, _needsTranslation, ...page }: any): PageContent => page;
const frFormat = (v: string) => localizeNumbers(v, "fr");
/** French files link with English paths ("/our-method"); on the French site those become "/fr/our-method". */
const localizeHrefs = <T,>(node: T): T => {
  if (Array.isArray(node)) return node.map(localizeHrefs) as T;
  if (node && typeof node === "object")
    return Object.fromEntries(
      Object.entries(node).map(([k, v]) => {
        if (k === "href" && typeof v === "string" && v.startsWith("/") && !v.startsWith("/media/")) {
          const [path, hash] = v.split("#");
          return [k, localePath(path, "fr") + (hash ? `#${hash}` : "")];
        }
        return [k, localizeHrefs(v)];
      }),
    ) as T;
  return node;
};

const frPages: Record<string, PageContent> = approved.fr
  ? Object.fromEntries(
      frDocs
        .filter((d) => d.path && d.hero && d.sections)
        .map((d) => [d.path as string, localizeHrefs(resolveFacts(strip(d), facts, frFormat))]),
    )
  : {};

export const pagesByLocale: Record<Locale, Record<string, PageContent>> = { en: pagesByPath, fr: frPages };
export const frFormFields = approved.fr
  ? ((frDocs.find((d) => d.formFields)?.formFields ?? null) as typeof formFields | null)
  : null;
