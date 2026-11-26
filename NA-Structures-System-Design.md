# N.A. Structures Website: System Design

**Status:** Proposal v2 · **Date:** 2026-11-19
**Inputs:** `NA_Structures_Website_Copy (1).docx` (copy, IA, SEO/GEO/AEO), `NA-Structures-Design-System.html` (tokens, components, rules), and the current repo (`web/` Astro, `cms/` Strapi).

This replaces the "hardcoded content now, CMS later" arrangement with a design that treats the **copy document as the content model** and the **design system as the component contract**.

---

## 1. Summary

The site is a low-traffic, high-value marketing site: about 25 pages, one conversion (the Start a Project form), and a strong need to be cited by search and AI engines. That points to a **static-first Astro site with a typed content layer, a headless CMS for editors, and one small server-side endpoint for the form**. It should not be an app.

The current repo is a sound start. The main weaknesses this design fixes:

| # | Gap in current repo | Consequence | Fix (section) |
|---|---|---|---|
| 1 | Content in 25 `.ts` files; Strapi `Page`/`Project` are unused stubs | Editors can't change copy; two sources of truth | Single content model (§4) |
| 2 | Form posts **from the browser straight to Strapi** | Public write endpoint, no spam control, no validation beyond Strapi's, CORS coupling, SLA/routing logic nowhere | Form gateway (§5) |
| 3 | No structured data, `llms.txt`, sitemap, robots, breadcrumbs, last-updated | The copy doc's whole GEO/AEO plan is unimplemented | SEO layer generated from content (§6) |
| 4 | `--nav-height` 96px vs. design system 130px; `--surface-raised` etc. duplicated by hand | Token drift | Tokens as single source (§7) |
| 5 | Conflicting facts across content (see §3) | Publishing wrong claims; AI engines punish inconsistency | One `facts` record, referenced everywhere (§4.3) |
| 6 | Strapi health/fetch failures are soft-failed to `null` | Silent stale or empty pages in production | Build-time fetch fails the build (§4.4) |
| 7 | EN only; copy doc requires FR in parallel | Retrofit later is expensive | i18n-ready routes and schema now (§8) |

---

## 2. Requirements

### 2.1 Functional
- Render the full IA: 3 layers (global, segment, market), 4 product pages, project gallery plus case studies, About, Start a Project. 25 routes today.
- Every page carries: meta, hero, answer block, sections, FAQ, internal links, JSON-LD.
- **Start a Project**: six-question qualification form, regional-lead routing, confirmation state, response SLA.
- Editors (marketing, ACM Canada and the client) can edit copy and add projects without a developer.
- English first, French second (after sign-off).
- Machine-readable surface: `/llms.txt`, sitemap, robots policy per crawler class.

### 2.2 Non-functional
| Area | Target | Why |
|---|---|---|
| Performance | LCP < 2.5 s on 4G, CLS < 0.1, JS < 50 KB on content pages | Heavy hero video/photography on dark ground; SEO |
| Availability | Pages survive CMS or form-backend outage | Static output on CDN |
| Accessibility | WCAG 2.1 AA | Design system already encodes contrast rules and 3px focus ring |
| SEO/GEO | All facts in server-rendered HTML, no client-only content | Copy doc requirement |
| Freshness | Content publish to live in < 5 min | Quarterly "last updated" refresh |
| Cost | < ~$50/mo at steady state | Low-traffic marketing site |
| Security | No public unauthenticated write to the CMS | See §5 |

### 2.3 Constraints
- Small team; copy owned by ACM Canada, facts owned by the client.
- Brand: slate/green, serif display, no shadows, no decorative icons (design system rules).
- Stack already chosen and working: Astro 5, Strapi 5, Node ≥ 22.
- Dev/ops simplicity matters more than theoretical scale.

### 2.4 Scale estimate
~25 pages (about 60 with FR), maybe 50–150 form submissions per month, a few thousand visits per month. Everything is static except the form, so load is a non-issue. The design optimizes **correctness, editability and discoverability**, not throughput.

---

## 3. Data problems to resolve before build

The copy doc and the code disagree with themselves. These must be settled with the client, then written once (§4.3):

