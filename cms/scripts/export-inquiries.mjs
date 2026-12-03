/**
 * Weekly lead export (inquiries are the business's leads). Works against a running Strapi over REST.
 *   STRAPI_URL=https://cms.example.com STRAPI_EXPORT_TOKEN=... npm run export:inquiries
 * STRAPI_EXPORT_TOKEN must be a separate READ-ONLY token (find on Project Inquiry); the gateway's create-only token cannot read.
 * Writes exports/inquiries-<date>.csv (UTF-8 with BOM so Excel opens accents correctly).
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
try { process.loadEnvFile(join(root, '.env')); } catch {}

const url = (process.env.STRAPI_URL ?? 'http://localhost:1337').replace(/\/$/, '');
const token = process.env.STRAPI_EXPORT_TOKEN;
if (!token) { console.error('STRAPI_EXPORT_TOKEN is not set'); process.exit(1); }

const cols = ['receivedAt', 'status', 'assignedTo', 'name', 'company', 'email', 'phone', 'role', 'location', 'projectType', 'projectSize', 'designStage', 'deliveryDate', 'budget', 'drawingsUrl', 'attachments', 'description', 'source', 'submissionId'];
const rows = [];
for (let page = 1; ; page++) {
  const res = await fetch(`${url}/api/project-inquiries?pagination[page]=${page}&pagination[pageSize]=100&sort=receivedAt:asc`, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) { console.error(`Strapi ${res.status}: ${(await res.text()).slice(0, 200)}`); process.exit(1); }
  const body = await res.json();
  rows.push(...body.data);
  if (page >= (body.meta?.pagination?.pageCount ?? 1)) break;
}

// Neutralise spreadsheet formula injection (cells starting with = + - @) as well as CSV quoting.
const cell = (v) => {
  let s = v == null ? '' : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const csv = [cols.join(','), ...rows.map((r) => cols.map((c) => cell(r[c])).join(','))].join('\r\n') + '\r\n';

const dir = resolve(process.env.EXPORT_DIR ?? join(root, 'exports'));
mkdirSync(dir, { recursive: true });
const file = join(dir, `inquiries-${new Date().toISOString().slice(0, 10)}.csv`);
writeFileSync(file, '﻿' + csv, 'utf8');
console.log(`Exported ${rows.length} inquiries to ${file}`);
