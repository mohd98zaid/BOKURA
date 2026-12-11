# BOKURA Performance & Core Web Vitals Report

**Measurement Date:** 2026-12-11
**Scope:** Measured repository build output, image payloads, JS/CSS bundle breakdown, and headless Chrome verification. (Real-user CrUX / PageSpeed Insights field metrics require live custom-domain traffic and are pending post-deployment measurement.)

---

## 1. Before-and-After Asset & Bundle Measurements

| Asset / Bundle | Baseline (Before) | After Optimization | Reduction / Improvement |
|---|---|---|---|
| **Unused Large Logo (`bokura-logo-large.png`)** | 8,020,833 bytes (`2194 × 1920`) | Removed from `public/` | **-8.02 MB (-100%)** |
| **Navbar Logo** | 470,357 bytes (`bokura-logo.png`, `1024 × 1024`) | 4,610 bytes (`bokura-logo-navbar.webp`, `128 × 128`) | **-99.0%** |
| **Footer Logo** | 470,357 bytes (`bokura-logo.png`) | 3,126 bytes (`bokura-logo-footer.webp`, `96 × 96`, lazy-loaded) | **-99.3%** |
| **Favicon PNG (`favicon.png`)** | 348,169 bytes (`1024 × 1024`) | 4,875 bytes (`48 × 48` + `32 × 32` + `16/32 .ico` + branded SVG) | **-98.6%** |
| **Schema Logo (`bokura-logo.png`)** | 470,357 bytes (`1024 × 1024`) | 46,664 bytes (`512 × 512` optimized PNG) | **-90.1%** |
| **Social Preview (`opengraph.jpg`)** | 65,879 bytes (`1280 × 720`) | 65,879 bytes (now actively referenced by `og:image` / `twitter:image`) | Proper 16:9 OG asset |
| **Initial HTML Body Content** | 0 words (empty `<div id="root"></div>`, 41.12 KB bloated head) | Complete SSR HTML rendered per route (`opacity: 1` at initial paint) | Instant FCP/LCP paint without waiting for JS |
| **Framer Motion Runtime** | 140.22 KB (46.83 KB gzip) eagerly loaded | Removed from critical rendering path (`0 KB`) | **-140.22 KB (-100%)** |
| **Three.js (`three-*.js`)** | 502.48 KB (126.56 KB gzip) eagerly bundled | 501.40 KB (126.27 KB gzip) **deferred via dynamic import post-hydration** | Excluded from initial critical render path |
| **Lenis Smooth Scroll** | 17.68 KB (5.05 KB gzip) eagerly bundled | 17.69 KB (5.05 KB gzip) **deferred dynamically & skipped under reduced motion** | Excluded from initial critical render path |
| **React Vendor + App Entry** | `index` 432.55 KB (136.19 KB gzip) | `react-vendor` 197.33 KB (62.81 KB gzip) + `index` 463.26 KB (123.99 KB gzip) | Better long-term vendor caching |
| **CSS Bundle** | 125.67 KB (20.05 KB gzip) | 126.15 KB (20.31 KB gzip) | Covers 62-page UI + RTL + accessibility styles |

---

## 2. Runtime Performance Optimizations Implemented

1. **Zero `opacity: 0` SSR Traps:** Replaced Framer Motion `initial={{ opacity: 0 }}` and `SectionReveal` clip/opacity hiding with immediate `opacity: 1` server-rendered HTML.
2. **Deferred WebGL (`ThreeBackground.tsx`):**
   - Split lightweight `CSSFallbackBackground.tsx` out so `three` is never imported synchronously.
   - Added `prefers-reduced-motion: reduce` and low-memory (`deviceMemory <= 2`) fallbacks directly to CSS gradients.
   - Added `document.hidden` (`visibilitychange`) pause/resume loop and full geometry/material/renderer `.dispose()` cleanup.
3. **Font Loading Optimization:** Reduced Google Fonts request weights to only actively used weights (`Inter:400,500,600,700`, `Syne:600,700,800`, `Noto+Sans+Arabic:400,500,600,700`) with `display=swap`.
4. **Asset Caching Headers (`vercel.json` & Express):** Immutable 1-year caching (`max-age=31536000, immutable`) on fingerprinted `/assets/*` and 7-day `stale-while-revalidate` on root media.

---

## 3. Lab vs. Field CWV Status

- **Automated Asset & Bundle Budget Check (`pnpm run seo:performance`):** **PASS** (verified after final build).
- **Headless Chrome Layout & Hydration Check (`browser-check.mjs`):** **PASS** across `320px`, `375px`, `768px`, and `1280px` viewports on `/` and `/ar/` with `h1` computed `opacity: 1`, `scrollWidth <= innerWidth`, and deferred chunk loading verified in server logs.
- **Lighthouse CLI / PageSpeed Insights / CrUX Field Data:** Not yet measured against a live public production URL (`REQUIRES OWNER ACCESS` / post-deploy step). Target 75th-percentile field thresholds remain LCP <= 2.5s, INP <= 200ms, CLS <= 0.1.
