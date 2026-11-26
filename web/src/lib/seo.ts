import { site, pages } from "./site";
import { facts } from "../content/facts";
import type { PageContent } from "../content/types";
import { parseLocale, localePath } from "../i18n/config";
import { ui, pageLabel } from "../i18n/ui";

const abs = (path: string) => `${site.url}${path === "/" ? "" : path}`;
export const orgId = `${site.url}/#organization`;
const label = (path: string) => pages.find((p) => p.path === path)?.label ?? path;

/** URLs are flat, so the visible breadcrumb hierarchy comes from the page's layer. `urlPath` may carry a locale prefix. */
export function breadcrumbTrail(urlPath: string): { name: string; path: string }[] {
  const { locale, path } = parseLocale(urlPath);
  const name = (p: string) => pageLabel(locale, p, label(p));
  const lp = (p: string) => localePath(p, locale);
  if (path === "/") return [{ name: ui(locale).home, path: lp("/") }];
  const def = pages.find((p) => p.path === path);
  const parent =
    def?.layer === "product" ? "/manufactured-products"
    : def?.layer === "project" ? "/projects"
    : def?.layer === "market" && path !== "/markets" ? "/markets"
    : def?.layer === "segment" && path !== "/for-whom" ? "/for-whom"
    : null;
  return [
    { name: ui(locale).home, path: lp("/") },
    ...(parent ? [{ name: name(parent), path: lp(parent) }] : []),
    { name: name(path), path: lp(path) },
  ];
}

export const lastUpdated = (c?: PageContent) => c?.lastReviewed ?? facts.copyReviewed.value;

const plain = (s: string) => s.replace(/<[^>]+>/g, "");

/** Only confirmed facts are emitted as machine-readable claims. */
function organization() {
  return {
    "@type": ["Organization", "LocalBusiness"],
    "@id": orgId,
    name: site.name,
    url: site.url,
    slogan: site.tagline,
    logo: `${site.url}/media/images/na-logo.svg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    ...(facts.iso.confirmed && {
      hasCredential: { "@type": "EducationalOccupationalCredential", name: facts.iso.value, credentialCategory: "certification" },
    }),
    ...(facts.founded.confirmed && { foundingDate: facts.founded.value }),
    ...(facts.headcount.confirmed && {
      numberOfEmployees: { "@type": "QuantitativeValue", value: Number(facts.headcount.value) },
    }),
    // sameAs: add LinkedIn / directory profile URLs here once confirmed (copy brief: entity consistency).
  };
}

export function jsonLd(urlPath: string, c?: PageContent) {
  const { locale, path } = parseLocale(urlPath);
  const url = abs(urlPath);
  const graph: Record<string, unknown>[] = [organization()];
  const def = pages.find((p) => p.path === path);
  const name = def ? pageLabel(locale, path, def.label) : site.name;
  const desc = c?.meta.description;

  if (path === "/")
    graph.push({ "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, publisher: { "@id": orgId } });

  graph.push({
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbTrail(urlPath).map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.name, item: abs(b.path) })),
  });

  if (c) {
    const sections = c.sections;
    const faq = sections.flatMap((s) => (s.type === "faq" ? s.items : []));
    if (faq.length)
      graph.push({
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: plain(f.q), acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })),
      });

    graph.push({
      "@type": path === "/start-a-project" ? ["WebPage", "ContactPage"] : path === "/about" ? ["WebPage", "AboutPage"] : "WebPage",
      "@id": `${url}#webpage`,
      url,
      inLanguage: locale,
      name: plain(c.meta.title),
      description: desc,
      dateModified: lastUpdated(c),
      isPartOf: { "@id": `${site.url}/#website` },
      publisher: { "@id": orgId },
    });

    if (path === "/our-method" || path === "/engineering" || def?.layer === "segment" || (def?.layer === "market" && path !== "/markets"))
      graph.push({ "@type": "Service", name, description: desc, provider: { "@id": orgId }, areaServed: "North America", url });

    if (path === "/our-method") {
      const steps = sections.find((s) => s.type === "steps");
      if (steps && steps.type === "steps")
        graph.push({
          "@type": "HowTo",
          name: "How N.A. Structures delivers a complex residential structure",
          step: steps.items.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: plain(s.title), text: plain(s.body) })),
        });
    }

    if (def?.layer === "product")
      graph.push({
        "@type": "Product",
        name: locale === "fr" ? name : `${name} (manufactured structural system)`,
        description: desc,
        brand: { "@type": "Brand", name: site.name },
        manufacturer: { "@id": orgId },
        category: "Structural framing",
        url,
      });

    if (path === "/manufactured-products")
      graph.push({
        "@type": "ItemList",
        itemListElement: pages.filter((p) => p.layer === "product").map((p, i) => ({ "@type": "ListItem", position: i + 1, name: pageLabel(locale, p.path, p.label), url: abs(localePath(p.path, locale)) })),
      });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

/** Safe to embed inside <script type="application/ld+json">. */
export const serializeLd = (o: unknown) => JSON.stringify(o).replace(/</g, "\\u003c");
