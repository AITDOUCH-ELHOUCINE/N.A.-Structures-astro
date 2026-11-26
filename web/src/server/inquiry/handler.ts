/**
 * Start a Project gateway. Pure logic with injected dependencies so it can be
 * tested without Strapi, email or the network (see scripts/test-inquiry.ts).
 *
 * Order: bot checks -> validate -> rate limit -> persist (Strapi, else durable
 * fallback) -> notify the regional lead -> acknowledge the submitter.
 * A lead is "accepted" if at least one durable channel took it.
 */
import { inquirySchema, toEnum, ROLE_LABEL, REGION_LABEL, type InquiryInput } from "./schema.ts";
import { ui } from "../../i18n/ui.ts";

export type Deps = {
  verifyBot: (token: string | undefined, ip: string) => Promise<boolean>;
  /** true = allowed. */
  rateLimit: (key: string) => boolean;
  /** Throws on failure. Resolves "duplicate" when submissionId already exists. */
  store: (record: StoredInquiry) => Promise<"created" | "duplicate">;
  fallback: (record: StoredInquiry) => Promise<void>;
  /** Lead address for a region, or the default inbox. */
  leadFor: (region: InquiryInput["region"]) => string | null;
  mail: (m: { to: string; replyTo?: string; subject: string; text: string }) => Promise<void>;
  now: () => Date;
  log: (level: "info" | "warn" | "error", msg: string, extra?: Record<string, unknown>) => void;
  /** e.g. "within 2 business days"; empty until the client sets the SLA. */
  slaText: string;
};

export type StoredInquiry = {
  submissionId: string;
  role: string;
  region: string;
  scale: string;
  timeline: string;
  projectType: string;
  name: string;
  firm: string;
  email: string;
  drawingsUrl: string;
  source: string;
  status: "new";
  assignedTo: string;
  receivedAt: string;
};

export type Result =
  | { status: 200; body: { ok: true } }
  | { status: 400 | 422; body: { ok: false; error: string; fieldErrors?: Record<string, string> } }
  | { status: 429 | 503; body: { ok: false; error: string } };

export type Request = { fields: Record<string, unknown>; ip: string; botToken?: string };

export async function handleInquiry(req: Request, d: Deps): Promise<Result> {
  const L = ui(req.fields.locale === "fr" ? "fr" : "en");
  const tr = (m: string) => L.serverErrors[m] ?? m;
  // 1. Honeypot: pretend success so bots learn nothing.
  if (typeof req.fields.website === "string" && req.fields.website.trim() !== "") {
    d.log("info", "honeypot hit", { ip: req.ip });
    return { status: 200, body: { ok: true } };
  }

  // 2. Validate.
  const parsed = inquirySchema.safeParse(req.fields);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const i of parsed.error.issues) fieldErrors[String(i.path[0] ?? "form")] ??= tr(i.message);
    return { status: 422, body: { ok: false, error: tr("Please check the highlighted fields."), fieldErrors } };
  }
  const input = parsed.data;

  // 3. Rate limit (per IP and per email), then bot verification.
  if (!d.rateLimit(`ip:${req.ip}`) || !d.rateLimit(`email:${input.email.toLowerCase()}`))
    return { status: 429, body: { ok: false, error: tr("Too many submissions. Please try again later.") } };
  if (!(await d.verifyBot(req.botToken, req.ip)))
    return { status: 400, body: { ok: false, error: tr("We could not verify that you are human. Please reload and try again.") } };

  // 4. Persist.
  const lead = d.leadFor(input.region);
  const record: StoredInquiry = {
    submissionId: input.submissionId,
    role: toEnum(input.role),
    region: toEnum(input.region),
    scale: input.scale,
    timeline: input.timeline,
    projectType: input.projectType,
    name: input.name,
    firm: input.firm,
    email: input.email,
    drawingsUrl: input.drawingsUrl,
    source: input.source,
    status: "new",
    assignedTo: lead ?? "",
    receivedAt: d.now().toISOString(),
  };

  let durable = false;
  try {
    const r = await d.store(record);
    durable = true;
    if (r === "duplicate") {
      d.log("info", "duplicate submission ignored", { submissionId: record.submissionId });
      return { status: 200, body: { ok: true } }; // already handled; do not re-email
    }
  } catch (e) {
    d.log("error", "store failed, using fallback", { submissionId: record.submissionId, err: String(e) });
    try {
      await d.fallback(record);
      durable = true;
    } catch (e2) {
      d.log("error", "fallback failed", { submissionId: record.submissionId, err: String(e2) });
    }
  }

  // 5. Notify the regional lead (also a durable channel).
  if (lead) {
    const text = [
      `New project inquiry (${record.submissionId})`,
      "",
      `Role: ${ROLE_LABEL[input.role]}`,
      `Region: ${REGION_LABEL[input.region]}`,
      `Scale: ${input.scale}`,
      `Timeline: ${input.timeline}`,
      `Project: ${input.projectType}`,
      "",
      `Name: ${input.name}`,
      `Firm: ${input.firm || "-"}`,
      `Email: ${input.email}`,
      `Drawings: ${input.drawingsUrl || "-"}`,
      input.source ? `Source: ${input.source}` : "",
      "",
      `Received ${record.receivedAt}`,
    ].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");
    try {
      await d.mail({ to: lead, replyTo: input.email, subject: `Project inquiry: ${input.name} (${ROLE_LABEL[input.role]}, ${REGION_LABEL[input.region]})`, text });
      durable = true;
    } catch (e) {
      d.log("error", "lead email failed", { submissionId: record.submissionId, err: String(e) });
    }
  }

  if (!durable) return { status: 503, body: { ok: false, error: tr("We could not record your project right now. Please try again in a few minutes.") } };

  // 6. Acknowledge (best effort; never fails the request).
  try {
    await d.mail({
      to: input.email,
      subject: L.ack.subject,
      text: [L.ack.hello(input.name), L.ack.review(d.slaText), L.ack.next, "", "N.A. Structures"].join("\n"),
    });
  } catch (e) {
    d.log("warn", "ack email failed", { submissionId: record.submissionId, err: String(e) });
  }

  return { status: 200, body: { ok: true } };
}
