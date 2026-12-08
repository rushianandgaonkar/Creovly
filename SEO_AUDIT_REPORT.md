# Creovly (`creovly.com`) — SEO Audit Report

**Audit Date:** December 7, 2026  
**Repository:** `Creovly` (Next.js `15.5.27` static export `output: 'export'`, deployed via Cloudflare Workers Assets `wrangler.jsonc`)  
**Canonical Origin:** `https://creovly.com`  
**Master Reference:** [WEBSITE_PORTFOLIO_SEO_MASTER_PLAN.md](../WEBSITE_PORTFOLIO_SEO_MASTER_PLAN.md) (Section 4 Common Baseline + Section 5 `B — Creovly`)  
**Next Scheduled Review:** January 4, 2027 (28 days post-deploy once live verification is completed)

---

## 1. Executive Summary & Inventory

- **Framework & Build:** Next.js App Router (`output: 'export'`), TypeScript, Tailwind CSS v4, post-build verification via `scripts/generate-sitemaps.mjs`.
- **Route & Sitemap Inventory:**
  - `42` canonical English URLs in `out/sitemap.xml` (`/`, `/studio`, `/checklist`, `/tools`, `/tools/thumbnail`, `/guides`, `/about`, `/contact`, `/privacy`, `/terms`, `25` individual tools under `/tools/*`, `7` creator guides under `/guides/*`).
  - `294` localized route pages across `7` non-default locales (`es`, `ja`, `fr`, `de`, `pt`, `ko`, `it`) — `336` total public HTML routes (`341` static pages including `_not-found`, `robots.txt`, `sitemap.xml`, etc.), kept live with reciprocal `hreflang` alternates and intentionally omitted from `sitemap.xml` per `Creovly_Keyword_Priority_Plan.md`.
- **Audit Scope & Execution Rules:**
  - Audited existing implementation and live HTTP responses before editing.
  - Skipped items already proven correct (e.g., `www` -> apex `301`, `404` status on nonexistent URLs, `<details>`/`<summary>` semantic FAQs, `About`/`Privacy`/`Terms`/`Contact` disclosures, `50 MB` / `3840×2160` YouTube thumbnail specs in primary English components/configs).
  - Implemented confirmed P0/P1 code fixes, pushed to `origin/master` (`7e53830`), deployed to Cloudflare Workers (`b1dce62a-44a9-4893-b464-2614b445e925`), and smoke-tested live production URLs (`VERIFIED_LIVE`).
  - Kept P2 growth opportunities deferred to a separate phase.

---

## 2. Baseline & Post-Fix Audit Table

Status legend: `PASS`, `FAIL`, `NEEDS_DATA`, `N/A`, `FIXED_LOCAL`, `VERIFIED_LIVE`, `DEFERRED`.

### 2.1 Section 4.1 — Technical SEO & Cloudflare

