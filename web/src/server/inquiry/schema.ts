import { z } from "zod";

export const ROLES = ["architect", "general-contractor", "owners-representative", "other"] as const;
export const REGIONS = ["american-east", "mountain-west", "southwest-west", "other"] as const;

const text = (max: number) => z.string().trim().max(max);

/** What the browser sends (kebab-case option values, as in the form). */
export const inquirySchema = z.object({
  role: z.enum(ROLES, { errorMap: () => ({ message: "Choose your role." }) }),
  region: z.enum(REGIONS, { errorMap: () => ({ message: "Choose a project region." }) }),
  scale: text(200).min(1, "Tell us the approximate scale."),
  timeline: text(200).min(1, "Tell us your target timeline."),
  projectType: text(2000).min(1, "Describe the project type and structural scope."),
  name: text(120).min(1, "Enter your name."),
  firm: text(160).optional().default(""),
  email: text(254).email("Enter a valid email address."),
  drawingsUrl: text(500)
    .optional()
    .default("")
    .refine((v) => v === "" || /^https?:\/\//i.test(v), "Drawings link must start with http:// or https://"),
  /** Client-generated, makes double submits idempotent. */
  submissionId: z.string().regex(/^[A-Za-z0-9-]{8,64}$/, "Invalid submission id."),
  /** UTM string or referrer, optional. */
  source: text(300).optional().default(""),
  /** Honeypot: real users never fill this. */
  website: z.string().optional().default(""),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

/** Strapi enums use underscores. */
export const toEnum = (v: string) => v.replace(/-/g, "_");

export const ROLE_LABEL: Record<(typeof ROLES)[number], string> = {
  architect: "Architect",
  "general-contractor": "General contractor",
  "owners-representative": "Owner's representative",
  other: "Other",
};

export const REGION_LABEL: Record<(typeof REGIONS)[number], string> = {
  "american-east": "American East",
  "mountain-west": "Mountain West",
  "southwest-west": "Southwest & West",
  other: "Other",
};
