import { pages, type PageDef } from "./site";
import { checkStrapiHealth, fetchStrapiPage, type StrapiPage } from "./strapi";

export async function loadStub(path: string): Promise<{
  page: PageDef;
  cms: StrapiPage | null;
  cmsOnline: boolean;
}> {
  const page = pages.find((p) => p.path === path);
  if (!page) {
    throw new Error(`Unknown page path in site registry: ${path}`);
  }

  const slug = path === "/" ? "home" : path.replace(/^\//, "").replace(/\//g, "-");
  const [cms, cmsOnline] = await Promise.all([
    fetchStrapiPage(slug),
    checkStrapiHealth(),
  ]);

  return { page, cms, cmsOnline };
}
