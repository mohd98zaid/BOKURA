# BOKURA SEO, GEO, AEO & Local SEO Audit

**Audit Date:** 2026-12-11
**Repository:** `BOKURA` (`artifacts/bokura-landing`, `artifacts/api-server`)
**Target Market:** Deira, Dubai & UAE (English `en-AE` & Arabic `ar-AE`)
**Status:** Baseline audit completed and all repository-level P0–P3 issues remediated and verified locally (see `docs/seo/SEO_TEST_REPORT.md`). External owner-dependent items remain tracked in `docs/seo/OWNER_ACTION_REQUIRED.md`.

---

## Executive Summary

The existing BOKURA website (`artifacts/bokura-landing`) has a visually strong dark-mode/liquid-glass UI and bilingual copy, but suffers from severe foundational technical SEO, rendering, international SEO, structured data integrity, performance, and lead-capture defects:

1. **Client-Side-Only Empty Shell (`P0`)**: `index.html` ships an empty `<div id="root"></div>`, leaving non-JS crawlers and fast initial fetches without page content, headings, links, or localized HTML.
2. **Broken Bilingual Architecture (`P0`)**: All `hreflang` tags point to a single URL (`https://bokura.org/`), and `LanguageContext.tsx` relies on `localStorage`, making Arabic content non-crawlable and non-indexable.
3. **Broken Lead Form & Placeholder Contact Data (`P0`)**: `InquireModal.tsx` opens WhatsApp to a placeholder number (`971555660189`) and immediately shows a success screen without any backend validation, delivery, or error handling.
4. **Soft-404 Catch-All Rewrites (`P0`)**: `vercel.json` and `artifact.toml` rewrite every path `/(.*)` to `/index.html` with HTTP 200, turning unknown URLs into soft 404s.
5. **Unverified & Contradictory Schema / Copy Claims (`P0`)**: `index.html` embeds a fabricated `AggregateRating` (5.0 / 47 reviews), contradictory `foundingDate` (`2020` vs `2017`), placeholder phone/address/social URLs, fragment-based `BreadcrumbList`, duplicate EN+AR `FAQPage` blocks, and unverified claims ("Audit Office", "zero penalties", "FTA registered accountant", "chartered accountant").
6. **Oversized Assets & Heavy Initial Bundle (`P1`)**: `bokura-logo-large.png` is 8.02 MB (`2194x1920`), `bokura-logo.png` is 470 KB (`1024x1024`, preloaded at high priority and rendered at 64px in the navbar), `favicon.png` is 348 KB, `favicon.svg` is an unrelated `#FF3C00` orange square, and `three` + `framer-motion` render aggressively without `prefers-reduced-motion` or visibility pausing.

---

## Baseline Measurements Recorded

| Metric / Check | Baseline Observation | Source |
|---|---|---|
| Initial HTML content | Empty `<div id="root"></div>` (0 words of body copy in raw HTML) | `artifacts/bokura-landing/index.html` |
| Indexable routes | 1 (`/`) | `artifacts/bokura-landing/src/App.tsx` |
| Arabic indexable routes | 0 (client-side `localStorage` toggle only) | `artifacts/bokura-landing/src/context/LanguageContext.tsx` |
| `bokura-logo-large.png` | 8,020,833 bytes (2194 × 1920 RGBA) | `artifacts/bokura-landing/public/bokura-logo-large.png` |
| `bokura-logo.png` | 470,357 bytes (1024 × 1024 RGB) | `artifacts/bokura-landing/public/bokura-logo.png` |
| `favicon.png` | 348,169 bytes (1024 × 1024 RGB) | `artifacts/bokura-landing/public/favicon.png` |
| `opengraph.jpg` | 65,879 bytes (1280 × 720 RGB — valid branded hero image) | `artifacts/bokura-landing/public/opengraph.jpg` |
| Baseline TypeScript check | Failed (`LanguageContext.tsx(35,55)` literal mismatch + broken symlinked deps before `pnpm install`) | `tsc -p artifacts/bokura-landing/tsconfig.json --noEmit` |
| Live URL audit | Not run (no live production URL confirmed; staging `.replit.app` / `.vercel.app` origins deprecated) | `docs/seo/OWNER_ACTION_REQUIRED.md` |