| Fact | Values found | Where |
|---|---|---|
| Founded | **2016** and **2017** | Docx: foundations say 2017, Home/About answer blocks say 2016. `about.ts` has both |
| Headcount | **around 86** and **around 90** | Docx About hero vs. answer block. Foundations say "around 90" |
| Facility | **30,000**, **31,000** and "65 000 exterior" sq ft | Docx: Home, Method, About, Foundations. `about.ts` |
| AISC | Project-specific or company-wide? | Open item. Currently omitted |
| Response SLA | `[X business days]` | Form page, confirmation, AEO |
| Lead details | Titles, photos and contacts not cleared | About, markets |

Also note the docx's own rule: **"the same facts must read identically across site, LinkedIn and directories."** The inconsistencies above are the kind of thing that dilutes AI citation, so they are a launch blocker, not a copy nit.

---

## 4. Content architecture

### 4.1 Decision: Strapi as the editorial source, Astro builds static

```
 Editors ──▶ Strapi (Postgres) ──webhook──▶ CI build ──▶ Astro SSG ──▶ CDN
                                                  ▲
                                   typed content layer + zod validation
```

- Astro **Content Layer** (a custom loader) pulls from Strapi **at build time** and validates every entry with Zod.
- A Strapi publish or unpublish triggers a webhook that starts a rebuild and deploy.
- The site is fully static, so Strapi can be down without affecting visitors.

**Alternative considered: Git-based content (Astro Content Collections with Markdown/YAML, Decap or Keystatic for editing).**
Cheaper to run (no CMS server or database), content versioned in git, and PR review of copy is natural. It is a *serious* option for a ~25-page site. I recommend Strapi anyway because the client already has it scaffolded and has stated a CMS handoff, and because project inquiries need a datastore regardless. **If the team would rather not run Strapi in production, switch to Keystatic and keep only the form store; the content model in §4.2 is unchanged.** (Revisit trigger in §10.)

### 4.2 Content model: the doc's structure, made explicit

The copy doc already defines a uniform page shape. Model it directly, instead of free-form `Page`:

```
Page (collection, i18n, draft/publish)
├─ slug, path, layer: global|segment|market|product|project
├─ seo: { title, description, ogImage, noindex }
├─ nav: { label, parent?, order, showInNav }
├─ readerPersona, funnelStage            ← from spec block; drives analytics + internal linking
├─ lastReviewed: date                    ← drives visible "Last updated" + sitemap lastmod
├─ hero: component Hero
├─ answerBlock: text (40–60 words, validated)
├─ sections: dynamic zone [
│     TextSection | CardsSection | StepsSection | LinksSection |
│     StatSection | LeadsSection | CtaSection ]
├─ faq: repeatable { q, a }              ← single source for FAQPage JSON-LD + on-page FAQ
├─ media: repeatable { slot, asset, alt, caption }
├─ relatedPages: relation[]              ← "Internal links out" from the doc
└─ schemaTypes: enum[]                   ← Service|HowTo|Product|ItemList|ContactPage…

Project (collection)   : slug, title, region→Market, specs{sqft, steelLb, schedule}, quote?, gallery[], featured
Market  (collection)   : slug, region enum, lead→Person
Person  (collection)   : name, title, region, photo, email?, phone?, publicOk:boolean   ← "cleared for display" gate
Facts   (single type)  : founded, headcount, facilitySqFt, isoStandard, aisc: {claimed, scope}, address, sameAs[]
Inquiry (collection, private) : see §5
```

Why this is better than today:

- **The existing `PageSection` union in `types.ts` maps almost 1:1 to the dynamic-zone components**, so the Astro components don't change, only their data source does.
- `faq` is one field feeding both the visible FAQ *and* JSON-LD, so they can never disagree. (Search engines penalise mismatch.)
- `Person.publicOk` and the `[CONFIRM]`/`[NEED]`/`[TO SOURCE]` markers become **data**: see §4.5.

### 4.3 One `Facts` record

All claims that appear in more than one place (founded, headcount, sq ft, ISO, address, leads) live in a single Strapi single-type. Copy references them with tokens, e.g. `{{facts.facilitySqFt}}`, resolved at build time. Changing "30,000" to "31,000" is one edit, and the Organization JSON-LD, `llms.txt`, About, Home and every answer block update together.

