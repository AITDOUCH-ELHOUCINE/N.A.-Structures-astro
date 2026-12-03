/**
 * Start a Project gateway. Pure logic with injected dependencies so it can be
 * tested without Strapi, email or the network (see scripts/test-inquiry.ts).
 *
 * Order: bot checks -> validate -> rate limit -> persist (Strapi, else durable
 * fallback) -> notify the lead inbox -> acknowledge the submitter.
 * A lead is "accepted" if at least one durable channel took it.
 */
import { inquirySchema, toEnum, ROLE_LABEL, TYPE_LABEL, STAGE_LABEL } from "./schema.ts";
import { checkUploads, type Upload } from "./files.ts";
import { ui } from "../../i18n/ui.ts";

export type Deps = {
  verifyBot: (token: string | undefined, ip: string) => Promise<boolean>;
  /** true = allowed. */
  rateLimit: (key: string) => boolean;
  /** Throws on failure. Resolves "duplicate" when submissionId already exists. */
  store: (record: StoredInquiry) => Promise<"created" | "duplicate">;
  fallback: (record: StoredInquiry) => Promise<void>;
  /** Inbox that receives new inquiries. */
  lead: () => string | null;
  /** Stores the attachments; returns one line per file. Throws on failure. */
  saveFiles: (submissionId: string, files: Upload[]) => Promise<string[]>;
  mail: (m: { to: string; replyTo?: string; subject: string; text: string }) => Promise<void>;
  now: () => Date;
  log: (level: "info" | "warn" | "error", msg: string, extra?: Record<string, unknown>) => void;
  /** e.g. "within 2 business days"; empty until the client sets the SLA. */
  slaText: string;
};

export type StoredInquiry = {
  submissionId: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  role: string;
  location: string;
  projectType: string;
  projectSize: string;
  designStage: string;
  deliveryDate: string;
  description: string;
  drawingsUrl: string;
  budget: string;
  /** One line per attached file. */
  attachments: string;
  source: string;
  status: "new";
  assignedTo: string;
  receivedAt: string;
};
export type Result =
  | { status: 200; body: { ok: true } }
  | { status: 400 | 422; body: { ok: false; error: string; fieldErrors?: Record<string, string> } }
  | { status: 429 | 503; body: { ok: false; error: string } };

export type Request = { fields: Record<string, unknown>; ip: string; botToken?: string; files?: Upload[] };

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
  const files = req.files ?? [];
  const rejected = checkUploads(files);
  if (rejected) return { status: 422, body: { ok: false, error: rejected } };

  // 3. Rate limit (per IP and per email), then bot verification.
  if (!d.rateLimit(`ip:${req.ip}`) || !d.rateLimit(`email:${input.email.toLowerCase()}`))
    return { status: 429, body: { ok: false, error: tr("Too many submissions. Please try again later.") } };
  if (!(await d.verifyBot(req.botToken, req.ip)))
    return { status: 400, body: { ok: false, error: tr("We could not verify that you are human. Please reload and try again.") } };

  // 4. Persist.
  const lead = d.lead();
  // Files first: an inquiry must never be confirmed while its drawings were lost.
  let attachments: string[] = [];
  if (files.length) {
    try {
      attachments = await d.saveFiles(input.submissionId, files);
    } catch (e) {
      d.log("error", "saving attachments failed", { submissionId: input.submissionId, err: String(e) });
      return { status: 503, body: { ok: false, error: tr("We could not record your project right now. Please try again in a few minutes.") } };
    }
  }

  const { website: _honeypot, ...fields } = input;
  const record: StoredInquiry = {
    ...fields,
    attachments: attachments.join("\n"),
    role: toEnum(input.role),
    projectType: toEnum(input.projectType),
    designStage: toEnum(input.designStage),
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

  // 5. Notify the lead inbox (also a durable channel).
  if (lead) {
    const text = [
      `New project inquiry (${record.submissionId})`,
      "",
      `Name: ${input.name}`,
      `Company: ${input.company}`,
      `Email: ${input.email}`,
      `Phone: ${input.phone || "-"}`,
      `Role: ${ROLE_LABEL[input.role]}`,
      "",
      `Location: ${input.location}`,
      `Project type: ${TYPE_LABEL[input.projectType]}`,
      `Size: ${input.projectSize || "-"}`,
      `Design stage: ${STAGE_LABEL[input.designStage]}`,
      `Structural delivery: ${input.deliveryDate || "-"}`,
      `Budget: ${input.budget || "-"}`,
      `Drawings: ${input.drawingsUrl || "-"}`,
      attachments.length ? `Attached files:\n${attachments.join("\n")}` : "Attached files: -",
      "",
      input.description,
      "",
      input.source ? `Source: ${input.source}` : "",
      `Received ${record.receivedAt}`,
    ].join("\n");
    try {
      await d.mail({ to: lead, replyTo: input.email, subject: `Project inquiry: ${input.name} (${ROLE_LABEL[input.role]}, ${input.location})`, text });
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
