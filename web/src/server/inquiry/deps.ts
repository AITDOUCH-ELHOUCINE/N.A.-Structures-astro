/** Production wiring for the gateway. All configuration comes from environment variables (see web/.env.example). */
import { appendFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import type { Deps, StoredInquiry } from "./handler.ts";
import { saveUploads, type FileStore } from "./files.ts";

const env = (k: string): string | undefined => {
  const v = (import.meta.env as Record<string, string | undefined>)[k] ?? process.env[k];
  return v && v.trim() !== "" ? v.trim() : undefined;
};

const log: Deps["log"] = (level, msg, extra) =>
  console[level === "info" ? "log" : level](JSON.stringify({ scope: "inquiry", level, msg, ...extra }));

/** Sliding window, in memory: fine for one instance. Swap for KV/Redis if the site is scaled out. */
function makeRateLimiter(max: number, windowMs: number) {
  const hits = new Map<string, number[]>();
  return (key: string) => {
    const now = Date.now();
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= max) {
      hits.set(key, recent);
      return false;
    }
    recent.push(now);
    hits.set(key, recent);
    if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
    return true;
  };
}

async function verifyTurnstile(token: string | undefined, ip: string) {
  const secret = env("TURNSTILE_SECRET");
  if (!secret) {
    log("warn", "TURNSTILE_SECRET not set: bot verification skipped");
    return true;
  }
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    });
    return ((await res.json()) as { success?: boolean }).success === true;
  } catch (e) {
    log("error", "turnstile unreachable", { err: String(e) });
    return false;
  }
}

async function storeInStrapi(r: StoredInquiry): Promise<"created" | "duplicate"> {
  const base = (env("STRAPI_URL") ?? env("PUBLIC_STRAPI_URL") ?? "http://localhost:1337").replace(/\/$/, "");
  const token = env("STRAPI_API_TOKEN");
  if (!token) throw new Error("STRAPI_API_TOKEN not set");
  const res = await fetch(`${base}/api/project-inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ data: r }),
    signal: AbortSignal.timeout(8000),
  });
  if (res.ok) return "created";
  const body = await res.text().catch(() => "");
  // Strapi returns 400 ValidationError "This attribute must be unique" for a repeated submissionId.
  if (res.status === 400 && /unique/i.test(body) && /submissionId/i.test(body)) return "duplicate";
  throw new Error(`Strapi ${res.status}: ${body.slice(0, 200)}`);
}

async function fileFallback(r: StoredInquiry) {
  const path = env("INQUIRY_FALLBACK_PATH") ?? ".data/inquiries-fallback.jsonl";
  await mkdir(dirname(path), { recursive: true });
  await appendFile(path, JSON.stringify(r) + "\n", "utf8");
}

async function mail(m: Parameters<Deps["mail"]>[0]) {
  const token = env("POSTMARK_TOKEN");
  const from = env("MAIL_FROM");
  if (!token || !from) {
    log("warn", "email not configured (POSTMARK_TOKEN, MAIL_FROM): not sent", { to: m.to, subject: m.subject });
    throw new Error("mail not configured");
  }
  const res = await fetch("https://api.postmarkapp.com/email", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Postmark-Server-Token": token },
    body: JSON.stringify({ From: from, To: m.to, ReplyTo: m.replyTo, Subject: m.subject, TextBody: m.text, MessageStream: "outbound" }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Postmark ${res.status}`);
}

/** The location is free text, so every inquiry goes to one inbox, which forwards to the regional lead. */
const lead: Deps["lead"] = () => env("LEAD_EMAIL_DEFAULT") ?? null;
export const fileStore = (): FileStore => ({
  dir: env("INQUIRY_UPLOAD_DIR") ?? ".data/uploads",
  secret: env("FILE_LINK_SECRET"),
  siteUrl: env("PUBLIC_SITE_URL") ?? "http://localhost:4321",
  now: () => new Date(),
});

export function productionDeps(): Deps {
  return {
    verifyBot: verifyTurnstile,
    rateLimit: limiter,
    store: storeInStrapi,
    fallback: fileFallback,
    lead,
    mail,
    saveFiles: (id, files) => saveUploads(fileStore(), id, files),
    now: () => new Date(),
    log,
    slaText: env("RESPONSE_SLA_TEXT") ?? "",
  };
}

const limiter = makeRateLimiter(Number(env("INQUIRY_RATE_MAX") ?? 5), 60 * 60 * 1000);