| ID | Check | Evidence (URL / File / Line / Test) | Impact | Priority | Minimal Fix (Applied or Proposed) | Owner | Status |
|---|---|---|---|---|---|---|---|
| T-01 | Canonical host, HTTPS, `www` -> apex | Live `curl.exe` (`2026-12-08T01:18Z`): `https://creovly.com/` -> `200`; `https://www.creovly.com/` -> `301 https://creovly.com/`; `http://creovly.com/` -> `200 https://creovly.com/` (1 redirect). `tests/multilingual-pages.test.cjs` asserts no `www.creovly.com` in canonical/alternates/sitemap. | Prevents host split | P0 | Already working; no code change. | Coding agent | `VERIFIED_LIVE` |
| T-02 | Trailing-slash redirects on root, tools, guides, locales | Live `curl.exe`: `/tools/` -> `301 /tools`, `/press` -> `301 /about#media-kit`, `/sitemap-0.xml` -> `301 /sitemap.xml`. Previously `/tools/youtube-thumbnail-size/` and `/es/` returned `307`. After deploy, live `curl.exe` confirmed `301 Moved Permanently` on `/tools/youtube-thumbnail-size/`, `/guides/youtube-thumbnail-blueprint/`, and `/es/`. | Converts temporary 307 to permanent 301 | P1 | Added explicit `301` trailing-slash rules in `public/_redirects` for all `25` tools, `/tools/thumbnail/`, `7` guides, and `7` locale roots (`es`..`it`). For localized deep paths (`/es/tools/.../`), configure a Cloudflare Redirect Rule / URL Normalization in dashboard. | Coding agent / Owner | `VERIFIED_LIVE` |
| T-03 | Cloudflare config & preview exposure | `wrangler.jsonc` sets `"workers_dev": false`, `"preview_urls": false`, `"assets": { "directory": "./out" }`, custom domain `creovly.com`. (Note: `wrangler.jsonc` had pre-existing uncommitted local edits preserved untouched.) | Keeps preview URLs out of search | P0 | Preserved existing config; do not deploy without owner approval. | Owner | `PASS` |
| T-04 | 200 on valid pages & genuine 404 on nonexistent routes | Live `curl.exe`: `https://creovly.com/__seo_nonexistent_test_20261207__` returned `HTTP/1.1 404 Not Found`; `app/not-found.tsx` sets `robots: { index: false, follow: true }`. Local `npm run audit:seo`: `336` pages `200 OK`, `0` 404s. | Prevents soft 404s | P0 | Already working; skipped. | Coding agent | `VERIFIED_LIVE` |
| T-05 | Absolute canonicals & noindex hygiene | `lib/metadata.ts` (`createPageMetadata`) outputs self-referencing `https://creovly.com/...` canonicals on all pages (`robots: { index: true, follow: true }`). Verified across `336` pages by `audit:seo`. | Consolidates index signals | P0 | Already working; skipped. | Coding agent | `PASS` |
| T-06 | `robots.txt` accessibility & AI crawler policy | Local `app/robots.ts` & `out/robots.txt` allow `/` for `*`, `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`, `cohere-ai` and declare `Sitemap: https://creovly.com/sitemap.xml`. **Live discrepancy:** `curl.exe https://creovly.com/robots.txt` shows Cloudflare injects a `# BEGIN Cloudflare Managed content` block at the top disallowing `GPTBot`, `ClaudeBot`, `CCBot`, `Google-Extended`, `Applebot-Extended`, `cohere-ai`, etc., conflicting with `app/robots.ts`. | Conflicting bot directives on live `robots.txt` | P1 | Documented as manual Cloudflare dashboard action (owner to review Cloudflare Security/Bots/Managed `robots.txt` settings and align policy). | Owner | `FAIL` (external infra) |
| T-07 | Sitemap validity, indexability & `lastmod` | `app/sitemap.ts` + `config/page-dates.ts` + `scripts/generate-sitemaps.mjs`: `42` canonical English `200` URLs with real per-page `lastmod` dates and `hreflang` alternates; excludes redirects, preview/private pages, and query URLs. `tests/creator-tools.test.cjs` enforces `lastmod` coverage. | Clean crawl budget & valid XML | P0 | Already working; skipped. | Coding agent | `VERIFIED_LIVE` |
| T-08 | Crawlable `<a href>` links & no orphan tools | `PolaroidLineCarousel`, `HomeTasks`, `ToolDiscovery` (`ToolCard` -> `LocalizedLink`), and `Footer` render `<a href>` links to all `25` tools, `/studio`, `/checklist`, `/guides`, `/about`, `/contact`, `/privacy`, `/terms`. Verified `26` carousel links on `/` and `0` broken links across `336` pages (`audit:seo`). | Full crawlability | P0 | Already working; skipped. | Coding agent | `PASS` |
| T-09 | SSR/static metadata & rendered HTML | Static export (`out/*.html`) contains full `<title>`, `<meta name="description">`, `<link rel="canonical">`, `hreflang`, OG/Twitter tags, visible tool copy, and `<details>` FAQs without client-side fetches. | Search engine readability | P1 | Verified in `out/*.html`. | Coding agent | `PASS` |
| T-10 | Multilingual `hreflang`, `<html lang>`, & localized content | `scripts/validate-translations.mjs`: `100%` parity (`1706/1706` leaf keys across `8` languages), reciprocal `hreflang` + `x-default` across `27` routes (`216` targets), `scripts/generate-sitemaps.mjs` sets `<html lang="{loc}">` on static HTML. Fixed untranslated related-tool descriptions/categories in `ToolPageShell.tsx` (`FIXED_LOCAL`). | Complete i18n consistency | P1 | Updated `components/tools/ToolPageShell.tsx` lines 607–609 to use localized description & category label for related tools. | Coding agent | `FIXED_LOCAL` |
| T-11 | Structured data accuracy & no blanket duplication | **Confirmed defect before fix:** `app/layout.tsx` emitted `WebApplication` (`#app`), `Organization`, `WebSite` (with obsolete `SearchAction`) on all `336` pages, and `app/page.tsx` + `app/[locale]/page.tsx` duplicated `WebSite` + `Organization`. Verified post-deploy on live `/`, `/about`, `/studio`, `/tools`, and `/tools/youtube-thumbnail-size`: `dupIds=False`, `searchAction=False`, and `BreadcrumbList` present on subpages. | Eliminates duplicate `@id`s and misplaced `WebApplication` | P1 | Kept `Organization` + `WebSite` (without `SearchAction`) once in `app/layout.tsx`; moved `homeWebApplicationJsonLd` to `/` and `/{locale}` only; added `BreadcrumbList` (and `studioWebApplicationJsonLd` on `/studio`) to `/studio`, `/checklist`, `/contact`, `/privacy`, `/terms` and localized equivalents. | Coding agent | `VERIFIED_LIVE` |
| T-12 | OG/social previews, favicon & alt text | `public/og/*.png`, `og-image.png`, `favicon*`, `apple-touch-icon.png`, `site.webmanifest` all return `200 OK` (`audit:seo`). `AboutContent` portrait uses `alt="Portrait of Madhuri Lonikar"`, `DropZone` sample thumbs use `alt=""` decorative empty alt. | Clean social previews & accessibility | P1 | Already working; skipped. | Coding agent | `PASS` |
| T-13 | Security headers & privacy exposure | Live `curl.exe` & `public/_headers`: `HSTS`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`. No exposed secrets or user data. | Secure static delivery | P0 | Already working; no infra change. | Coding agent | `VERIFIED_LIVE` |

### 2.2 Section 4.2 — Search Intent & On-Page Quality

| ID | Check | Evidence (URL / File / Line / Test) | Impact | Priority | Minimal Fix (Applied or Proposed) | Owner | Status |
|---|---|---|---|---|---|---|---|
| Q-01 | Primary task mapping & keyword cannibalization | `config/site.ts`, `lib/guides.ts`, `tests/creator-tools.test.cjs` confirm tool order (`toolRegistry` top 8 by search demand) and guide vs. tool separation (`youtube-thumbnail-blueprint` vs `youtube-thumbnail-size`; `youtube-banner-size` guide vs tool). | Protects primary tool rankings | P1 | Already implemented in `12dac11`; skipped. | Coding agent | `PASS` |
| Q-02 | Unique titles, H1, descriptions & no keyword stuffing | `app/page.tsx` H1 `"Free YouTube Creator Tools — Create Smarter, Publish Better"`, `<title>` `"Free YouTube Creator Tools for Thumbnails & Titles | Creovly"`. Every tool/guide has unique `seoTitle`, H1, and description. | Clear intent & SERP snippets | P1 | Already working; skipped. | Coding agent | `PASS` |
| Q-03 | Tool visible above long SEO copy | All 25 tool pages, `/studio`, and `/checklist` render interactive workspace first, followed by demonstration, 3-step playbook, guidance, FAQs, and related tools. | Good UX & intent match | P1 | Already working; skipped. | Coding agent | `PASS` |
| Q-04 | Variant/thin page hygiene | No mass-generated doorway pages; all 25 tools and 7 guides provide distinct interactive tools or reference content. | Avoids thin/duplicate content | P1 | Already working; skipped. | Coding agent | `PASS` |
| Q-05 | Stale specs in `llms.txt`, guides & i18n copy | **Confirmed defect before fix:** `public/llms.txt` and `config/guides-i18n.ts` / `es` / `fr` / `ThumbnailToolsContent.tsx` still had stale `2 MB` / `"desktop supports up to 50 MB"` phrasing. Verified live `https://creovly.com/llms.txt` serves `50 MB` and `3840 × 2160` with no stale `YouTube's 2 MB limit` claim. | Aligns all docs and locales with current 50 MB / 3840×2160 specs | P1 | Updated `public/llms.txt` (all 25 tools, 7 guides, 50 MB / 3840×2160 / 15 MB specs), `config/guides-i18n.ts` (7 locales), `messages/es/index.ts`, `messages/fr/index.ts`, and `ThumbnailToolsContent.tsx`. | Coding agent | `VERIFIED_LIVE` |
| Q-06 | GSC high-impression query/page review | Historical Dec 3, 2026 GSC snapshot in `Creovly_Keyword_Priority_Plan.md` noted 4 clicks / 1,300 impressions / avg pos 48.1, but live current GSC query/country/device export is not accessible in this workspace. | Prevents blind title/copy churn | P1 | Export current GSC Performance (Pages + Queries + Countries + Devices) 14–28 days after deploy. | Owner | `NEEDS_DATA` |

