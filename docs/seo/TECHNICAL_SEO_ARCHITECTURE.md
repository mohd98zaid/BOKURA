# BOKURA Technical SEO Architecture

## 1. Rendering Pipeline (Vite SSG)

1. **Client Bundle (`vite build`):** Outputs optimized CSS, React vendor chunk, app JS, and isolated async chunks (`three`, `lenis`) into `artifacts/bokura-landing/dist/public/`.
2. **SSR Bundle (`vite build --ssr src/entry-server.tsx`):** Compiles `renderRoute()` to `dist/server/entry-server.js`.
3. **Prerender Step (`scripts/prerender.mjs`):**
   - Strictly validates `SITE_URL` (`https://`, non-preview host unless `ALLOW_PREVIEW_BUILD=true`).
   - Renders every published English and Arabic route from `src/seo/routes.ts` into static `dist/public/**/index.html`.
   - Generates genuine `404.html` and `/ar/404/index.html` (`noindex, nofollow`).
   - Emits `sitemap.xml`, `robots.txt`, and `llms.txt` from the single route/site registry.
4. **Client Hydration (`src/main.tsx`):** Uses `hydrateRoot` on prerendered DOM without altering SSR-visible content (`opacity: 1` everywhere at initial paint).

## 2. Single Source of Truth (`src/seo/`)

| File | Responsibility |
|---|---|
| `src/config/site.ts` | `SITE_URL` validation, trailing-slash normalization, locale detection, preview `noindex` enforcement |
| `src/config/business.ts` | Verified legal name, Deira location, optional env-driven contact/hours/social profiles, regulatory URLs |
| `src/seo/routes.ts` | Unified registry of all published EN/AR routes, breadcrumbs, `lastmod`, `ogType`, and draft gating |
| `src/seo/hreflang.ts` | Reciprocal `en-AE`, `ar-AE`, and `x-default` alternate URL generation |
| `src/seo/metadata.ts` | Head metadata generation (SSR + client SPA route sync) |
| `src/seo/schema.ts` | `@graph` JSON-LD generator anchored on `SITE_URL/#business` |
| `src/seo/sitemap.ts` | W3C XML sitemap with `xhtml:link` alternates (zero deprecated `<changefreq>`/`<priority>`) |
| `src/seo/robots.ts` | Purpose-separated crawler policy (search indexing vs. AI training) |
| `src/seo/llms.ts` | Machine-readable site map generated strictly from published verified pages |

## 3. HTTP Status, Trailing Slashes & Security

- **Trailing Slash Policy:** Every page route enforces a trailing slash (`/` or `/<path>/`), enforced in `vercel.json` (`"trailingSlash": true`) and `normalizeRoutePath()`.
- **No Soft-404 Rewrites:** Removed `/(.*) -> /index.html` catch-all rewrite from `vercel.json` and `.replit-artifact/artifact.toml`; unknown URLs return genuine HTTP 404 via `404.html` (Vercel) and Express middleware (`artifacts/api-server/src/app.ts`).
- **Staging Indexing Guard:** Preview `.vercel.app` hosts receive `X-Robots-Tag: noindex, nofollow`, and `ALLOW_PREVIEW_BUILD=true` emits `<meta name="robots" content="noindex, nofollow">` + `Disallow: /` in `robots.txt`.
- **Security Headers:** Configured in `vercel.json` and Express (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS, and CSP).
