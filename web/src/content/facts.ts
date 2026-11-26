/**
 * Single source of truth for claims that appear on more than one page.
 * Content references them as {{facts.key}}; never type these numbers inline.
 *
 * `confirmed: false` means the client has not signed the value off yet
 * (see "Open items to confirm" in the copy brief). `npm run validate:strict`
 * fails while any fact is unconfirmed, so unverified claims cannot ship.
 */
export type Fact = { value: string; confirmed: boolean; note?: string };

export const facts = {
  founded: {
    value: "2017",
    confirmed: false,
    note: "Copy brief says 2017 (foundations, About hero) and 2016 (Home/About answer blocks).",
  },
  headcount: {
    value: "90",
    confirmed: false,
    note: "Copy brief says around 90 (foundations, About hero) and around 86 (answer blocks, open items).",
  },
  facilitySqFt: {
    value: "31,000",
    confirmed: false,
    note: "Copy brief says 30,000 (most pages) and 31,000 (About, foundations). Exterior area (65 000) is a separate figure.",
  },
  iso: { value: "ISO 9001:2015", confirmed: true },
  /** Date the copy was last reviewed against the brief; drives "Last updated" and sitemap lastmod. Override per page with `lastReviewed`. */
  copyReviewed: { value: "2026-11-04", confirmed: true },
  address: { value: "Lévis / Saint-Nicolas, Québec", confirmed: true },
} satisfies Record<string, Fact>;

export type FactKey = keyof typeof facts;
