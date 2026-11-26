import type { APIRoute } from "astro";
import { site } from "../lib/site";
import { registry } from "../content/registry";
import { lastUpdated } from "../lib/seo";
import { activeLocales, localePath, parseLocale } from "../i18n/config";

const abs = (p: string) => `${site.url}${p === "/" ? "" : p}`;

export const GET: APIRoute = () => {
  const urls = Object.entries(registry)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([urlPath, c]) => {
      const { path } = parseLocale(urlPath);
      const alts = activeLocales().filter((l) => registry[localePath(path, l)]);
      const links = alts.length > 1
        ? alts.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${abs(localePath(path, l))}"/>`).join("")
        : "";
      return `  <url><loc>${abs(urlPath)}</loc><lastmod>${lastUpdated(c)}</lastmod>${links}</url>`;
    })
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