### 2.3 Section 4.3 — Trust, Transparency & Safety

| ID | Check | Evidence (URL / File / Line / Test) | Impact | Priority | Minimal Fix (Applied or Proposed) | Owner | Status |
|---|---|---|---|---|---|---|---|
| TR-01 | About page & confirmed developer identity | `config/developer.ts` + `components/pages/AboutContent.tsx` + `app/about/page.tsx`: uses `Madhuri Lonikar`, owner-supplied `madhuri-lonikar-profile.webp`, exact GitHub/LinkedIn/X URLs, `AboutPage` + `Person` JSON-LD, independent status, free access explanation. | Establishes authentic creator trust | P1 | Already implemented (`9c3d412`); verified in `tests/multilingual-pages.test.cjs`. | Coding agent | `PASS` |
| TR-02 | Contact, Privacy & Terms accuracy | `ContactForm.tsx` (`mailto:support@creovly.com`, zero server storage), `PrivacyContent.tsx` + `messages/en/pages.ts` (discloses local processing, `i.ytimg.com` exception, all 5 `localStorage` keys, consent-gated `GTM-WFXB723W` / GA4, AdSense/EEA-UK disclosure, `Last Updated: December 3, 2026`), `TermsContent.tsx`. Note: `pages.ts` says "Cloudflare Pages" while `wrangler.jsonc` uses Cloudflare Workers Assets (minor terminology note, left untouched). | Accurate AdSense & privacy compliance | P0 | Already working; verified in `tests/consent.test.cjs` & `tests/gtm.test.cjs`. | Coding agent | `PASS` |
| TR-03 | Primary sources & limitations | Guides (`lib/guides.ts`) and tools (`ToolPageShell.tsx`, `CalculatorPage.tsx`) cite official YouTube Help URLs (`support.google.com/youtube/answer/...`), note simulation limits, and omit fake credentials/reviews/testimonials. | Evidence-backed guidance | P1 | Already working; skipped. | Coding agent | `PASS` |
| TR-04 | Error reporting & real review dates | Contact page & `support@creovly.com` present; `config/page-dates.ts` stores per-page real content-change dates (no auto-bumped dates). | Honest maintenance signals | P1 | Already working; skipped. | Coding agent | `PASS` |