### 4.4 Build-time guarantees (replace "soft-fail")

`strapi.ts` currently returns `null` or `[]` on any error. That is right for local dev and wrong for production, because it would ship a site with missing pages.

- **Production build:** any fetch error, schema violation or unresolved `{{token}}` **fails the build**. Previous deployment stays live.
- **Dev:** fall back to checked-in snapshot JSON (`content-snapshot/`), so the site renders with Strapi off. The existing `.ts` content files get converted into this snapshot once, via the existing `scripts/gen-content*.py` approach, and become the **seed data** for Strapi.
- Content validation rules (run in CI): answer block 40–60 words; every external stat has a source; no unresolved `[CONFIRM]`/`[NEED]`/`[TO SOURCE]` marker in a **published** entry (§4.5); every `relatedPages` target exists; every image has alt text.

### 4.5 Editorial workflow

The copy doc's markers become a **blocking review state**:

| Marker | Modeled as | Effect |
|---|---|---|
| `[CONFIRM]` | `claimStatus: unconfirmed` on the field/section | Can't publish; shows in an "Open items" admin view |
| `[NEED]` | `pending: true` + owner | Same |
| `[TO SOURCE]` | Testimonial `status: unsourced` | Never rendered |

This turns the doc's "Open items" appendix into a live dashboard, and prevents the worst failure mode: an unconfirmed AISC claim or an invented quote going live.

---

## 5. Start a Project: form gateway

### 5.1 Problem
Today the browser calls `POST {STRAPI}/api/project-inquiries`. That means Strapi's `create` permission is open to the public internet, there's no bot protection, rate limiting or email notification, and the role/region mapping (kebab to underscore) lives in the client.

### 5.2 Design

```
Browser ──POST /api/inquiry──▶ Astro endpoint (server route / edge function)
                                  │ 1. validate (Zod, same schema as client)
                                  │ 2. honeypot + Turnstile token verify
                                  │ 3. rate limit (IP + email)
                                  │ 4. persist ─▶ Strapi (server token, create-only)
                                  │ 5. route ───▶ regional lead email (from Market→Person)
                                  │ 6. ack email to submitter (SLA text from Facts)
                                  ▼
                              200 {ok:true} / 422 {fieldErrors}
```

- Only this endpoint holds the Strapi API token; Strapi's public role gets **no** write access.
- **Routing** is data: `Market.region → Person`. The doc promises "from the person who covers your region", so the system has to do it. "Other" goes to a default inbox.
- **Idempotency:** a client-generated `submissionId` prevents double-submit duplicates.
- **Failure handling:** if Strapi is down, write to a durable fallback (queue or KV) and still email the lead, so a lead is never lost; return success to the user. Retry persistence with backoff.
- **UX:** works without JS (plain form POST + redirect to `#confirmation`), enhanced with fetch. Errors are text beginning "Error:", not colour alone (design-system rule).
- **Privacy:** store only the six answers plus contact. Don't log request bodies. Retention policy (e.g. 24 months) set explicitly. Add a privacy notice because submitters include EU/Québec individuals (Law 25 and GDPR apply to personal info); confirm with counsel.

### 5.3 Inquiry schema changes
Add `status` (new/reviewed/replied/won/lost), `assignedTo` (Person), `receivedAt`, `source` (utm), `consent`. Today's `scale` and `timeline` free-text fields stay. The doc deliberately leaves them open.

---

## 6. SEO / GEO / AEO as generated output

The copy doc specifies a lot; the repo implements none of it. Generate it from the content model instead of hand-writing per page:

| Deliverable | Source | Notes |
|---|---|---|
| `<title>`, meta description, canonical, OG | `page.seo` | Fallback to hero |
| JSON-LD `Organization/LocalBusiness` | `Facts` | Every page; `sameAs` from Facts |
| `BreadcrumbList` | route tree + `nav.parent` | Every page |
| `FAQPage` | `page.faq` | Only pages with FAQ (all of them) |
| `Service` / `HowTo` / `Product` / `ItemList` / `ContactPage` | `page.schemaTypes` + sections | HowTo derives from the `steps` section |
| `Person`, `ImageObject`, `VideoObject` | `Person`, `media` | |
| `sitemap.xml` | all routes, `lastReviewed` as lastmod | `@astrojs/sitemap` |
| `/llms.txt` | `Facts` + page index with `answerBlock` | Generated at build |
| `robots.txt` | config | Allow search/discovery crawlers (OAI-SearchBot, PerplexityBot, Claude-SearchBot); **training crawlers (GPTBot, ClaudeBot, Google-Extended) are a client decision**, so make it a single config flag |
| Visible "Last updated" | `lastReviewed` | Shown on key pages, refreshed quarterly |

CI check: validate the emitted JSON-LD against schema.org types and fail on mismatches between visible FAQ and JSON-LD (impossible by construction, but cheap to assert).

---

## 7. Front end and design system

### 7.1 Tokens as the single source
`NA-Structures-Design-System.html` is currently a standalone brand book with its own copy of the tokens, and `web/src/styles/tokens.css` is a second copy that has already drifted (`--nav-height: 96px` vs `130px`; the design system also defines `[data-theme="light"]`). Fix:

1. Make `tokens.css` canonical (or generate it from a `tokens.json`).
2. Build the brand book from the same file, rendering the swatches and specs from it, so docs and site cannot diverge.
3. Decide `--nav-height` deliberately. The 130px is "measured on the live site", the rebuild can reduce it (mobile especially), but record it as a decision, not drift.

### 7.2 Component contract
Components mirror the design system names, one Astro component per spec: `Button`, `Nav`, `Hero`, `ServiceCard`, `Field`, `Section(band)`. Add the ones the copy needs but the system lacks:

