# N.A. Structures

Astro frontend + Strapi CMS for the N.A. Structures marketing site.

## Run locally

**Frontend** (http://127.0.0.1:4321):

```bash
cd web
npm install
npm run dev -- --host 127.0.0.1 --port 4321
```

**CMS** (http://localhost:1337):

```bash
cd cms
npm install
npm run develop
```

Admin: http://localhost:1337/admin  
Set `PUBLIC_STRAPI_URL=http://localhost:1337` in `web/.env`.

## What’s wired

- Hardcoded page content for the full IA (home, method, engineering, products, segments, about)
- Project case pages: Lake Michigan, Lake Erie, Telluride, Palm Springs
- Market pages: American East, Mountain West, Southwest & West
- Start a Project form → `POST /api/inquiry` (Astro gateway: validation, honeypot, Turnstile, rate limit, regional-lead email, Strapi with file fallback). Strapi no longer accepts public writes.

## Notes

- Site copy is hardcoded in `web/src/content/` for now; Strapi Page/Project types are scaffolded for a later CMS handoff.
- Form role/region values are kebab-case in the UI and mapped to underscore enums for Strapi.

## Start a Project gateway

1. In Strapi admin create an API token (Settings > API Tokens > Custom) with only `project-inquiry: create`, and put it in `web/.env` as `STRAPI_API_TOKEN`. Other variables are documented in `web/.env.example`.
2. `npm run build --prefix web` now runs content validation and the gateway tests first, then builds. Production runs `node web/dist/server/entry.mjs` (Node adapter); swap the adapter in `web/astro.config.mjs` for another host.
3. Set `PUBLIC_SITE_URL` to the real origin. Astro uses it for canonicals and for the same-origin check on form posts, so a wrong value makes real submissions fail with 403.

## Content in Strapi (Phase 4)

- Models: `Page` (hero + dynamic zone of text/cards/steps/links/faq/cta sections), `Person`, `Market`, `Site facts`, `Project Inquiry`. Pages are matched to routes by `path`.
- Seed from the checked-in content: stop Strapi, then `npm run seed --prefix cms` (never overwrites editor changes; `-- --force` does). Pages are published through the gate, facts are seeded unconfirmed, the four named leads are seeded with `publicOk = false`.
- Build the site from Strapi: set `CONTENT_SOURCE=strapi` and `STRAPI_URL` in `web/.env`. Production builds fail if Strapi is down or any page is invalid; `astro dev` falls back to the local files. `STRAPI_PREVIEW=1` plus `STRAPI_READ_TOKEN` builds from drafts (use only for a preview deployment).
- Publish gate: a Page cannot be published while it contains a `[CONFIRM]`, `[NEED]`, `[TO SOURCE]` or `[X business days]` marker, or while `reviewStatus` is `needs_review`. Check with `npm run test:gate --prefix cms` against a seeded database.
- Rebuild on publish: set `DEPLOY_HOOK_URL` in `cms/.env`; Strapi registers a webhook for publish/unpublish on startup.
- Images are still plain `/media/...` paths in a text field; moving them to the Strapi media library is a later step.
- Facts are edited in `Site facts`; a CMS-built site takes its values and "confirmed" flags (which gate what JSON-LD emits) from there. `validate:strict` still reads `web/src/content/facts.ts` only.

## Quality and operations (Phase 5)

- `npm run build --prefix web` runs: content validation, gateway/mapping/health tests, the Astro build, media pruning (drops unreferenced files from the output, e.g. originals replaced by WebP) and the page-weight budgets.
- `npm run a11y --prefix web` runs axe (WCAG 2.1 A/AA) on every page at desktop and mobile widths, using an installed Chrome or Edge.
- `npm run media --prefix web` (add `-- --video`, needs ffmpeg) regenerates WebP variants and the web-sized hero video; originals are never modified. Images in content keep their original paths and are swapped at render time via `src/lib/media-manifest.json`.
- Monitoring, backups, incident steps and rotation: see [docs/RUNBOOK.md](docs/RUNBOOK.md).

## French (Phase 6)

English is at `/`, French at `/fr/...` with the same slugs. French is **built only when approved** (`approved.fr` in `web/src/i18n/config.ts`, or `I18N_APPROVED=fr`). While unapproved there are no `/fr` routes, hreflang tags, language switcher or sitemap entries.

- Source: `web/src/content/fr/<page>.json` (a page in the same shape as English, plus `"path"`) and `fr/form.json` (translated form fields; names, types and option values must not change). Fact tokens such as `{{facts.facilitySqFt}}` are kept; French number typography is applied.
- Workflow: `npm run i18n -- scaffold` (create files from English, flagged `_needsTranslation`), `-- export` (CSV for translators: file, key, en, fr), `-- import` (read the filled CSV back), `-- status`.
- Gate: once `approved.fr` is true, `npm run validate` (part of every build) fails on any missing page, flagged file, unresolved marker, string left identical to English (4+ words), or section structure that differs from English.
- Interface strings (navigation, form messages, confirmation email) are in `web/src/i18n/ui.ts`. The French there is a draft and must be reviewed with the page copy.
- Known limit: the French home page uses the generic page layout, because the English home has its copy hard-coded in `src/pages/index.astro`. Matching the bespoke layout means moving that copy into content first.

## Redesign: how pages are built

- `web/src/design/templates/` holds the markup, `web/src/design/content/` the editable texts, media and links.
- `web/src/pages/[...slug].astro` renders every page from those two.
- With `CONTENT_SOURCE=strapi` (in `web/.env`) the content comes from Strapi: types **Site page** and **Shared block**.
- First run: `npm run seed:site --prefix cms` (CMS stopped), then `npm run develop --prefix cms` and `npm run dev --prefix web`.
- `npm run import:design --prefix web -- <design folder>` regenerates templates and content from a static design. It overwrites `src/design` and `public/assets`.
- Editors can change texts, images, videos and links. Adding or removing cards inside a section needs a code change.
- The inquiry form posts to `/api/inquiry` (`web/public/scripts/inquiry.js`). Inquiries are saved in Strapi when `STRAPI_API_TOKEN` is set in `web/.env` (custom token: project-inquiry create only), otherwise in `.data/inquiries-fallback.jsonl`. Email needs `LEAD_EMAIL_DEFAULT`, `POSTMARK_TOKEN` and `MAIL_FROM`. Attachments (PDF, JPG, PNG, DWG, DXF, ZIP; 5 files, 10 MB each, 25 MB total) are kept in `INQUIRY_UPLOAD_DIR`, outside the web root; the team gets signed 60-day download links when `FILE_LINK_SECRET` is set. Back up that folder; nothing deletes old files. Leave `TURNSTILE_SECRET` empty until the widget is added to the form.