### 2.4 Section 4.4 — Functionality, Accessibility & Performance

| ID | Check | Evidence (URL / File / Line / Test) | Impact | Priority | Minimal Fix (Applied or Proposed) | Owner | Status |
|---|---|---|---|---|---|---|---|
| F-01 | End-to-end tool workflows & edge cases | `npm test` (`105/105` passing) covers calculators, compression, resize, background removal, Shorts margins, title limits, chapters, link/description/hashtag/name/banner tools, Studio ZIP. Playwright verified 1-click sample compression + download, resizer download, title checker, and revenue calculator with 0 console errors. | Confirms core product works | P0 | Verified passing. | Coding agent | `PASS` |
| F-02 | Heading hierarchy on `/tools` directory | **Confirmed defect before fix:** `ToolsDirectoryContent.tsx` rendered `<h1>`, then `ToolDiscovery.tsx` rendered `<h3>` categories and `<h4>` cards, skipping `<h2>`. | Accessibility / screen reader navigation | P1 | Changed category & empty-state headings in `components/tools/ToolDiscovery.tsx` to `<h2>` and `ToolCard` `headingAs` to `"h3"`. Verified `[H1, H2, H3...]` in Playwright. | Coding agent | `FIXED_LOCAL` |
| F-03 | FAQ HTML presence & keyboard accessibility | `ToolPageShell.tsx` lines 549–571 use semantic `<details>` / `<summary>` with all answers rendered in static HTML. Playwright verified click open and `Enter` key close on `/tools/youtube-thumbnail-compressor`. | Indexable & accessible FAQs | P1 | Already working; verified. | Coding agent | `PASS` |
| F-04 | Mobile portrait/landscape, keyboard & reduced motion | Playwright tested `390×844` and `844×390` across `/`, `/tools`, `/about`, `/privacy`, `/tools/youtube-thumbnail-size`, `/tools/youtube-thumbnail-compressor`: `0` horizontal overflow (`scrollWidth === innerWidth`), mobile menu opens & closes on `Escape`. `app/globals.css` includes `prefers-reduced-motion` and `:focus-visible` outlines. | Mobile usability & WCAG basics | P1 | Verified passing. | Coding agent | `PASS` |
| F-05 | Field CWV baseline (75th pct LCP/INP/CLS) | No CrUX / PageSpeed field CWV data available in workspace (`output: 'export'` static HTML with pre-sized images). | Performance tracking | P1 | Capture PageSpeed Insights / CrUX baseline on `/` and top tools after deploy. | Owner | `NEEDS_DATA` |