| Missing component | Needed by | Rule to apply |
|---|---|---|
| `Stat` (e.g. 130,000 lb / 10 months early) | Proof sections | Numeral style, no shadow |
| `Steps` with "You receive:" | Our Method | Numbered circles (already the system's marker) |
| `FAQ` (accordion with real `<details>`) | Every page | 3px focus ring, no JS needed |
| `Breadcrumb` | Every page | `ink-muted`, visible text |
| `LeadCard` | About, markets | Person photo, `publicOk` gate |
| `FormError` / `FormSuccess` | Start a Project | Text-first, "Error:" prefix |

### 7.3 Rules to enforce in code, not just the brand book
- Text on green is slate (lint: forbid `color:#fff` on `.nas-btn--primary`).
- Never two light bands in a row, so `Section` bands are **computed** from order, not hand-set per section.
- No shadows; no decorative icons.
- Logo is dark-ground only: `Nav` and `Footer` always sit on slate or the 63% overlay.
- Contrast and focus checked in CI (axe + Playwright on key pages, both themes).

### 7.4 Rendering
- Astro SSG; zero client JS by default. Islands only for the form enhancement, nav menu and reveal motion.
- Media: Astro `<Image>` with AVIF/WebP, explicit dimensions (CLS), `loading="lazy"` below the fold. Hero video: poster image first, `preload="none"`, muted autoplay only where `prefers-reduced-motion` is not set. Large source media (the repo carries ~490 MB zips) **stays out of git**, in object storage behind the CDN.
- Motion scripts (`home-motion.ts`, `page-motion.ts`) must respect `prefers-reduced-motion`.

---

## 8. Internationalisation (EN then FR)

Decide now, even if FR ships later:
- Astro i18n routing with EN as the default at `/`, FR at `/fr/…`. Localized slugs (`/fr/notre-methode`) or shared English slugs is a client decision; shared slugs are simpler, localized ones are better for FR SEO.
- Strapi i18n plugin on `Page`, `Project`, `Market`, `Person`; `Facts` has localized text only for descriptions.
- `hreflang` alternates and per-locale sitemap generated automatically.
- Design-system rule "keep imperial units next to metric ones" is a content validation, not a hope.
- FR pages gated on **EN sign-off** (the doc's rule): the locale exists in the schema but the route isn't emitted until a `localeApproved` flag is true.

---

## 9. Infrastructure and operations

```
                    ┌───────────── CDN (static HTML/CSS/assets, media) ─────────────┐
 Visitor ──────────▶│  Astro build output                                            │
                    └───────────────┬───────────────────────────────────────────────┘
                                    │ POST /api/inquiry
                              ┌─────▼──────┐   server token   ┌──────────────┐
                              │ Edge/server│─────────────────▶│ Strapi 5     │◀── Editors (admin, SSO)
                              │ function   │                  │ + Postgres   │
                              └─────┬──────┘                  └──────┬───────┘
                                    │ email (lead + ack)             │ webhook on publish
                              ┌─────▼──────┐                  ┌──────▼───────┐
                              │ Email (SES/│                  │ CI (build +  │──▶ deploy
                              │ Postmark)  │                  │ validate)    │
                              └────────────┘                  └──────────────┘
```

| Concern | Choice | Trade-off |
|---|---|---|
| Hosting (site) | Static host + CDN (Cloudflare Pages / Netlify / Vercel) | Free-to-cheap; function needed only for the form |
| Hosting (Strapi) | One small container + managed Postgres (Fly/Render/Railway). **SQLite is dev-only**, so migrate `cms/database` config | ~$15–30/mo; or skip Strapi per §4.1 alternative |
| Media | Object storage + CDN via Strapi upload provider | Keeps `cms/public/uploads` out of git/containers |
| Secrets | Env vars in the host; `.env` already git-ignored | Rotate the Strapi token on staff change |
| Environments | `main` → production, PR previews built from a staging Strapi | Editors see draft content on a preview build |
| CI | Typecheck, content validation (§4.4), build, axe/Lighthouse budget, link check | Fails fast on bad copy |

### Monitoring and alerting
- **Uptime:** synthetic check on `/` and `/start-a-project`; separate check that submits a test inquiry to a sandbox route nightly. **A silent broken form is the single costliest failure.**
- **Form funnel:** views, starts, submits, errors, bot rejections (privacy-friendly analytics, e.g. Plausible).
- **Alerts:** form endpoint 5xx > 0 over 5 min; build failure; Strapi webhook not received within 10 min of a publish; sitemap/JSON-LD validation failures.
- **Search:** Search Console + Bing; track AI-referrer traffic (chatgpt.com, perplexity.ai) and sampled citation checks for the primary queries in the doc (quarterly).

### Backup and recovery
- Postgres daily snapshot, 30-day retention; inquiries exported weekly (they are the business's leads).
- Because the site is static and content is snapshotted at each build, **recovery of the public site is "redeploy last build"**, with RTO in minutes. Strapi loss is recoverable from DB backup plus the `content-snapshot`.

---

## 10. Trade-offs and decisions

| Decision | Chosen | Alternative | Why / cost |
|---|---|---|---|
| Rendering | Static (SSG) + one server endpoint | Full SSR | Best speed/SEO/availability; cost is a rebuild on every content change (~1–3 min). Fine for ~25 pages |
| Content store | Strapi → build-time | Git/Keystatic | Strapi already scaffolded and client expects a CMS; cost is running a server + DB for editor convenience |
| Content shape | Dynamic zone matching the doc | Free rich text per page | Constrained blocks keep design-system fidelity and make JSON-LD derivable; cost is less editor freedom |
| Form | Server gateway | Direct to Strapi (current) | Adds a function + email provider; removes public CMS write, enables routing/anti-spam/SLA |
| Facts | Single record + tokens | Inline strings | Eliminates the 2016/2017 class of bug; cost is a token resolver in build |
| i18n | Routing/schema now, FR content later | Retrofit | Small upfront cost; avoids URL changes (and lost SEO) later |
| Tokens | One source, brand book generated | Two hand-kept copies | Small tooling effort; ends drift |
| Analytics | Cookie-less | GA4 | Less consent friction (Law 25/GDPR); less attribution depth |

---

## 11. Implementation plan

| Phase | Scope | Exit criteria |
|---|---|---|
| **0 · Decisions** (1 wk, client) | Resolve §3 facts, AISC, SLA, leads, FR slug policy, training-crawler policy, Strapi vs. Keystatic | Signed-off `Facts` values |
| **1 · Foundation** | Tokens canonical; `Facts`; Zod schemas; content loader with snapshot fallback; CI validation | Existing 25 routes render from validated data, build fails on bad content |
| **2 · SEO layer** | JSON-LD generators, breadcrumbs, sitemap, `llms.txt`, robots, last-updated | Rich Results Test passes; doc §"SEO/GEO/AEO" checklist met |
| **3 · Form gateway** | Endpoint, Turnstile, rate limit, routing, emails, fallback queue, Inquiry v2 | Test submission reaches the right lead; Strapi public write disabled |
| **4 · CMS handoff** | Strapi models per §4.2, seed from snapshot, webhook → deploy, preview env, publish gating | Editor changes a headline and ships it with no developer |
| **5 · Hardening** | a11y/Lighthouse budgets, monitoring, backups, media pipeline | Budgets green in CI; alerts verified |
| **6 · French** | i18n content + approval gating | `/fr` live after sign-off |

Phases 1–3 deliver the highest value (correctness, discoverability, lead capture) and can ship before the CMS handoff.

---

## 12. Risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Unconfirmed claim goes live (AISC, headcount, quotes) | Medium | High (credibility with owner's reps) | Blocking claim status (§4.5) |
| Inconsistent facts across site and profiles | **Already present** | Medium (GEO dilution) | `Facts` record; audit LinkedIn/directories against it |
| Lead lost (form/Strapi/email fails) | Low | **High** | Fallback queue, dual write (DB + email), nightly synthetic submit |
| Strapi upgrade or hosting burden | Medium | Low–Med | Revisit trigger below |
| Heavy media hurts LCP | Medium | Medium | Image pipeline, video poster/lazy, budgets in CI |
| Photos / testimonials not cleared | High | Medium | `publicOk`, `unsourced` gating; placeholder-safe layouts |

---

## 13. What I'd revisit as the system grows

- **Strapi vs. git-based content:** if editors are only one or two people and edits are infrequent, drop Strapi and run Keystatic; keep only the inquiry store (or a small Postgres/Airtable-style table) for the form.
- **A CRM:** once inquiries exceed ~20/month or sales needs pipeline stages, push inquiries to HubSpot or Pipedrive instead of managing `status`/`assignedTo` in Strapi.
- **Search:** site search is unnecessary at 25 pages; add Pagefind (static) if the project library passes ~50 case studies.
- **Hybrid rendering:** if market pages become personalised (geo-detect the regional lead), move those routes to on-demand SSR/edge, leaving the rest static.
- **Comparison page** (Bensonwood differentiation, an open item): if the client goes explicit, add a `Comparison` section type rather than a one-off page.
- **More locales or markets:** the Markets and Person models already generalise, so adding a region is data, not code.

---

## Appendix A · Page inventory (from the copy doc, reconciled with `site.ts`)

| Layer | Path | In copy doc | In repo | Note |
|---|---|:-:|:-:|---|
| Global | `/`, `/our-method`, `/engineering`, `/manufactured-products`, `/projects`, `/about`, `/start-a-project` | ✔ | ✔ | |
| Product | `/floors`, `/roof`, `/walls`, `/steel-lumber` | ✔ | ✔ | Consider `/manufactured-products/<x>` for hierarchy and breadcrumbs. Needs 301s if renamed |
| Segment | `/for-whom`, `/for-architects`, `/for-builders`, `/for-owners-representatives` | ✔ | ✔ | Open item: "Returning Partners" page? |
| Market | `/markets`, `/markets/american-east` | ✔ | ✔ + `mountain-west`, `southwest-west` | Repo is ahead of the doc: get copy sign-off |
| Project | `/projects/lake-michigan` | ✔ (template) | ✔ + `lake-erie`, `telluride`, `palm-springs` | Same: confirm copy and photo rights |

## Appendix B · Quick-win checklist (can start today, no decisions needed)

1. Add `sitemap`, `robots.txt`, canonical and `lang` to `BaseLayout`.
2. Generate Organization + BreadcrumbList + FAQPage JSON-LD from existing content files.
3. Fix `--nav-height` (decide 130 vs 96) and add the `[data-theme="light"]` token block.
4. Add honeypot + server-side validation in front of the inquiry POST; close Strapi's public `create`.
5. Add a content lint script: answer-block word count, unresolved markers, duplicate facts (the 2016/2017 check alone justifies it).
