import { z } from "zod";

/** Internal path, anchor, or absolute URL. */
const href = z
  .string()
  .regex(/^(\/|#|https?:\/\/|mailto:|tel:)/, "href must start with / # http(s):// mailto: or tel:");

const cta = z.object({ label: z.string().min(1), href });
const band = z.enum(["dark", "light"]).optional();
const id = z.string().regex(/^[a-z0-9-]+$/, "section id must be kebab-case");

const card = z.object({
  numeral: z.string().optional(),
  title: z.string().min(1),
  body: z.string().min(1),
  href: href.optional(),
  image: z.string().optional(),
});

const step = z.object({
  title: z.string().min(1),
  body: z.string().min(1),
  receive: z.string().optional(),
});

const section = z.discriminatedUnion("type", [
  z.object({ type: z.literal("text"), id, band, heading: z.string().min(1), body: z.string().min(1), cta: cta.optional(), image: z.string().optional(), imageAlt: z.string().optional() }),
  z.object({ type: z.literal("cards"), id, band, heading: z.string().min(1), intro: z.string().optional(), items: z.array(card).min(1), cta: cta.optional() }),
  z.object({ type: z.literal("steps"), id, band, heading: z.string().min(1), intro: z.string().optional(), items: z.array(step).min(1), cta: cta.optional() }),
  z.object({ type: z.literal("links"), id, band, heading: z.string().min(1), intro: z.string().optional(), items: z.array(z.object({ title: z.string().min(1), body: z.string(), href, image: z.string().optional() })).min(1), cta: cta.optional() }),
  z.object({ type: z.literal("faq"), id, band, heading: z.string().optional(), items: z.array(z.object({ q: z.string().min(1), a: z.string().min(1) })).min(1) }),
  z.object({ type: z.literal("cta"), id, band, heading: z.string().min(1), body: z.string().optional(), primaryCta: cta, secondaryCta: cta.optional(), image: z.string().optional() }),
]);

export const pageSchema = z
  .object({
    meta: z.object({
      title: z.string().min(10),
      description: z.string().min(50),
    }),
    hero: z.object({
      id: z.string().optional(),
      kicker: z.string().optional(),
      headline: z.string().min(1),
      subhead: z.string().min(1),
      primaryCta: cta.optional(),
      secondaryCta: cta.optional(),
      image: z.string().optional(),
      imageAlt: z.string().optional(),
    }),
    answer: z.string().optional(),
    lastReviewed: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "use YYYY-MM-DD").optional(),
    sections: z.array(section).min(1),
  })
  .superRefine((page, ctx) => {
    const seen = new Set<string>();
    page.sections.forEach((s, i) => {
      if (seen.has(s.id)) ctx.addIssue({ code: "custom", path: ["sections", i, "id"], message: `duplicate section id "${s.id}"` });
      seen.add(s.id);
    });
  });
