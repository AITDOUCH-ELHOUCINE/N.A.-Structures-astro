import { z } from "zod";

export const ROLES = ["architect", "general-contractor", "owners-representative", "engineer", "owner", "other"] as const;
export const PROJECT_TYPES = ["new-residence", "addition-renovation", "other"] as const;
export const STAGES = ["concept", "design-development", "construction-documents", "estimating", "other"] as const;

const text = (max: number) => z.string().trim().max(max);
const optional = (max: number) => text(max).optional().default("");
const choice = <T extends readonly [string, ...string[]]>(values: T, message: string) =>
  z.enum(values, { errorMap: () => ({ message }) });

/** What the browser sends (kebab-case option values, as in public/scripts/inquiry.js). */
export const inquirySchema = z.object({
  name: text(120).min(1, "Enter your name."),
  company: text(160).min(1, "Enter your company."),
  email: text(254).email("Enter a valid email address."),
  phone: optional(40),
  role: choice(ROLES, "Choose your role."),
  location: text(200).min(1, "Tell us the project location."),
  projectType: choice(PROJECT_TYPES, "Choose a project type."),
  projectSize: optional(200),
  designStage: choice(STAGES, "Choose a design stage."),
  deliveryDate: optional(200),
  description: text(4000).min(1, "Describe the project."),
  drawingsUrl: optional(500).refine((v) => v === "" || /^https?:\/\//i.test(v), "Drawings link must start with http:// or https://"),
  budget: optional(200),
  /** Client-generated, makes double submits idempotent. */
  submissionId: z.string().regex(/^[A-Za-z0-9-]{8,64}$/, "Invalid submission id."),
  /** UTM string or referrer, optional. */
  source: optional(300),
  /** Honeypot: real users never fill this. */
  website: z.string().optional().default(""),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
/** Strapi enums use underscores. */
export const toEnum = (v: string) => v.replace(/-/g, "_");

export const ROLE_LABEL: Record<(typeof ROLES)[number], string> = {
  architect: "Architect",
  "general-contractor": "General contractor or builder",
  "owners-representative": "Owner's representative",
  engineer: "Engineer",
  owner: "Owner",
  other: "Other",
};

export const TYPE_LABEL: Record<(typeof PROJECT_TYPES)[number], string> = {
  "new-residence": "New custom residence",
  "addition-renovation": "Addition or renovation",
  other: "Other structural scope",
};

export const STAGE_LABEL: Record<(typeof STAGES)[number], string> = {
  concept: "Concept",
  "design-development": "Design development",
  "construction-documents": "Construction documents",
  estimating: "Ready for estimating",
  other: "Other",
};