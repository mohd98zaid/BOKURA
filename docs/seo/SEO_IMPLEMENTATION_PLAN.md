# BOKURA SEO, GEO, AEO & Local SEO Implementation Plan

**Date:** 2026-12-11
**Scope:** Full-stack implementation across `artifacts/bokura-landing`, `artifacts/api-server`, `scripts/`, `.github/workflows/`, and `docs/seo/`.

---

## Architecture Decisions

### 1. Rendering Architecture (Phase 2)
- **Choice:** Vite-compatible Static Site Generation (SSG) using React 19 `renderToString` + Wouter `ssrPath` (`src/entry-server.tsx` + `scripts/prerender.mjs`), hydrating on the client with `hydrateRoot`.
- **Rationale:**
  - Preserves the entire existing React, Tailwind CSS v4, Framer Motion, and Three.js design system without an unnecessary Next.js or Astro rewrite.
  - Produces standalone static `.html` files for every English and Arabic route (`dist/public/**/index.html` + `dist/public/404.html`) with full content, H1/H2/H3, links, `<head>` metadata, `hreflang`, and JSON-LD in raw HTML.
  - Compatible with both Vercel static hosting and Express static serving.
- **Language & Hydration Safety:**
  - Locale (`en` vs `ar`) is derived strictly from the URL pathname (`/ar/...` -> `ar`, otherwise `en`). `localStorage` is never consulted during render or routing.
  - Framer Motion content blocks avoid `opacity: 0` during SSR so every section is immediately visible without JavaScript.
  - `ThreeBackground` is lazy-loaded client-side only (`React.lazy` + `Suspense` after mount), with a CSS fallback, `prefers-reduced-motion` support, tab visibility pausing, and GPU resource disposal.

### 2. Centralized Site, Business & Route Registry (Phases 3, 4, 6, 7, 10, 15)
- `src/config/site.ts`: Canonical `SITE_URL` validation (fails production SSG if invalid/missing unless explicit `ALLOW_PREVIEW_BUILD=true`), trailing-slash policy (trailing slash `/` enforced on all page routes), preview `noindex` flag (`SITE_INDEXABLE`), verification tokens, and analytics IDs.
- `src/config/business.ts`: Verified business identity (`BOKURA Accounting and Bookkeeping L.L.C`, Deira, Dubai, UAE) + optional environment-driven contact fields (`VITE_PUBLIC_PHONE`, `VITE_PUBLIC_WHATSAPP`, `VITE_PUBLIC_EMAIL`, `VITE_PUBLIC_ADDRESS`, `VITE_PUBLIC_MAP_URL`, `VITE_PUBLIC_HOURS`, `VITE_PUBLIC_SOCIAL_URLS`). Unconfirmed fields stay omitted rather than fabricated.
- `src/seo/routes.ts`: Single source of truth for all English and Arabic routes, canonical paths, reciprocal `hreflang` alternates, route metadata, breadcrumbs, and sitemap inclusion (`draft`/`review` content excluded).

### 3. Information Architecture & Content Scope (Phases 4, 8, 9, 11, 12, 22)
All pages built with reusable templates (`ServicePageTemplate`, `IndustryPageTemplate`, `ResourceArticleTemplate`, `LocationPageTemplate`, `StandardPageLayout`) and bilingual `en` + `ar` content:
- **Core Pages:** `/`, `/services/`, `/about/`, `/contact/`, `/faq/`, `/industries/`, `/resources/`, `/privacy-policy/`, `/terms-and-conditions/`
- **Dedicated Service Pages (no cannibalization):**
  - `/services/accounting-bookkeeping/`
  - `/services/vat-filing-compliance/`
  - `/services/corporate-tax/` (covers Corporate Tax advisory, registration overview, and filing with clear scope, or dedicated `/services/corporate-tax-registration/` & `/services/corporate-tax-filing/` where each targets distinct intent)
  - `/services/corporate-tax-registration/`
  - `/services/corporate-tax-filing/`
  - `/services/financial-reporting/`
  - `/services/payroll-wps/`
  - `/services/inventory-cost-management/`
  - `/services/business-consultation/`