### 2.5 Section 5 `B — Creovly` Site-Specific Card

| ID | Check | Evidence (URL / File / Line / Test) | Impact | Priority | Minimal Fix (Applied or Proposed) | Owner | Status |
|---|---|---|---|---|---|---|---|
| CR-01 | `/tools` discovery & category crawlability | `/tools` renders all `25` tools as crawlable `<a href="/tools/...">` links across `3` categories (`Thumbnails & Shorts`, `Titles`, `Money & Growth`) in static HTML. | Full discovery without JS dependency | P1 | Verified in `out/tools.html` & Playwright; heading hierarchy fixed (`F-02`). | Coding agent | `PASS` |
| CR-02 | Prior Bing validation issue for `/tools?q={search_term_string}` | **Confirmed defect before fix:** `app/layout.tsx` and `lib/structured-data.ts` emitted `SearchAction` with `urlTemplate: "https://creovly.com/tools?q={search_term_string}"`. Verified post-deploy live HTML on `/`, `/about`, `/studio`, `/tools`, `/tools/youtube-thumbnail-size` has `searchAction=False`. | Removes invalid template URL from schema so crawlers stop probing literal `{search_term_string}` | P1 | Removed obsolete `SearchAction` from `app/layout.tsx` and `lib/structured-data.ts`. | Coding agent | `VERIFIED_LIVE` |
| CR-03 | Filter/query URL canonical policy & working search | `out/tools.html` has `<link rel="canonical" href="https://creovly.com/tools" />`, so query variants consolidate to `/tools` and no indexable search-result pages are generated. `ToolDiscovery.tsx` previously ignored `?q=` on mount. | Preserves working `?q=` / `?category=` search without creating indexable query pages | P1 | Added client-side `useEffect` in `components/tools/ToolDiscovery.tsx` to read `?q=` and `?category=` on mount. Verified `/tools?q=thumbnail` pre-fills `"thumbnail"` and shows `"10 tools found"`. | Coding agent | `FIXED_LOCAL` |
| CR-04 | P2: Curated utility resources & directory outreach | Master Plan Section 5 `B — Creovly` P2 item; `Creovly_Trust_SEO_and_About_Implementation_Plan.md` Phase 3 (`/resources`, `/methodology`, `/changelog`). | Growth phase | P2 | Explicitly deferred per task scope. | Owner | `DEFERRED` |

---

## 3. Verification Results (Post-Final-Edit)

