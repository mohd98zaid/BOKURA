# BOKURA 90-Day SEO Growth Roadmap

## Days 1–7: Foundation & Verification (Code Completed — Owner Config Pending)
- Confirm final production `SITE_URL` and configure DNS + SSL + www/non-www single-hop redirects.
- Configure verified contact details (`PUBLIC_EMAIL`, `PUBLIC_PHONE`, `PUBLIC_WHATSAPP`, `PUBLIC_STREET_ADDRESS`, `PUBLIC_HOURS_*`) and inquiry delivery destination (`INQUIRY_WEBHOOK_URL` or `RESEND_API_KEY` + `INQUIRY_TO_EMAIL`).
- Deploy the SSG production build (`pnpm --filter @workspace/bokura-landing run build:vercel`).
- Verify raw HTML, HTTP 200/404 statuses, `robots.txt`, `sitemap.xml`, `llms.txt`, and lead submission end-to-end.
- Record baseline PageSpeed Insights / Lighthouse scores on live production URL.

## Days 8–30: Search Visibility & Local Signals
- Verify production domain in Google Search Console and Bing Webmaster Tools; submit `sitemap.xml`.
- Request de-indexing / verify `noindex` on legacy staging `.vercel.app` / `.replit.app` deployments.
- Complete Google Business Profile optimization (verified Deira address/service-area, categories, hours, authentic photos, service catalog).
- Establish consistent NAP citations on Bing Places, Apple Business Connect, and vetted UAE/Dubai business directories.
- Monitor GSC index coverage for all 62 EN + AR pages (`en-AE` / `ar-AE` hreflang status).

## Days 31–60: Topical Authority & Content Expansion
- Complete editorial review and publish gated `review`/`draft` articles from `docs/seo/CONTENT_CALENDAR.md` (Record Retention, Outsourced vs. In-House Cost Guide, Input vs. Output VAT, Small Business Relief).
- Review Arabic copy with a native UAE accounting specialist for regional phrasing refinements.
- Collect authentic client testimonials and publish permission-backed case studies on `/about/` and service pages.
- Promote interactive tools (`/resources/uae-vat-calculator/`, `/resources/monthly-bookkeeping-checklist/`) through legitimate UAE founder/SME channels.

## Days 61–90: Data-Led Optimization
- Review real GSC query, impression, CTR, and average position data by page, service cluster, and language (`en-AE` vs. `ar-AE`).
- Identify keyword overlap/cannibalization (especially across `/services/corporate-tax/`, `/corporate-tax-registration/`, `/corporate-tax-filing/`) and refine internal anchors & headings based on observed query performance.
- Improve titles/meta descriptions on high-impression, low-CTR pages.
- Monitor Core Web Vitals (LCP, INP, CLS) in GSC CrUX/PSI field data as traffic grows, and track `generate_lead` conversion rate alongside inquiry quality.
