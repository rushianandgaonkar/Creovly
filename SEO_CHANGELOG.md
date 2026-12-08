# Creovly (`creovly.com`) — SEO Changelog

**Date:** December 7, 2026  
**Scope:** P0/P1 technical SEO, structured data, search-handling, accessibility, redirect, and specification consistency fixes per `WEBSITE_PORTFOLIO_SEO_MASTER_PLAN.md` (Section 4 + Section 5 `B — Creovly`).  
**Deployment Status:** `VERIFIED_LIVE` — committed (`7e53830`), pushed to `origin/master`, deployed via `npm run deploy` to Cloudflare Workers (`creovly.com`, Version ID `b1dce62a-44a9-4893-b464-2614b445e925`), and smoke-tested live on December 7, 2026 (`2026-12-08T01:44Z`).

---

## Summary of Changes

### 1. Removed Obsolete `SearchAction` (`/tools?q={search_term_string}`) & Eliminated Duplicate/Blanket JSON-LD
- **Files:**
  - `app/layout.tsx`
  - `lib/structured-data.ts`
  - `app/page.tsx`
  - `app/[locale]/page.tsx`
  - `app/studio/page.tsx`
  - `app/checklist/page.tsx`
  - `app/contact/page.tsx`
  - `app/privacy/page.tsx`
  - `app/terms/page.tsx`
  - `app/[locale]/[...slug]/page.tsx`
- **What changed:**
  - Removed `potentialAction` (`SearchAction` targeting `https://creovly.com/tools?q={search_term_string}`) from `app/layout.tsx` and `websiteJsonLd()` in `lib/structured-data.ts` to resolve the Bing validation issue and match Google's retirement of Sitelinks Search Box.
  - Removed the blanket `WebApplication` (`https://creovly.com/#app`) schema from `app/layout.tsx` so it no longer leaks onto `/about`, `/privacy`, `/terms`, `/contact`, `/guides/*`, or individual tool pages. Kept `Organization` (`#organization`) and `WebSite` (`#website`) declared once in `RootLayout`.
  - Added `homeWebApplicationJsonLd(locale)` and `studioWebApplicationJsonLd(locale)` in `lib/structured-data.ts`.
  - Updated `app/page.tsx` and `app/[locale]/page.tsx` to render `homeWebApplicationJsonLd` instead of duplicating `RootLayout`'s `WebSite` and `Organization` schemas.
  - Added localized `BreadcrumbList` JSON-LD to `/studio`, `/checklist`, `/contact`, `/privacy`, `/terms`, and their localized counterparts in `app/[locale]/[...slug]/page.tsx` (plus `studioWebApplicationJsonLd` on `/studio` and `/{locale}/studio`).
- **Changed URLs:** None (all existing canonical URLs preserved).

### 2. Preserved Client-Side `?q=` Filtering & Fixed Heading Hierarchy on `/tools`
- **Files:**
  - `components/tools/ToolDiscovery.tsx`
- **What changed:**
  - Added a hydration-safe `useEffect` that initializes `query` and `category` from `window.location.search` (`?q=` / `?category=`) on mount, so `/tools?q=...` filters tools client-side while static HTML retains all 25 crawlable tool links and `canonical: https://creovly.com/tools` (no indexable search-result pages created).
  - Updated category headings and empty-state heading from `<h3>` to `<h2>` and `ToolCard` `headingAs` from `"h4"` to `"h3"` so `/tools` follows `h1 -> h2 -> h3` without skipping `<h2>`.

### 3. Localized Related-Tool Cards & Synced Thumbnail Specs Across Locales and `llms.txt`
- **Files:**
  - `components/tools/ToolPageShell.tsx`
  - `components/pages/ThumbnailToolsContent.tsx`
  - `config/guides-i18n.ts`
  - `messages/es/index.ts`
  - `messages/fr/index.ts`
  - `public/llms.txt`
- **What changed:**
  - Updated `ToolPageShell.tsx` related tool cards to pass localized tool descriptions (`getToolDescription`) and localized category labels instead of English fallbacks.
  - Updated `config/guides-i18n.ts` (`how-to-change-youtube-thumbnail` section 5 headings/keyTakeaways in `es`, `ja`, `fr`, `de`, `pt`, `ko`, `it`), `messages/es/index.ts`, `messages/fr/index.ts`, and `ThumbnailToolsContent.tsx` to accurately state YouTube's `50 MB` limit instead of legacy `2 MB` / desktop-only phrasing.
  - Updated `public/llms.txt` to remove stale `"YouTube's 2 MB limit"` / `"2 MB mobile caps"` / `"4 MB"` profile claims, document `3840 × 2160` (`1280 × 720` supported) and `50 MB` (`15 MB` profile picture) specs, and list all `25` active tools and `7` guides.

### 4. Permanent `301` Trailing-Slash Redirects for Tools, Guides & Locale Roots
- **Files:**
  - `public/_redirects`
- **What changed:**
  - Added exact `301` trailing-slash normalization rules for `/tools/thumbnail/`, all `25` English tool paths (`/tools/<slug>/`), all `7` guide paths (`/guides/<slug>/`), and all `7` locale roots (`/es/` .. `/it/`), converting Cloudflare Workers Assets' default `307` redirects on those paths to `301 Moved Permanently` while preserving all existing redirect rules.

### 5. Added SEO Regression Tests
- **Files:**
  - `tests/seo-regression.test.cjs` (new)
- **What changed:**
  - Added 5 automated regression tests verifying removal of `SearchAction`, removal of blanket `WebApplication` and duplicate `@id`s across built HTML, `BreadcrumbList` presence on non-home pages, single `<h1>` per sampled page, `ToolDiscovery` `h1 -> h2 -> h3` hierarchy and `?q=` support, `public/llms.txt` completeness/spec accuracy, and `public/_redirects` 301 rules.

---

## Verification Commands & Outcomes

Executed after the final edit:
- `npx tsc --noEmit` — PASS (exit 0)
- `npm run lint` — PASS (`0` errors, `0` warnings)
- `npm run build` (`next build && node scripts/generate-sitemaps.mjs`) — PASS (`341` static pages; `42` canonical URLs in `out/sitemap.xml`)
- `npm test` — PASS (`105/105` passing, `0` failures)
- `npm run validate:i18n` — PASS (`1706/1706` keys across `8` languages)
- `npm run audit:seo` — PASS (`336` HTML pages, `22` assets, `0` issues)
- Playwright headless Chromium QA (`1440×900`, `390×844`, `844×390`) — PASS (`0` console errors, `0` failed requests, `0` horizontal overflow, interactive tools & keyboard navigation verified)

---

## Rollback Instructions

All changes are local in the `Creovly` working tree (uncommitted). To revert specific files or the entire SEO batch before committing:

```powershell
# Revert a single file
git checkout -- app/layout.tsx

# Revert all modified tracked SEO files (preserving pre-existing wrangler.jsonc edits if desired)
git checkout -- app/ components/ config/guides-i18n.ts lib/structured-data.ts messages/es/index.ts messages/fr/index.ts public/_redirects public/llms.txt

# Remove the new regression test and reports if rolling back completely
Remove-Item tests/seo-regression.test.cjs, SEO_AUDIT_REPORT.md, SEO_CHANGELOG.md
```

If already committed later, revert the commit cleanly with `git revert <commit-sha>` rather than rewriting history.
