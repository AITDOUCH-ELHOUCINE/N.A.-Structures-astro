import type { APIRoute } from "astro";
import { handleInquiry } from "../../server/inquiry/handler.ts";
import { productionDeps } from "../../server/inquiry/deps.ts";
import { MAX_FILES, MAX_TOTAL_BYTES, type Upload } from "../../server/inquiry/files.ts";

export const prerender = false;

const MAX_BODY = 20_000;
/** Attachments plus the text fields and multipart framing. */
const MAX_UPLOAD_BODY = MAX_TOTAL_BYTES + 200_000;

export const POST: APIRoute = async ({ request, clientAddress, redirect }) => {
  const type = request.headers.get("content-type") ?? "";
  const wantsJson = type.includes("application/json") || (request.headers.get("accept") ?? "").includes("application/json");

  let fields: Record<string, unknown> = {};
  const files: Upload[] = [];
  try {
    if (type.includes("multipart/form-data")) {
      // Refuse before reading: the whole body is held in memory.
      const length = Number(request.headers.get("content-length"));
      if (!(length > 0) || length > MAX_UPLOAD_BODY) return json({ ok: false, error: "Attachments are limited to 25 MB in total. Use the link field for larger sets." }, 413);
      for (const [key, value] of await request.formData()) {
        if (typeof value === "string") fields[key] = value.slice(0, MAX_BODY);
        else if (key === "files" && value.size > 0 && files.length <= MAX_FILES) files.push({ name: value.name, bytes: new Uint8Array(await value.arrayBuffer()) });
      }
    } else {
      const raw = await request.text();
      if (raw.length > MAX_BODY) return json({ ok: false, error: "Request too large." }, 413);
      if (type.includes("application/json")) fields = JSON.parse(raw);
      else for (const [k, v] of new URLSearchParams(raw)) fields[k] = v;
    }
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  const botToken = typeof fields["cf-turnstile-response"] === "string" ? (fields["cf-turnstile-response"] as string) : undefined;
  const result = await handleInquiry({ fields, files, ip: clientAddress ?? "unknown", botToken }, productionDeps());

  // No-JS fallback: plain form post -> redirect back with the outcome.
  if (!wantsJson) {
    if (result.status === 200) return redirect("/start-a-project?sent=1#confirmation", 303);
    const msg = encodeURIComponent(result.body.ok ? "" : result.body.error);
    return redirect(`/start-a-project?error=${msg}#form`, 303);
  }
  return json(result.body, result.status);
};

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });