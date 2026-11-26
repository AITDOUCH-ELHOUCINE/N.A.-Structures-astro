/** Run: npm run test:map. Every checked-in page must survive PageContent -> Strapi -> PageContent unchanged. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { toStrapi, fromStrapi } from "../src/content/strapi-map.ts";
import { pageSchema } from "../src/content/schema.ts";

const dir = join(dirname(fileURLToPath(import.meta.url)), "../src/content");
const SKIP = new Set(["index", "types", "schema", "facts", "resolve", "resolved", "market-pages", "project-pages", "registry", "local", "strapi-map", "strapi-source"]);
const clean = (v: unknown) => JSON.parse(JSON.stringify(v)); // drop undefined like a real HTTP round trip

const seen = new Set<object>();
for (const file of readdirSync(dir).filter((f) => f.endsWith(".ts") && !SKIP.has(f.slice(0, -3))).sort()) {
  const mod = await import(pathToFileURL(join(dir, file)).href);
  for (const [exp, page] of Object.entries<any>(mod)) {
    if (!page || typeof page !== "object" || !page.hero || !page.meta || seen.has(page)) continue;
    seen.add(page);
    test(`${file}:${exp} round-trips through the Strapi shape`, () => {
      const doc = clean(toStrapi("/x", "global", "X", page));
      // Strapi adds ids to components; the mapper must ignore them.
      doc.hero.id = 1;
      doc.sections.forEach((s: any, i: number) => { s.id = i + 10; s.items?.forEach((it: any, j: number) => (it.id = j + 100)); });
      const back = fromStrapi(doc);
      assert.deepEqual(clean(back), clean(page));
      assert.ok(pageSchema.safeParse(back).success);
    });
  }
}
