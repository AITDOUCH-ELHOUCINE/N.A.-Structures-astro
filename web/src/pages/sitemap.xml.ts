import type { APIRoute } from 'astro';
import { loadSite } from '../design/source.ts';

export const GET: APIRoute = async ({ site }) => {
  const { pages } = await loadSite();
  const urls = pages
    .filter((p) => p.path !== '/soon')
    .map((p) => `  <url><loc>${new URL(p.path, site).href}</loc></url>`)
    .sort();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};