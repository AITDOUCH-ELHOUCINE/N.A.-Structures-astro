/**
 * Database backup, safe while Strapi is running.
 *   npm run backup                 -> backups/strapi-<timestamp>.db (SQLite) or .sql (Postgres via pg_dump)
 *   BACKUP_KEEP_DAYS=30            retention (default 30)
 *   BACKUP_DIR=/path               destination (default ./backups). Copy this folder off the machine (object storage).
 * Uses the same DATABASE_* variables as Strapi (cms/.env).
 */
import { mkdirSync, readdirSync, statSync, rmSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
try { process.loadEnvFile(join(root, '.env')); } catch {}

const dir = resolve(process.env.BACKUP_DIR ?? join(root, 'backups'));
const keepDays = Number(process.env.BACKUP_KEEP_DAYS ?? 30);
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
mkdirSync(dir, { recursive: true });

const client = process.env.DATABASE_CLIENT ?? 'sqlite';
let out;

if (client === 'sqlite') {
  const src = join(root, process.env.DATABASE_FILENAME ?? '.tmp/data.db');
  if (!existsSync(src)) { console.error(`No database at ${src}`); process.exit(1); }
  out = join(dir, `strapi-${stamp}.db`);
  const Database = require('better-sqlite3');
  const db = new Database(src, { readonly: true });
  await db.backup(out); // consistent snapshot even while Strapi writes
  db.close();
} else if (client === 'postgres') {
  out = join(dir, `strapi-${stamp}.sql`);
  const r = spawnSync('pg_dump', ['--no-owner', '--format=plain', '--file', out], {
    stdio: 'inherit',
    env: { ...process.env, PGHOST: process.env.DATABASE_HOST, PGPORT: process.env.DATABASE_PORT, PGDATABASE: process.env.DATABASE_NAME, PGUSER: process.env.DATABASE_USERNAME, PGPASSWORD: process.env.DATABASE_PASSWORD },
  });
  if (r.status !== 0) { console.error('pg_dump failed (is it installed and on PATH?)'); process.exit(1); }
} else { console.error(`Unsupported DATABASE_CLIENT ${client}`); process.exit(1); }

console.log(`Backup written: ${out} (${(statSync(out).size / 1024).toFixed(0)} KB)`);

let pruned = 0;
for (const f of readdirSync(dir)) {
  const p = join(dir, f);
  if (/^strapi-.*\.(db|sql)$/.test(f) && Date.now() - statSync(p).mtimeMs > keepDays * 864e5) { rmSync(p); pruned++; }
}
if (pruned) console.log(`Pruned ${pruned} backup(s) older than ${keepDays} days.`);
