/** Fails the build when a page points to a local file or page that does not exist, or left a slot unfilled. */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '../dist/client');
const html = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html'));
const isFile = (p) => existsSync(p) && statSync(p).isFile();
const problems = [];

for (const file of html) {
  const text = readFileSync(join(dist, file), 'utf8');
  const markup = text.replace(/<script[^>]*>[\s\S]*?<\/script>/g, (s) => s.slice(0, s.indexOf('>') + 1));
  if (/\{\{[tml]\d+\}\}/.test(markup)) problems.push(`${file}: unfilled slot`);
  for (const [, ref] of markup.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|data:|#)/.test(ref)) continue;
    if (!ref.startsWith('/')) { problems.push(`${file}: relative reference ${ref}`); continue; }
    const path = join(dist, decodeURI(ref.split(/[?#]/)[0]));
    if (!isFile(path) && !isFile(join(path, 'index.html'))) problems.push(`${file}: missing ${ref}`);
  }
}

console.log(`${html.length} pages checked, ${problems.length} problems`);
if (problems.length) {
  console.log([...new Set(problems)].slice(0, 30).map((p) => `  ${relative('.', p)}`).join('\n'));
  process.exit(1);
}