---

## Detailed Issue Register

### P0 — Critical Issues

| Issue ID | Category | Severity | Affected File / URL | Current Behavior | Business Impact | Proposed Fix | Implementation Status | Verification Evidence |
|---|---|---|---|---|---|---|---|---|
| **P0-01** | JS Rendering / Crawlability | P0 | `artifacts/bokura-landing/index.html`, `src/main.tsx` | Pure CSR app renders into empty `<div id="root"></div>`. | Crawlers/AI fetchers that do not execute JS see zero content, headings, FAQs, or links. | Implement Vite SSG (`entry-server.tsx` + `prerender.mjs`) outputting full static HTML per route with React hydration. | Implemented | `seo:validate` PASS (62 indexable routes + `browser-check.mjs` PASS) |
| **P0-02** | International SEO / Hreflang | P0 | `index.html`, `src/context/LanguageContext.tsx` | `en-ae`, `ar-ae`, `en`, `ar`, `x-default` all point to `https://bokura.org/`; language stored in `localStorage`. | Arabic pages cannot be indexed independently; `hreflang` is invalid; `localStorage` breaks SSR. | Create dedicated `/ar/...` routes, derive locale strictly from URL, emit reciprocal `en-AE`/`ar-AE`/`x-default` hreflang links, use `<a href>` language switcher. | Implemented | `seo:validate` + `seo:test` PASS (31 EN + 31 AR reciprocal pairs) |
| **P0-03** | Lead Generation / Integrity | P0 | `src/components/InquireModal.tsx`, `artifacts/api-server/` | Form submits to `wa.me/971555660189` (placeholder) with no backend API call and shows fake success immediately. | Lost/undelivered leads; placeholder phone exposed; violates truth-in-UI and anti-spam requirements. | Build validated, rate-limited `POST /api/inquiries` endpoint in `artifacts/api-server`; fail closed with `503` if delivery destination is unconfigured; show real states in UI. | Implemented (delivery destination requires prod env) | `seo:test` PASS (400/503/201/409 verified) |
| **P0-04** | HTTP Status / Soft 404 | P0 | `vercel.json`, `.replit-artifact/artifact.toml`, `src/pages/not-found.tsx` | Catch-all rewrite maps `/(.*)` to `/index.html` returning 200 for missing URLs; `not-found.tsx` is an unstyled template. | Search engines treat nonexistent URLs as soft 404s or duplicate homepage copies. | Generate static route directories + `404.html`, remove catch-all rewrite to `/index.html` in `vercel.json`, configure Express static server with real 404s. | Implemented | `seo:test` HTTP 200/404 PASS |
| **P0-05** | E-E-A-T / Structured Data Integrity | P0 | `index.html` (lines 115–641), `src/i18n/translations.ts` | Fabricated `AggregateRating` (5.0 / 47 reviews), conflicting `foundingDate` (`2020` vs `2017`), placeholder phone `+971555660189`, `postalCode: "00000"`, unverified `sameAs` URLs, `#` fragment `BreadcrumbList`, duplicate EN+AR `FAQPage`, claims of "Audit Office", "zero penalties", "FTA registered accountant", "chartered accountant". | High risk of Google structured-data manual actions and YMYL trust penalties; inaccurate AI citations. | Replace with centralized schema generator using `SITE_URL/#business`, verified facts only, single-language per-route JSON-LD, and compliant financial copy. | Implemented | `seo:schema` PASS (64 JSON-LD graphs) |
| **P0-06** | Domain & Build Config | P0 | `index.html`, `vite.config.ts`, `robots.txt`, `sitemap.xml` | Hardcoded `https://bokura.org/` and references to `.replit.app` / `.vercel.app` staging; `vite.config.ts` throws if `PORT`/`BASE_PATH` missing. | Staging URLs can leak into index; builds fail outside Replit; canonical origin cannot be validated cleanly. | Centralize `SITE_URL` config (`src/config/site.ts`), fail production SSG when `SITE_URL` is missing/invalid unless explicit preview mode, make `vite.config.ts` safe with defaults, prevent staging indexing via `noindex`. | Implemented (final `SITE_URL` pending owner) | Missing-`SITE_URL` fail + preview `noindex` verified |

