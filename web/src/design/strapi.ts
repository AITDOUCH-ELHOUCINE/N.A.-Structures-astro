/** Reads `site-page` and `site-block` entries from Strapi 5. */
import type { Block, Page, Site } from './types.ts';

const blockFields = (field: string) =>
  [
    `populate[${field}][populate][texts]=true`,
    `populate[${field}][populate][links]=true`,
    `populate[${field}][populate][media][populate][0]=file`,
  ].join('&');

export async function fromStrapi(url: string, token?: string, mediaUrl?: string): Promise<Site> {
  const base = url.replace(/\/$/, '');
  const mediaBase = (mediaUrl || base).replace(/\/$/, '');

  const get = async (path: string): Promise<any[]> => {
    const res = await fetch(`${base}/api${path}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      signal: AbortSignal.timeout(30000),
    });
    if (!res.ok) throw new Error(`Strapi ${res.status} for ${path.split('?')[0]}`);
    return (await res.json()).data;
  };

  // An image or video chosen in the media library wins over the file shipped with the site.
  const block = (b: any): Block => ({
    name: b.name ?? undefined,
    template: b.template ?? undefined,
    shared: b.shared ?? undefined,
    raw: b.raw ?? undefined,
    texts: (b.texts ?? []).map((t: any) => ({ key: t.key, value: t.value ?? '' })),
    links: (b.links ?? []).map((l: any) => ({ key: l.key, href: l.href ?? '#' })),
    media: (b.media ?? []).map((m: any) => ({ key: m.key, path: m.file?.url ? new URL(m.file.url, `${mediaBase}/`).href : m.path })),
  });

  const query = ['before', 'sections', 'after'].map(blockFields).join('&');
  const [rows, blocks] = await Promise.all([
    get(`/site-pages?pagination[pageSize]=100&${query}`),
    get(`/site-blocks?pagination[pageSize]=100&${blockFields('block')}`),
  ]);
  if (!rows.length) throw new Error('Strapi has no published site pages (run: npm run seed:site --prefix cms)');

  const pages: Page[] = rows.map((row) => ({
    path: row.path,
    title: row.title,
    description: row.description ?? '',
    bodyAttributes: row.shell?.bodyAttributes ?? {},
    mainAttributes: row.shell?.mainAttributes ?? {},
    head: row.shell?.head ?? [],
    scripts: row.shell?.scripts ?? [],
    wrapperOpen: row.shell?.wrapperOpen ?? '',
    wrapperClose: row.shell?.wrapperClose ?? '',
    before: (row.before ?? []).map(block),
    sections: (row.sections ?? []).map(block),
    after: (row.after ?? []).map(block),
  }));
  return { pages, shared: Object.fromEntries(blocks.map((b) => [b.key, block(b.block)])) };
}
