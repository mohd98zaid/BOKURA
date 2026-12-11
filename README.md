# BOKURA Accounting and Bookkeeping L.L.C — Web Platform

Bilingual (`en-AE` / `ar-AE`) static-site-generated (SSG) website and Express inquiry API for **BOKURA Accounting and Bookkeeping L.L.C** in Deira, Dubai, UAE.

---

## Architecture

- **Frontend (`artifacts/bokura-landing`)**: React 19, TypeScript, Vite 7 SSG (`src/entry-server.tsx` + `scripts/prerender.mjs`), Tailwind CSS v4, Wouter routing, lazy-loaded Three.js WebGL background with CSS fallback.
- **API Backend (`artifacts/api-server`)**: Express 5 server with validated, rate-limited `POST /api/inquiries`, `/api/healthz`, security headers, and static serving with genuine HTTP 404 support.
- **SEO Single Source of Truth (`artifacts/bokura-landing/src/seo/`)**: Centralized route registry, metadata, reciprocal `hreflang`, `@graph` JSON-LD schema (`SITE_URL/#business`), XML `sitemap.xml`, `robots.txt`, and `llms.txt`.
- **Automated SEO Verification (`scripts/seo/`)**: HTML/SSG checks, broken-link & orphan-page graph crawler, XML sitemap validator, JSON-LD validator, bundle/image budgets, and API/calculator tests.

---

## Quick Start

```bash
pnpm install --frozen-lockfile
```

### Local Development
```bash
# Frontend dev server (defaults to PORT=3000, BASE_PATH=/)
pnpm --filter @workspace/bokura-landing run dev

# Backend API server (optional for inquiry form testing)
PORT=3001 pnpm --filter @workspace/api-server run dev
```

### Production SSG Build & Verification
```bash
SITE_URL=https://<your-verified-domain> pnpm --filter @workspace/bokura-landing run build:vercel
SITE_URL=https://<your-verified-domain> pnpm run seo:audit
```

For staging/preview builds (adds `noindex, nofollow` and `Disallow: /`):
```bash
ALLOW_PREVIEW_BUILD=true SITE_URL=https://preview.example.vercel.app pnpm --filter @workspace/bokura-landing run build:vercel
```

---

## Documentation

Full SEO, GEO, AEO, Local SEO, performance, test, and deployment documentation is located under [`docs/seo/`](./docs/seo/):
- [`docs/seo/OWNER_ACTION_REQUIRED.md`](./docs/seo/OWNER_ACTION_REQUIRED.md) — Required business confirmations and credentials before launch
- [`docs/seo/SEO_AUDIT.md`](./docs/seo/SEO_AUDIT.md) — Baseline and post-fix audit register
- [`docs/seo/SEO_IMPLEMENTATION_REPORT.md`](./docs/seo/SEO_IMPLEMENTATION_REPORT.md) — Complete implementation report
- [`docs/seo/DEPLOYMENT_CHECKLIST.md`](./docs/seo/DEPLOYMENT_CHECKLIST.md) — Production launch verification steps
