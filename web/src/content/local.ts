/** The checked-in content: default source, and the snapshot that seeds Strapi. path -> raw page (tokens unresolved). */
import type { PageContent } from "./types";
import * as raw from "./index";
import { marketPages } from "./market-pages";
import { projectPages } from "./project-pages";

export const localPages: Record<string, PageContent> = {
  "/": raw.homePage,
  "/our-method": raw.ourMethodPage,
  "/engineering": raw.engineeringPage,
  "/manufactured-products": raw.manufacturedProductsPage,
  "/floors": raw.floorsPage,
  "/roof": raw.roofPage,
  "/walls": raw.wallsPage,
  "/steel-lumber": raw.steelLumberPage,
  "/projects": raw.projectsPage,
  "/markets": raw.marketsPage,
  "/for-whom": raw.forWhomPage,
  "/for-architects": raw.forArchitectsPage,
  "/for-builders": raw.forBuildersPage,
  "/for-owners-representatives": raw.forOwnersRepresentativesPage,
  "/about": raw.aboutPage,
  "/start-a-project": raw.startAProjectPage,
  ...Object.fromEntries(Object.entries(projectPages).map(([s, p]) => [`/projects/${s}`, p])),
  ...Object.fromEntries(Object.entries(marketPages).map(([s, p]) => [`/markets/${s}`, p])),
};
