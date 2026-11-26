# N.A. Structures site: operations runbook

What to watch, what to do when it breaks, and how to recover. Commands run from the repo root unless noted.

## Architecture in one paragraph

Static pages (Astro) plus two server routes, `/api/inquiry` (Start a Project) and `/api/health`, served by `node web/dist/server/entry.mjs`. Content lives in checked-in files or in Strapi (`CONTENT_SOURCE`); Strapi also stores inquiries. A lead can reach us through three channels: Strapi, a local fallback file, and the regional lead's email. The form only fails if all three fail.

## Monitoring and alerts

| Check | How | Alert when | Who acts |
|---|---|---|---|
| Site and lead pipeline (nightly and on demand) | `.github/workflows/monitor.yml` runs `web/scripts/synthetic.mjs` against `BASE_URL`: key pages render, JSON-LD parses, sitemap, form endpoint answers 422 to a bad payload (no lead is created), `/api/health?deep=1` | The workflow fails: GitHub emails the repo watchers. Add a Slack/email step if more people need it | Site owner |
| Liveness | `GET /api/health` returns `{"ok":true}`; point the host's or an uptime service's probe at it | Not 200 for 2 min | Site owner |
| Lead pipeline detail | `GET /api/health?deep=1` with `Authorization: Bearer $HEALTH_TOKEN`: Strapi reachable, token valid, fallback writable, email configured, an inbox for every region, bot check configured | HTTP 503 (critical: no inbox for a region, or no durable channel) | Site owner |
| Builds | CI `site` workflow (validate, tests, build, budgets, a11y) | Failed run on `main` | Whoever merged |
| CMS publish reaching the site | Strapi webhook calls `DEPLOY_HOOK_URL` on publish | Published change not live after 10 min: check the host's build log | Site owner |
| Search and AI visibility | Search Console and Bing Webmaster (sitemap submitted); every quarter, ask ChatGPT, Perplexity and Gemini the primary queries from the copy brief and note whether N.A. Structures is cited | Dropped from results it held | Marketing |

Not covered yet: a funnel dashboard (views, starts, submits, errors). Add a cookie-less analytics tool (e.g. Plausible) and track the form's `sent=1` and error states.

## Incidents

**Form is failing or leads may be lost**
1. `GET /api/health?deep=1`. Read which checks are false.
2. Strapi down or token invalid: submissions are still captured in the fallback file (`INQUIRY_FALLBACK_PATH`, default `web/.data/inquiries-fallback.jsonl`) and emailed to the lead. Fix Strapi, then replay the file: each line is one JSON inquiry; POST each to Strapi `/api/project-inquiries` as `{"data": <line>}` (`submissionId` is unique, so a replay cannot duplicate).
3. Email not configured or failing: leads are still in Strapi. Export them (`npm run export:inquiries --prefix cms`) and forward manually.
4. `503` from `/api/inquiry`: every channel failed. Treat as an outage; tell visitors to email the regional lead directly until fixed.

**Bad content went live**
Unpublish the page in Strapi (the webhook rebuilds), or redeploy the previous successful build from the host. The static site never depends on Strapi at request time.

**Strapi is down and a rebuild is needed**
Production builds with `CONTENT_SOURCE=strapi` fail on purpose when Strapi is unreachable, and the previous deployment stays live. To ship a code fix meanwhile, build with `CONTENT_SOURCE=local` (the checked-in snapshot; check it is not older than the CMS content you care about).

## Backups and recovery

| What | How | Frequency | Keep |
|---|---|---|---|
| Strapi database | `npm run backup --prefix cms` (SQLite: consistent online copy; Postgres: `pg_dump`). Copy `cms/backups/` to object storage | Daily (cron or scheduler) | 30 days (`BACKUP_KEEP_DAYS`) |
| Inquiries as CSV | `npm run export:inquiries --prefix cms` with a **read-only** `STRAPI_EXPORT_TOKEN` | Weekly | Indefinitely, in the business's own storage |
| Uploaded media | Strapi upload provider's bucket versioning (if media moves to Strapi); today images are in git under `web/public/media` | n/a | n/a |
| Site | The host's previous deployments; `main` in git | Every build | Host's retention |

**Restore the CMS:** stop Strapi, put the backup back (SQLite: copy over `DATABASE_FILENAME`; Postgres: `psql < strapi-....sql` into an empty database), start Strapi, run `GET /_health`, rebuild the site. **Rehearse this once before launch and after any hosting change.** An untested backup is not a backup.

Site recovery time is minutes (redeploy the last build). CMS recovery time depends on the restore above. Both are well inside what a marketing site needs.

## Secrets and rotation

All in the host's environment (never in git): `STRAPI_API_TOKEN` (create-only), `STRAPI_EXPORT_TOKEN` (read-only), `POSTMARK_TOKEN`, `TURNSTILE_SECRET`, `HEALTH_TOKEN`, `DEPLOY_HOOK_URL`, Strapi's own `APP_KEYS`/`JWT` secrets. Rotate `STRAPI_API_TOKEN`, `POSTMARK_TOKEN` and `HEALTH_TOKEN` when anyone with access leaves. `PUBLIC_SITE_URL` must equal the real origin or form posts are rejected with 403.

## Quality gates (what runs where)

| Gate | Command | Runs in |
|---|---|---|
| Content validation (errors fail) | `npm run validate` | every build |
| Release gate: unconfirmed facts, markers, answer-block length, alt text | `npm run validate:strict` | manually, before launch |
| Unit tests: gateway, Strapi mapping, health | `npm run test:inquiry`, `test:map`, `test:health` | every build |
| Page weight budgets: JS 50 KB gz, CSS 40 KB gz, non-lazy images 600 KB, all images 4 MB | `npm run budgets` | every build |
| Accessibility (axe, WCAG 2.1 A/AA, desktop and mobile, all pages) | `npm run a11y` (needs Chrome or Edge) | CI |
| Lighthouse (performance, accessibility, SEO, best practices) | `lighthouserc.json` via CI | CI |
| Media optimisation | `npm run media` (add `-- --video` for the hero video) | when assets change |

Automated accessibility checks catch roughly a third of real issues. Before launch, tab through the form and navigation with the keyboard and test with a screen reader.