All automated checks and browser checks ran **after** the final code edits on December 7, 2026:

| Check | Command | Result |
|---|---|---|
| TypeScript check | `npx tsc --noEmit` | **PASS** (exit 0) |
| ESLint | `npm run lint` | **PASS** (`✔ No ESLint warnings or errors`) |
| Production static build + sitemap/artifact check | `npm run build` (`next build && node scripts/generate-sitemaps.mjs`) | **PASS** (`341` static pages generated; `42` canonical URLs verified in `out/sitemap.xml`; `out/robots.txt` & `out/_redirects` verified; HTML `lang` updated on localized exports) |
| Automated unit & regression tests | `npm test` (`node --test tests/*.test.cjs`) | **PASS** (`105/105` tests passing, `0` failed, `0` skipped — includes `5` new tests in `tests/seo-regression.test.cjs`) |
| Multilingual validation | `npm run validate:i18n` | **PASS** (`1706/1706` keys across `8` languages, `100%` parity, `27` routes / `216` targets checked) |
| Static HTML SEO & link audit | `npm run audit:seo` | **PASS** (`336` HTML pages audited, `22` assets checked, `0` issues / `0` 404s) |
| Headless Chromium QA (Playwright against `out/`) | `browser_qa.py` (`1440×900`, `390×844`, `844×390`) | **PASS** (`0` console errors, `0` failed requests, `0` horizontal overflow on all tested pages; `/tools?q=thumbnail` filtered to `10 tools found` with `H1 -> H2 -> H3`; FAQ `<details>` click & `Enter` toggle worked; sample Thumbnail Compressor & Thumbnail Resizer downloads worked; Title Checker & Revenue Calculator worked; mobile menu `Escape` worked) |

---

## 4. Remaining Manual Actions & Concerns

1. **Production Deployment Verified (`7e53830`):** Deployed to Cloudflare Workers (`creovly.com`, Version ID `b1dce62a-44a9-4893-b464-2614b445e925`). Live `curl.exe` checks confirmed `200 OK` on `/sitemap.xml` (`42` URLs), `404` on nonexistent paths, `301` on `www.` -> apex and `/tools/youtube-thumbnail-size/`, `/guides/youtube-thumbnail-blueprint/`, `/es/`, no `SearchAction`, no duplicate JSON-LD `@id`s, and updated `/llms.txt`.
2. **Cloudflare Managed `robots.txt` Conflict (Important):** Live `https://creovly.com/robots.txt` currently includes a `# BEGIN Cloudflare Managed content` block disallowing `GPTBot`, `ClaudeBot`, `CCBot`, `Google-Extended`, `Applebot-Extended`, `cohere-ai`, etc., before our `app/robots.ts` rules allowing them. Review Cloudflare Dashboard → **Security → Bots / AI Crawl Control / Managed `robots.txt`** and align Cloudflare settings with the desired AI crawler policy.
3. **Cloudflare Trailing-Slash `301` for Localized Deep Paths:** `public/_redirects` now covers all `25` English tools, `/tools/thumbnail/`, `7` guides, and `7` locale roots (`301`). Localized deep URLs (e.g., `/es/tools/youtube-thumbnail-size/`) still rely on Workers Assets' default `307` unless a Cloudflare Redirect Rule / URL Normalization rule strips trailing slashes with `301`.
4. **Bing Webmaster Tools & Google Search Console (Post-Deploy):**
   - Inspect `https://creovly.com/` and `https://creovly.com/tools` after deploy and confirm the prior Bing validation notice for `/tools?q={search_term_string}` resolves.
   - Export fresh GSC Performance data (Queries, Pages, Countries, Devices) and record deployment date + baseline in Searchlight.
5. **AdSense / CMP Readiness:** If/when Google AdSense is enabled, configure a Google-certified CMP for EEA/UK/Switzerland visitors before activating ad scripts.
6. **Pre-Existing Uncommitted Changes in Workspace:** `wrangler.jsonc` had pre-existing uncommitted edits (`observability`, `workers_dev: false`, `preview_urls: false`, `routes`), alongside untracked planning docs and `madhuri-lonikar-profile.webp`. All pre-existing files were preserved untouched.
