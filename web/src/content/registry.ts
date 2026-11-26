/** URL path -> resolved page content, for every approved locale ("/our-method", "/fr/our-method"). */
import type { PageContent } from "./types";
import { pagesByLocale } from "./resolved";
import { locales, localePath } from "../i18n/config";

export const registry: Record<string, PageContent> = Object.fromEntries(
  locales.flatMap((l) => Object.entries(pagesByLocale[l] ?? {}).map(([p, c]) => [localePath(p, l), c])),
);

export const normalizePath = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p) || "/";
