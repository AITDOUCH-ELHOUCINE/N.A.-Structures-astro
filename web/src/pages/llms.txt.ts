import type { APIRoute } from "astro";
import { site, pages } from "../lib/site";
import { registry } from "../content/registry";

const plain = (s: string) => s.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const groups: [string, string[]][] = [
  ["Core", ["/", "/our-method", "/engineering", "/about", "/start-a-project"]],
  ["Manufactured products", ["/manufactured-products", "/floors", "/walls", "/roof", "/steel-lumber"]],
  ["Projects", Object.keys(registry).filter((p) => p.startsWith("/projects")).sort()],
  ["Markets", Object.keys(registry).filter((p) => p.startsWith("/markets")).sort()],
  ["Who we work with", ["/for-whom", "/for-architects", "/for-builders", "/for-owners-representatives"]],
];

export const GET: APIRoute = () => {
  const home = registry["/"];
  const line = (p: string) => {
    const label = pages.find((x) => x.path === p)?.label ?? p;
    return `- [${label}](${site.url}${p === "/" ? "" : p}): ${plain(registry[p].meta.description)}`;
  };
  const body = [
    `# ${site.name}`,
    "",
    `> ${plain(home.answer ?? home.meta.description)}`,
    "",
    ...groups.flatMap(([h, ps]) => [`## ${h}`, ...ps.filter((p) => registry[p]).map(line), ""]),
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
