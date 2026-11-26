/**
 * Accessibility audit: axe-core (WCAG 2.0/2.1 A + AA) on every page, desktop and mobile widths.
 *   npm run build && npm run a11y
 * Uses an installed Chrome/Edge (CHROME_PATH to override), so no browser download is needed.
 * Starts the built server itself. Reduced motion is emulated so reveal animations cannot hide content.
 */
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import AxeBuilder from '@axe-core/playwright';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const PORT = process.env.A11Y_PORT ?? '4398';
const base = `http://127.0.0.1:${PORT}`;
const chrome = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => p && existsSync(p));
if (!chrome) { console.error('No Chrome/Edge found. Set CHROME_PATH.'); process.exit(2); }

const server = spawn(process.execPath, [join(root, 'dist/server/entry.mjs')], { env: { ...process.env, HOST: '127.0.0.1', PORT }, stdio: 'ignore' });
const stop = () => server.kill();
process.on('exit', stop);

for (let i = 0; i < 40; i++) {
  try { if ((await fetch(base + '/robots.txt')).ok) break; } catch {}
  await new Promise((r) => setTimeout(r, 250));
}

const paths = [...(await (await fetch(base + '/sitemap.xml')).text()).matchAll(/<loc>[^<]*?(\/[^<]*)<\/loc>/g)].map((m) => m[1].replace(/^\/\/.*?(\/|$)/, '/'));
const urls = [...new Set(paths.map((p) => (p.startsWith('/') ? p : '/' + p)))].map((p) => p.replace(/^https?:\/\/[^/]+/, '') || '/');

const browser = await chromium.launch({ executablePath: chrome });
const failures = [];
let scans = 0;
for (const [label, viewport] of [['desktop', { width: 1280, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport, reducedMotion: 'reduce' });
  for (const path of urls) {
    const page = await ctx.newPage();
    await page.goto(base + path, { waitUntil: 'networkidle' });
    const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    scans++;
    for (const v of res.violations) failures.push({ label, path, id: v.id, impact: v.impact, nodes: v.nodes.length, help: v.help, sample: v.nodes[0]?.target?.join(' ') + ' :: ' + (v.nodes[0]?.failureSummary ?? '').split('\n')[1] });
    await page.close();
  }
  await ctx.close();
}
await browser.close();
stop();

const byRule = new Map();
for (const f of failures) {
  const k = f.id;
  const e = byRule.get(k) ?? { impact: f.impact, help: f.help, pages: new Set(), nodes: 0, sample: f.sample };
  e.pages.add(`${f.label}:${f.path}`); e.nodes += f.nodes; byRule.set(k, e);
}
console.log(`${scans} scans (${urls.length} pages x 2 viewports).`);
for (const [id, e] of byRule) console.log(`  ${e.impact?.toUpperCase().padEnd(8)} ${id}: ${e.help} (${e.pages.size} scans, ${e.nodes} nodes)\n           e.g. ${e.sample}`);
console.log(failures.length ? `${byRule.size} rule(s) violated.` : 'No violations.');
process.exit(failures.length ? 1 : 0);
