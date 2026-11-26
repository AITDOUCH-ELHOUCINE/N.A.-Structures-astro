/**
 * Locales. English is the default and lives at `/`; French lives at `/fr/...` with the SAME slugs
 * (decision: shared slugs are simpler to keep in sync; localized slugs are better for French SEO
 * and would be a content-model change: revisit with the client).
 *
 * A locale is only built and linked once it is `approved`: the copy brief says French follows
 * English sign-off. Flip it here (or set I18N_APPROVED=fr) when the French copy has been reviewed.
 * While unapproved, no /fr routes, hreflang tags, switcher or sitemap entries exist.
 */
export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

const envApproved = (
  (typeof process !== "undefined" && process.env.I18N_APPROVED) ||
  (import.meta as any).env?.I18N_APPROVED ||
  ""
)
  .split(",")
  .map((s: string) => s.trim());

export const approved: Record<Locale, boolean> = {
  en: true,
  fr: envApproved.includes("fr"), // false until French is signed off
};

export const activeLocales = (): Locale[] => locales.filter((l) => approved[l]);

export const localePath = (path: string, locale: Locale): string =>
  locale === defaultLocale ? path : `/${locale}${path === "/" ? "" : path}`;

/** "/fr/our-method" -> { locale: "fr", path: "/our-method" } */
export function parseLocale(pathname: string): { locale: Locale; path: string } {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  for (const l of locales) {
    if (l === defaultLocale) continue;
    if (clean === `/${l}`) return { locale: l, path: "/" };
    if (clean.startsWith(`/${l}/`)) return { locale: l, path: clean.slice(l.length + 1) };
  }
  return { locale: defaultLocale, path: clean || "/" };
}
