/**
 * Where the pages come from at build time.
 *   CONTENT_SOURCE=strapi  -> Strapi (the build fails if it is unreachable or empty)
 *   otherwise              -> the JSON files in ./content, which also seed Strapi
 * Templates (the markup) always live in the repository.
 */
import { fromStrapi } from './strapi.ts';
import type { Page, Site } from './types.ts';
import shared from './shared.json';

const files = import.meta.glob<Page>('./content/*.json', { eager: true, import: 'default' });
const markup = import.meta.glob<string>('./templates/*.html', { eager: true, query: '?raw', import: 'default' });

export const templates = new Map(
  Object.entries(markup).map(([file, html]) => [file.slice('./templates/'.length, -'.html'.length), html]),
);

let cache: Promise<Site> | undefined;

export function loadSite(): Promise<Site> {
  // In `astro dev` read again on every request, so a published edit shows on refresh.
  if (import.meta.env.DEV) return load();
  return (cache ??= load());
}

async function load(): Promise<Site> {
  const env = { ...import.meta.env, ...process.env };
  if (env.CONTENT_SOURCE !== 'strapi') return { pages: Object.values(files), shared: shared as Site['shared'] };
  if (!env.STRAPI_URL) throw new Error('CONTENT_SOURCE=strapi needs STRAPI_URL');
  return fromStrapi(env.STRAPI_URL, env.STRAPI_READ_TOKEN, env.PUBLIC_MEDIA_URL);
}
