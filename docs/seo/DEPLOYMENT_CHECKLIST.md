# Production Deployment Checklist

## Pre-Deploy Environment Variables

Set these in Vercel / production Node host before running the production build:

### Required for Production Indexing
- `SITE_URL=https://<your-verified-domain>` (HTTPS, non-preview custom domain; build intentionally fails if omitted unless `ALLOW_PREVIEW_BUILD=true`)

### Inquiry Delivery (Required for Lead Form)
- Option A (Webhook / CRM / Formspree): `INQUIRY_WEBHOOK_URL=https://...`
- Option B (Resend Email): `RESEND_API_KEY=re_...`, `INQUIRY_TO_EMAIL=accounts@...`, `INQUIRY_FROM_EMAIL="BOKURA Website <noreply@...>"`
- If frontend is deployed statically on Vercel separately from `artifacts/api-server`, also set `VITE_INQUIRY_ENDPOINT=https://<api-host>/api/inquiries`.

### Verified Business Details (Recommended)
- `VITE_PUBLIC_EMAIL`
- `VITE_PUBLIC_PHONE`
- `VITE_PUBLIC_WHATSAPP`
- `VITE_PUBLIC_STREET_ADDRESS`
- `VITE_PUBLIC_POSTAL_CODE`
- `VITE_PUBLIC_MAPS_URL`
- `VITE_PUBLIC_HOURS_EN` / `VITE_PUBLIC_HOURS_AR` / `VITE_PUBLIC_HOURS_SCHEMA`
- `VITE_PUBLIC_SOCIAL_URLS` (comma-separated verified `https://` URLs)

### Search Verification, Analytics & AI Policy (Optional)
- `GOOGLE_SITE_VERIFICATION`
- `BING_VERIFICATION`
- `VITE_GA4_MEASUREMENT_ID`
- `VITE_CLARITY_PROJECT_ID`
- `INDEXNOW_KEY`
- `ALLOW_AI_TRAINING=false` (set `"true"` only if owner explicitly permits AI training crawlers)

## Pre-Deploy Verification Commands

```bash
pnpm install --frozen-lockfile
pnpm run typecheck
SITE_URL=https://<your-verified-domain> pnpm --filter @workspace/bokura-landing run build:vercel
SITE_URL=https://<your-verified-domain> pnpm run seo:audit
```

## Post-Deploy Smoke Checks

1. Verify `https://<domain>/` and `https://<domain>/ar/` return HTTP 200 with full SSR HTML (`curl -sL`).
2. Verify `https://<domain>/nonexistent-page-check/` returns genuine HTTP 404 (NOT 200 homepage).
3. Verify `https://<domain>/robots.txt`, `https://<domain>/sitemap.xml`, and `https://<domain>/llms.txt` return HTTP 200 with matching production origin.
4. Verify preview `.vercel.app` URLs return `X-Robots-Tag: noindex, nofollow`.
5. Submit a test inquiry on `/contact/` and confirm `201 Created` + delivery at configured destination.
