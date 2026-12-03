import { readFile } from "node:fs/promises";
import { basename } from "node:path";
import type { APIRoute } from "astro";
import { fileStore } from "../../server/inquiry/deps.ts";
import { resolveLink } from "../../server/inquiry/files.ts";

export const prerender = false;

/** Download of an inquiry attachment through the signed link sent to the team. */
export const GET: APIRoute = async ({ url }) => {
  const path = resolveLink(fileStore(), url.searchParams);
  const bytes = path ? await readFile(path).catch(() => null) : null;
  if (!bytes) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Disposition": `attachment; filename="${basename(path!)}"`,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "private, no-store",
    },
  });
};