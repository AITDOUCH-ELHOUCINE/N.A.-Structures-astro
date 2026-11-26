/**
 * Build-time content source: Strapi -> validated PageContent.
 * Plain fetch, no Astro imports, so it also runs in scripts/validate-content.ts.
 * Any failure throws: a production build must never ship missing or invalid pages.
 */
import type { PageContent } from "./types.ts";
import { fromStrapi, POPULATE } from "./strapi-map.ts";
import { pageSchema } from "./schema.ts";

export type StrapiConfig = { url: string; token?: string; draft?: boolean };
export type FactRow = { key: string; value: string; confirmed: boolean; note?: string | null };
export type StrapiContent = { pages: Record<string, PageContent>; facts: FactRow[] };

async function get(cfg: StrapiConfig, path: string): Promise<any> {
  const res = await fetch(`${cfg.url.replace(/\/$/, "")}/api${path}`, {
    headers: cfg.token ? { Authorization: `Bearer ${cfg.token}` } : {},
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`Strapi ${res.status} for ${path.split("?")[0]}: ${(await res.text()).slice(0, 200)}`);
  return res.json();
}

/** `requiredPaths`: routes that must exist in the CMS (the site's IA). */
export async function fetchStrapiContent(cfg: StrapiConfig, requiredPaths: string[]): Promise<StrapiContent> {
  const status = cfg.draft ? "&status=draft" : "";
  const list = await get(cfg, `/pages?pagination[pageSize]=100&${POPULATE}${status}`);
  const pages: Record<string, PageContent> = {};
  const problems: string[] = [];

  for (const doc of list.data as any[]) {
    const page = fromStrapi(doc);
    const parsed = pageSchema.safeParse(page);
    if (!parsed.success) {
      for (const i of parsed.error.issues) problems.push(`${doc.path} ${i.path.join(".")}: ${i.message}`);
      continue;
    }
    if (pages[doc.path]) problems.push(`${doc.path}: duplicate page in Strapi`);
    pages[doc.path] = page;
  }
  for (const p of requiredPaths) if (!pages[p]) problems.push(`${p}: no published page in Strapi`);
  if (problems.length) throw new Error(`Strapi content is not buildable:\n  ${problems.join("\n  ")}`);

  let facts: FactRow[] = [];
  try {
    const f = await get(cfg, `/site-fact?populate=items${status}`);
    facts = f.data?.items ?? [];
  } catch (e) {
    // Facts are optional in the CMS: absent means the local facts.ts defaults stand.
    if (!/Strapi 404/.test(String(e))) throw e;
  }
  return { pages, facts };
}