### P1 — High Priority Issues

| Issue ID | Category | Severity | Affected File / URL | Current Behavior | Business Impact | Proposed Fix | Implementation Status | Verification Evidence |
|---|---|---|---|---|---|---|---|---|
| **P1-01** | Image Optimization / CWV | P1 | `public/bokura-logo-large.png`, `public/bokura-logo.png`, `public/favicon.png`, `public/favicon.svg`, `Navbar.tsx`, `Footer.tsx` | 8.02 MB unused logo, 470 KB navbar logo preloaded high-priority, 348 KB favicon, unrelated `#FF3C00` orange `favicon.svg`. | Slow LCP, wasted bandwidth on mobile, wrong SVG icon, oversized OG image reference. | Generate optimized WebP/PNG logo variants (`logo-navbar.webp` <15 KB, `logo-footer.webp`, `logo-schema.png`, `favicon-32.png`, `apple-touch-icon.png`), remove unused 8 MB file or exclude from `public/`, use `opengraph.jpg` for OG/Twitter. | Implemented | `seo:performance` PASS (navbar logo 4.50 KB, 8 MB file removed) |
| **P1-02** | URL Architecture / Topical Authority | P1 | `src/App.tsx`, `src/pages/` | Single-page site with `/` only; all 9 services, industries, about, contact, and FAQs trapped on homepage. | Cannot rank competitively for specific service intents (VAT, Corporate Tax, WPS Payroll, Deira, Industries, Arabic equivalents). | Build multi-page architecture: `/services/`, dedicated service pages, `/about/`, `/contact/`, `/faq/`, `/industries/...`, `/locations/deira/`, `/resources/...`, `/privacy-policy/`, `/terms-and-conditions/`, plus `/ar/...` mirrors. | Implemented | `seo:validate` PASS (62 unique pages) |
| **P1-03** | Broken / Empty Internal Links | P1 | `src/components/Footer.tsx`, `Navbar.tsx` | Privacy Policy & Terms link to `href="#"`; nav uses `#` anchor links only. | Orphaned legal compliance, weak internal link graph, poor crawl depth. | Link footer & nav to real crawlable pages (`/services/`, `/about/`, `/contact/`, `/resources/`, `/privacy-policy/`, `/terms-and-conditions/`). | Implemented | `seo:links` PASS (0 broken, 0 orphans) |
| **P1-04** | SSR Content Visibility / Animations | P1 | `SectionReveal.tsx`, `Hero.tsx`, `Services.tsx`, `FAQ.tsx`, `About.tsx`, `WhyUs.tsx`, `ProblemSection.tsx` | Framer Motion sets `initial={{ opacity: 0 }}` and blur filters on text sections. | Server-rendered HTML contains `style="opacity:0"`, delaying LCP and hiding content without JS. | Ensure initial/SSR render is `opacity: 1` with progressive client-only subtle entrance or reduced-motion support. | Implemented | `seo:validate` + `browser-check.mjs` PASS (`opacity: 1`) |
| **P1-05** | JS Bundle / Three.js / Accessibility | P1 | `ThreeBackground.tsx`, `CustomCursor.tsx`, `src/index.css` | `three` bundled eagerly; runs continuous RAF loop ignoring `prefers-reduced-motion` and tab visibility; no geometry disposal; `cursor: none !important` hides native cursor. | Heavy JS execution time, battery drain, accessibility hazard for keyboard/pointer users. | Lazy-load `ThreeBackground` client-side only; honor `prefers-reduced-motion` and `visibilitychange`; dispose resources; remove `cursor: none !important` override. | Implemented | `seo:performance` + Chrome deferred network trace verified |
| **P1-06** | Sitemap & Robots Compliance | P1 | `public/sitemap.xml`, `public/robots.txt` | Sitemap uses deprecated `<changefreq>`, `<priority>`, deprecated `<image:title>`/`<caption>`/`<geo_location>`, duplicate hreflang URLs; `robots.txt` omits `OAI-SearchBot`/`Claude-SearchBot`/`Applebot` and sets `Crawl-delay: 1`. | Incomplete discovery for multi-page bilingual site; outdated crawler directives. | Auto-generate `sitemap.xml` from route registry with valid `<lastmod>` and reciprocal `xhtml:link`; update `robots.txt` with separated search vs training crawler policies. | Implemented | `seo:sitemap` PASS (62 URLs) |
| **P1-07** | TypeScript Baseline Health | P1 | `src/context/LanguageContext.tsx`, `src/i18n/translations.ts` | `tsc --noEmit` fails on `translations.ar` vs `typeof translations.en` literal mismatch. | Blocks CI typecheck gate (`pnpm run typecheck`). | Fix `Translations` structural typing without narrowing string values to EN literals. | Implemented | `pnpm run typecheck` PASS |

