/**
 * Lossless mapping between PageContent (the shape the site renders) and the
 * Strapi Page document (components + dynamic zone). Pure: no imports besides
 * types, so the CMS seed script, the web loader and the tests all share it.
 *
 * Strapi reserves `id`, so a section's `id` is `sectionId` and the hero's is `anchorId`.
 */
import type { PageContent, PageSection } from "./types.ts";

type Obj = Record<string, any>;

const present = (v: unknown) => v !== undefined && v !== null && v !== "";
const prune = (o: Obj): Obj => Object.fromEntries(Object.entries(o).filter(([, v]) => present(v)));

// ---------- PageContent -> Strapi data ----------

const cta = (c?: { label: string; href: string }) => (c ? { label: c.label, href: c.href } : undefined);

export function toStrapiSection(s: PageSection): Obj {
  const base = { __component: `sections.${s.type}`, sectionId: s.id, band: s.band };
  switch (s.type) {
    case "text":
      return prune({ ...base, heading: s.heading, body: s.body, cta: cta(s.cta), image: s.image, imageAlt: s.imageAlt });
    case "cards":
      return prune({ ...base, heading: s.heading, intro: s.intro, items: s.items.map((i) => prune({ ...i })), cta: cta(s.cta) });
    case "steps":
      return prune({ ...base, heading: s.heading, intro: s.intro, items: s.items.map((i) => prune({ ...i })), cta: cta(s.cta) });
    case "links":
      return prune({ ...base, heading: s.heading, intro: s.intro, items: s.items.map((i) => prune({ ...i })), cta: cta(s.cta) });
    case "faq":
      return prune({ ...base, heading: s.heading, items: s.items.map((i) => ({ q: i.q, a: i.a })) });
    case "cta":
      return prune({ ...base, heading: s.heading, body: s.body, primaryCta: cta(s.primaryCta), secondaryCta: cta(s.secondaryCta), image: s.image });
  }
}

export function toStrapi(path: string, layer: string, label: string, p: PageContent): Obj {
  const { id, ...hero } = p.hero;
  return prune({
    title: label,
    slug: path === "/" ? "home" : path.replace(/^\//, "").replace(/\//g, "-"),
    path,
    layer,
    seoTitle: p.meta.title,
    seoDescription: p.meta.description,
    answer: p.answer,
    lastReviewed: p.lastReviewed,
    hero: prune({ ...hero, anchorId: id, primaryCta: cta(p.hero.primaryCta), secondaryCta: cta(p.hero.secondaryCta) }),
    sections: p.sections.map(toStrapiSection),
  });
}

// ---------- Strapi document -> PageContent ----------

const strip = (o: Obj): Obj => {
  const { id, documentId, ...rest } = o;
  return prune(rest);
};
const ctaOut = (c: Obj | null | undefined) => (c ? (({ label, href }) => ({ label, href }))(c as any) : undefined);
const items = (arr: Obj[] | null | undefined) => (arr ?? []).map(strip);

export function fromStrapiSection(s: Obj): PageSection {
  const type = String(s.__component).replace("sections.", "") as PageSection["type"];
  const base = prune({ type, id: s.sectionId, band: s.band });
  const out: Obj = { ...base };
  const set = (k: string, v: unknown) => { if (present(v)) out[k] = v; };
  set("heading", s.heading);
  switch (type) {
    case "text":
      set("body", s.body); set("cta", ctaOut(s.cta)); set("image", s.image); set("imageAlt", s.imageAlt);
      break;
    case "cards": case "steps": case "links":
      set("intro", s.intro); out.items = items(s.items); set("cta", ctaOut(s.cta));
      break;
    case "faq":
      out.items = (s.items ?? []).map((i: Obj) => ({ q: i.q, a: i.a }));
      break;
    case "cta":
      set("body", s.body); out.primaryCta = ctaOut(s.primaryCta); set("secondaryCta", ctaOut(s.secondaryCta)); set("image", s.image);
      break;
    default:
      throw new Error(`Unknown section component ${s.__component}`);
  }
  return out as PageSection;
}

export function fromStrapi(d: Obj): PageContent {
  const { anchorId, primaryCta, secondaryCta, ...h } = strip(d.hero ?? {});
  return {
    meta: { title: d.seoTitle, description: d.seoDescription },
    hero: prune({ ...h, id: anchorId, primaryCta: ctaOut(primaryCta), secondaryCta: ctaOut(secondaryCta) }) as PageContent["hero"],
    ...(present(d.answer) ? { answer: d.answer } : {}),
    ...(present(d.lastReviewed) ? { lastReviewed: d.lastReviewed } : {}),
    sections: (d.sections ?? []).map(fromStrapiSection),
  };
}

/** Query string that populates the hero and every section component (Strapi 5 dynamic-zone `on` syntax). */
export const POPULATE = (() => {
  const q: string[] = ["populate[hero][populate]=*"];
  const nested: Record<string, string[]> = {
    text: ["cta"], cards: ["items", "cta"], steps: ["items", "cta"], links: ["items", "cta"], faq: ["items"], cta: ["primaryCta", "secondaryCta"],
  };
  for (const [name, rels] of Object.entries(nested))
    for (const r of rels) q.push(`populate[sections][on][sections.${name}][populate][${r}]=true`);
  return q.join("&");
})();
