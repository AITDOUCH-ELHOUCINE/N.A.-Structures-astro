import type { APIRoute } from "astro";
import { site } from "../lib/site";

export const GET: APIRoute = () => {
  const group = (agents: string[], allow: boolean) =>
    agents.map((a) => `User-agent: ${a}`).join("\n") + `\n${allow ? "Allow: /" : "Disallow: /"}\n`;
  const body = [
    "User-agent: *\nAllow: /\n",
    "# AI search and answer crawlers: allowed, so the site can be cited.",
    group(site.crawlers.search, true),
    "# AI training crawlers: a client decision, set in site.crawlers.allowTraining.",
    group(site.crawlers.training, site.crawlers.allowTraining),
    `Sitemap: ${site.url}/sitemap.xml`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
