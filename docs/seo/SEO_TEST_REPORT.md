# BOKURA SEO, Functional & Browser Test Report

**Test Date:** 2026-12-11
**Verification Scope:** Post-final-edit automated checks across TypeScript, Vite SSG prerendering, raw HTML validation, internal link graph, XML sitemap/robots/llms.txt, JSON-LD schema, bundle/image budgets, unit/API integration tests, and headless Chrome multi-viewport testing.

---

## Summary of Executed Checks

| Check | Command | Scope & Assertions | Result |
|---|---|---|---|
| **TypeScript Monorepo Check** | `pnpm run typecheck` | `libs`, `api-server`, `bokura-landing`, `mockup-sandbox`, `scripts` | **PASS** (0 errors) |
| **API Server Production Build** | `pnpm --filter @workspace/api-server run build` | esbuild ESM bundle (`dist/index.mjs` 1.4 MB) | **PASS** |
| **SSG Production Build** | `SITE_URL=https://bokura.org pnpm --filter @workspace/bokura-landing run build:vercel` | Client build + SSR bundle + 62 static HTML routes + EN/AR 404 + `sitemap.xml` + `robots.txt` + `llms.txt` | **PASS** |
| **Strict `SITE_URL` Guard** | `pnpm --filter @workspace/bokura-landing run build` (without `SITE_URL`) | Verifies build refuses to emit canonicals without `SITE_URL` | **PASS** (failed closed as designed) |
| **Preview `noindex` Guard** | `ALLOW_PREVIEW_BUILD=true SITE_URL=https://preview-test.vercel.app pnpm --filter @workspace/bokura-landing run prerender` | Verifies staging emits `<meta name="robots" content="noindex, nofollow" />` and `Disallow: /` | **PASS** |
| **HTML & Metadata Validator** | `SITE_URL=https://bokura.org pnpm run seo:validate` | 65 HTML files (62 unique indexable pages): non-empty SSR `#root`, zero `opacity:0`, unique title/description, self-canonical, 1 `<h1>`, EN/AR `lang`/`dir`, reciprocal `hreflang`, zero placeholders, draft exclusion, `<img>` alt/dimensions | **PASS** |
| **Link & Orphan Checker** | `pnpm run seo:links` | 64 pages crawled: 0 broken internal links, 0 orphan pages, all pages <= 3 clicks from `/` | **PASS** |
| **Sitemap & Robots Validator** | `SITE_URL=https://bokura.org pnpm run seo:sitemap` | 62 `<loc>` entries in `sitemap.xml`, W3C `lastmod`, reciprocal `xhtml:link`, no deprecated tags, `robots.txt` Sitemap URL, `llms.txt` verified | **PASS** |
| **JSON-LD Schema Validator** | `SITE_URL=https://bokura.org pnpm run seo:schema` | 64 JSON-LD `@graph` blocks parsed cleanly, valid `SITE_URL/#business`, matching `inLanguage`, no `AggregateRating`, no fragment breadcrumbs | **PASS** |
| **Performance Budget Check** | `pnpm run seo:performance` | Image sizes (<150 KB, navbar logo 4.50 KB), JS gzip sizes, Three.js not eagerly linked in `index.html` | **PASS** |
| **Unit, API & HTTP Status Tests** | `pnpm run seo:test` (`scripts/seo/run-tests.mjs`) | 5/5 tests passed: `calculateUaeVat`, `validateSiteUrl`, EN/AR route parity, `POST /api/inquiries` (400/400/503/201/409 + PII-free logs), live Express static HTTP 200 & genuine 404 on EN/AR unknown URLs | **PASS (5/5)** |
| **Headless Chrome Layout & Hydration** | `tsx ... scripts/seo/browser-check.mjs` | 6 EN/AR routes across `320px`, `375px`, `768px`, `1280px` in Chrome: `h1` `opacity: 1`, `scrollWidth <= innerWidth` (0 horizontal overflow), `lang`/`dir` verified, VAT calculator DOM verified, 0 runtime exceptions | **PASS** |

---

## External Tools Pending Owner Production Deployment

- **Google Rich Results Test / Schema Markup Validator (Live URL):** Pending public deployment URL (`IMPLEMENTED BUT NOT EXTERNALLY VERIFIED`).
- **Google Search Console / Bing Webmaster Tools URL Inspection:** Pending domain verification (`REQUIRES OWNER ACCESS`).
- **PageSpeed Insights / CrUX Field Data:** Pending live custom domain traffic (`REQUIRES OWNER ACCESS`).
- **axe-core / Screaming Frog Full Live Crawl:** Local static validation & Chrome checks ran cleanly; external live crawl pending public deployment.
