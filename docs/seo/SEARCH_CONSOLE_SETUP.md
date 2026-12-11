# Search Console, Analytics & IndexNow Setup Guide

**Status:** Environment-driven hooks implemented in code; external account verification and credentials require owner access (`REQUIRES OWNER ACCESS`).

---

## 1. Google Search Console (GSC)

1. Open [Google Search Console](https://search.google.com/search-console/).
2. Add a **Domain property** (preferred) or URL-prefix property for the final production `SITE_URL` (e.g. `https://<final-domain>/`).
3. Verify via DNS TXT record (recommended), OR set `GOOGLE_SITE_VERIFICATION=<token>` in production build env (which injects `<meta name="google-site-verification" ...>` into every prerendered page).
   - Note: Confirm whether legacy file `artifacts/bokura-landing/public/google5469cd2e40dc8452.html` belongs to the active owner GSC property; remove it if obsolete.
4. Submit `https://<final-domain>/sitemap.xml` under **Sitemaps**.
5. Use **URL Inspection** on key English and Arabic pages (`/`, `/ar/`, `/services/vat-filing-compliance/`, `/locations/deira/`) to verify canonical selection and mobile rendering.
6. Also inspect any legacy `.vercel.app` or `.replit.app` URLs to confirm they now return `X-Robots-Tag: noindex, nofollow` (or 301 redirects once configured).

## 2. Bing Webmaster Tools & IndexNow

1. Open [Bing Webmaster Tools](https://www.bing.com/webmasters/).
2. Import from GSC or verify via meta tag (`BING_VERIFICATION=<token>` env var).
3. Submit `https://<final-domain>/sitemap.xml`.
4. Generate an IndexNow API key, set `INDEXNOW_KEY=<key>` in production build env (so `/<key>.txt` is emitted at site root during prerender), and run:
   ```bash
   SITE_URL=https://<final-domain> INDEXNOW_KEY=<key> node scripts/seo/indexnow-submit.mjs /services/vat-filing-compliance/
   ```
   Only submit genuinely new, updated, or removed URLs. Do NOT use Google's Indexing API for standard accounting pages.

## 3. Privacy-Safe Analytics (`src/lib/analytics.ts`)

- Set `VITE_GA4_MEASUREMENT_ID=G-XXXXXXXXXX` (and optionally `VITE_CLARITY_PROJECT_ID`) once approved.
- Events tracked strictly **after consent** (`ConsentBanner.tsx`):
  - `service_page_view`, `contact_click`, `phone_click`, `email_click`, `whatsapp_click`, `inquiry_form_open`, `inquiry_form_start`, `generate_lead` (only after HTTP 201 backend confirmation), `language_switch`, `resource_download`.
- **PII Guard:** `trackAnalyticsEvent` accepts structural route/slug/action fields only and never sends names, emails, phones, or message text.