### P2 — Medium Priority Issues

| Issue ID | Category | Severity | Affected File / URL | Current Behavior | Business Impact | Proposed Fix | Implementation Status | Verification Evidence |
|---|---|---|---|---|---|---|---|---|
| **P2-01** | On-Page Meta Hygiene | P2 | `index.html` | Contains obsolete `meta keywords`, `revisit-after`, `rating`, `coverage`, `distribution`, `geo.*`, `ICBM`, `target`, and mixed `lang="ar"` meta description in EN document. | Cluttered `<head>`, outdated signals, mixed-language snippet risk. | Clean `<head>` per route & language; keep only modern standard meta tags. | Implemented | `seo:validate` PASS |
| **P2-02** | Social Metadata & Analytics | P2 | `index.html`, `src/lib/` | `og:type` uses `business.business`; `og:image` uses square logo instead of `1280x720` `opengraph.jpg`; no privacy-safe event tracking or consent controls. | Suboptimal link previews; zero conversion attribution. | Use `og:type="website"`, `opengraph.jpg` (`1280x720`), env-driven GA4/Clarity with consent control and PII-free event helper. | Implemented | `dist/public/index.html` inspected + `ConsentBanner.tsx` |
| **P2-03** | Security Headers & Legal Pages | P2 | `vercel.json`, `artifacts/api-server/src/app.ts` | Missing CSP, HSTS, Permissions-Policy; no `/privacy-policy/` or `/terms-and-conditions/`. | Lower security posture and missing legal trust pages for financial lead capture. | Add security headers in `vercel.json` and Express; create EN & AR Privacy Policy and Terms & Conditions pages. | Implemented | `seo:test` verified response headers + EN/AR legal pages |

### P3 — Low Priority / UX & Accessibility Issues

| Issue ID | Category | Severity | Affected File / URL | Current Behavior | Business Impact | Proposed Fix | Implementation Status | Verification Evidence |
|---|---|---|---|---|---|---|---|---|
| **P3-01** | Accessibility (WCAG 2.2 AA) | P3 | `Navbar.tsx`, `Footer.tsx`, `InquireModal.tsx`, `index.css` | Missing skip-to-content link; mobile menu toggle lacks `aria-expanded`; Footer skips heading levels (`h4` without `h2`/`h3`); dark inputs use `placeholder:text-gray-700` (low contrast). | Reduced screen-reader usability and keyboard navigation clarity. | Add skip link, `aria-expanded` / `aria-controls`, proper heading hierarchy, high-contrast placeholders, and visible `:focus-visible` outlines. | Implemented | `browser-check.mjs` + HTML check |