- **Industry Pages:**
  - `/industries/small-businesses/`
  - `/industries/startups/`
  - `/industries/free-zone-companies/`
  - `/industries/mainland-companies/`
  - `/industries/retail/`
  - `/industries/ecommerce/`
  - `/industries/trading-companies/`
- **Location Page (verified physical presence only, plus remote UAE coverage section):**
  - `/locations/deira/` (verified Deira, Dubai presence + remote UAE emirates service coverage clearly distinguished — no fake doorway city pages for Sharjah/Abu Dhabi/Ajman unless a physical office exists).
- **Resources & Practical Tools (Editorial Workflow: `published` vs `draft`):**
  - Published verified guides citing official UAE portals (`tax.gov.ae`, `mof.gov.ae`, `u.ae`, `mohre.gov.ae`):
    - `/resources/uae-vat-registration-guide/`
    - `/resources/uae-corporate-tax-overview/`
    - `/resources/monthly-bookkeeping-checklist/`
    - `/resources/uae-wps-payroll-guide/`
  - Interactive Tool with clear assumptions, disclaimers, and unit tests:
    - `/resources/uae-vat-calculator/` (5% standard / 0% / exempt estimator clearly marked as educational estimate, not tax advice)
- **Arabic Mirrors:** Every published English route has a complete native-quality Arabic counterpart under `/ar/...`.

### 4. Structured Data, AI Crawlers & Sitemaps (Phases 10, 13, 14, 15)
- `src/seo/schema.ts`: Emits a clean `@graph` referencing `SITE_URL/#business` (`["AccountingService", "LocalBusiness", "Organization"]`), `WebSite`, `WebPage` / `AboutPage` / `ContactPage`, `Service`, `BreadcrumbList`, `Article`, and single-language `FAQPage` matching visible FAQs only. Removes fake ratings, conflicting founding dates, and duplicate multilingual schemas.
- `scripts/generate-seo-files.mjs` (integrated into build): Generates `sitemap.xml` (with `lastmod` and reciprocal `xhtml:link`, no `<changefreq>`/`<priority>`), `robots.txt` (granular search vs training AI crawler directives driven by `ALLOW_AI_TRAINING`), and optional `llms.txt` from verified public routes only.
- Optional IndexNow submission utility (`scripts/seo/indexnow-submit.mjs`) for changed URLs only.

### 5. Backend Inquiry API & Analytics (Phases 20, 23)
- `artifacts/api-server/src/routes/inquiries.ts`: `POST /api/inquiries` with Zod validation, honeypot spam field, per-IP rate limiting, CRLF sanitization, PII-safe logging, and env-configured delivery (`INQUIRY_WEBHOOK_URL` or `RESEND_API_KEY` + `INQUIRY_TO_EMAIL` or PostgreSQL). Returns `503` (`DELIVERY_NOT_CONFIGURED`) if unconfigured so the frontend never fakes success.
- `src/lib/analytics.ts`: Consent-aware, PII-free event dispatcher (`service_page_view`, `contact_click`, `phone_click`, `email_click`, `whatsapp_click`, `inquiry_form_open`, `inquiry_form_start`, `generate_lead`, `language_switch`, `resource_download`).

### 6. Performance, Accessibility & Verification (Phases 18, 19, 24, 25, 27)
- Image optimization script generates sized WebP/PNG assets (`bokura-logo-navbar.webp`, `bokura-logo-footer.webp`, `bokura-logo-schema.png`, `favicon-32x32.png`, `apple-touch-icon.png`), fixes `favicon.svg`, removes `8 MB` `bokura-logo-large.png` from `public/`.
- Automated SEO validation suite (`pnpm seo:validate`, `pnpm seo:links`, `pnpm seo:schema`, `pnpm seo:audit`, `pnpm seo:test`) + unit tests for VAT calculator, schema generator, route/hreflang registry, and inquiry API + GitHub Actions CI workflow (`.github/workflows/seo-ci.yml`).
