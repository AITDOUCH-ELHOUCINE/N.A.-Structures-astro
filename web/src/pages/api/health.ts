import type { APIRoute } from "astro";
import { mkdir, appendFile } from "node:fs/promises";
import { dirname } from "node:path";
import { checkHealth } from "../../server/health.ts";

export const prerender = false;

const env = (k: string): string | undefined => {
  const v = (import.meta.env as Record<string, string | undefined>)[k] ?? process.env[k];
  return v && v.trim() !== "" ? v.trim() : undefined;
};
const headers = { "Content-Type": "application/json", "Cache-Control": "no-store" };

/** GET /api/health is a public liveness probe. GET /api/health?deep=1 needs `Authorization: Bearer $HEALTH_TOKEN`. */
export const GET: APIRoute = async ({ request, url }) => {
  if (url.searchParams.get("deep") !== "1") return new Response(JSON.stringify({ ok: true }), { headers });

  const secret = env("HEALTH_TOKEN");
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`)
    return new Response(JSON.stringify({ ok: false, error: "unauthorized" }), { status: 401, headers });

  const result = await checkHealth({
    env,
    fetch,
    writable: async (path) => {
      try {
        await mkdir(dirname(path), { recursive: true });
        await appendFile(path, "");
        return true;
      } catch {
        return false;
      }
    },
  });
  return new Response(JSON.stringify(result), { status: result.ok ? 200 : 503, headers });
};
