import type { APIRoute } from "astro";
import { handleInquiry } from "../../server/inquiry/handler.ts";
import { productionDeps } from "../../server/inquiry/deps.ts";

export const prerender = false;

const MAX_BODY = 20_000;

export const POST: APIRoute = async ({ request, clientAddress, redirect }) => {
  const type = request.headers.get("content-type") ?? "";
  const wantsJson = type.includes("application/json");

  let fields: Record<string, unknown> = {};
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY) return json({ ok: false, error: "Request too large." }, 413);
    if (wantsJson) fields = JSON.parse(raw);
    else for (const [k, v] of new URLSearchParams(raw)) fields[k] = v;
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  const botToken = typeof fields["cf-turnstile-response"] === "string" ? (fields["cf-turnstile-response"] as string) : undefined;
  const result = await handleInquiry({ fields, ip: clientAddress ?? "unknown", botToken }, productionDeps());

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
