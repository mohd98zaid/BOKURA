# Owner Action Required Before Production Publication

**Date:** 2026-12-11
**Purpose:** Items requiring business owner confirmation, credentials, or external platform access prior to final production DNS/launch. None of these items were fabricated in the codebase.

---

## 1. Domain & Canonical Configuration (Blocking Production Indexability)

| Item | Current Code State | Owner Action Required |
|---|---|---|
| **Final Production Domain (`SITE_URL`)** | Validated via `SITE_URL` env var (production build fails if missing or pointing to `.replit.app` / `.vercel.app`). | Confirm and set the final HTTPS canonical domain (e.g. `https://bokura.org` or `https://bokura.ae`), configure DNS, and set `SITE_URL` in production hosting environment variables. |
| **www vs. non-www Preference** | Single origin enforced by `SITE_URL`. | Configure 301/308 host redirect at DNS/Vercel level so non-preferred host (`www.` vs apex) redirects in a single hop to `SITE_URL`. |

## 2. Verified Business & Contact Details (Currently Unconfirmed / Omitted)

The previous codebase contained a placeholder telephone number (`+971555660189`), `postalCode: "00000"`, contradictory founding dates (`2017` vs `2020`), unverified social URLs, and an unverified `accounts@bokura.org` address. All unverified placeholders have been removed from live Schema.org JSON-LD and public UI until confirmed:

| Item | Env Variable | Owner Confirmation Needed |
|---|---|---|
| **Exact Legal Business Name** | `BOKURA Accounting and Bookkeeping L.L.C` (used per prompt) | Confirm exact Dubai DED trade license spelling and Arabic trade name (`بوكورا للمحاسبة ومسك الدفاتر ذ.م.م`). |
| **Verified Office Street Address** | `VITE_PUBLIC_STREET_ADDRESS`, `VITE_PUBLIC_POSTAL_CODE` | Provide exact building/office/floor details in Deira, Dubai (or confirm service-by-appointment wording). |
| **Google Maps Location Link** | `VITE_PUBLIC_MAPS_URL` | Confirm verified Google Business Profile / Google Maps pin URL. |
| **Actual Telephone Number** | `VITE_PUBLIC_PHONE` | Provide verified UAE office phone number to display in footer, contact page, and Schema. |
| **Actual WhatsApp Number** | `VITE_PUBLIC_WHATSAPP` | Provide verified WhatsApp business number (replaces former placeholder `971555660189`). |
| **Verified Business Email** | `VITE_PUBLIC_EMAIL` | Confirm whether `accounts@bokura.org` or another domain email should be publicly displayed. |
| **Business Opening Hours** | `VITE_PUBLIC_HOURS_EN`, `VITE_PUBLIC_HOURS_AR`, `VITE_PUBLIC_HOURS_SCHEMA` | Confirm actual operating days/hours in Dubai (e.g., Mon–Fri / Sat hours). |
| **Emirates Service Coverage** | Currently framed as physical Deira, Dubai + remote UAE cloud coverage | Confirm whether in-person visits extend beyond Dubai or remain Dubai-only. |

## 3. E-E-A-T, Credentials, Team & Testimonials

| Item | Current State | Owner Confirmation Needed |
|---|---|---|
| **Trade License / DED Details** | Not published | Confirm whether to display DED license number on `/about/`. |
| **FTA Tax Agent Status** | Explicitly NOT claimed | Confirm if BOKURA holds FTA-registered Tax Agent status; if yes, provide official registration number. |
| **Statutory Audit Licensing** | Explicitly scoped as bookkeeping & audit preparation only | Confirm if affiliated with or licensed as statutory auditors; otherwise keep current accurate scope. |
| **Real Team & Author Profiles** | Uses `BOKURA Accounting Editorial Team` (`Organization`) | Provide real names, roles, and verified qualifications (e.g., ACCA/CPA/UAECA) if adding `Person` profiles. |
| **Customer Testimonials / Case Studies** | Unverified claims removed | Supply genuine client quotes or anonymized case studies with written client permission. |
| **Official Social Profiles** | `PUBLIC_SOCIAL_URLS` empty (no `sameAs` emitted) | Provide verified LinkedIn, Instagram, Facebook, or YouTube URLs. |

## 4. Lead Delivery, Analytics, Verification & AI Crawler Policy

| Item | Env Variable | Owner Action Required |
|---|---|---|
| **Inquiry Form Delivery Destination** | `INQUIRY_WEBHOOK_URL` or (`RESEND_API_KEY` + `INQUIRY_TO_EMAIL`) | Configure production inquiry destination (currently fails closed with `503 DELIVERY_NOT_CONFIGURED` so leads are never silently dropped). Also set `VITE_INQUIRY_ENDPOINT` if frontend is hosted statically separately from `artifacts/api-server`. |
| **Google Search Console** | `GOOGLE_SITE_VERIFICATION` + `public/google5469cd2e40dc8452.html` | Verify ownership of the final custom domain in GSC and submit `/sitemap.xml`. Confirm whether legacy `google5469cd2e40dc8452.html` still belongs to the owner's GSC property. |
| **Bing Webmaster Tools** | `BING_VERIFICATION` | Verify final domain in Bing Webmaster Tools and submit `/sitemap.xml`. |
| **Analytics & Consent** | `GA4_MEASUREMENT_ID`, `CLARITY_PROJECT_ID` | Provide real GA4 Measurement ID (and Microsoft Clarity ID if approved). |
| **IndexNow Key** | `INDEXNOW_KEY` | Generate a hex IndexNow key and set `INDEXNOW_KEY` at build time for Bing/Yandex URL updates. |
| **AI Training Crawler Preference** | `ALLOW_AI_TRAINING` (defaults to `false`) | Decide whether to allow (`true`) or disallow (`false`) `GPTBot`, `Google-Extended`, `ClaudeBot`, `Applebot-Extended`, `CCBot`, and `Bytespider`. Search citability bots (`Googlebot`, `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`) remain allowed. |
| **Privacy & Terms Legal Review** | Published bilingual baseline pages | Review `/privacy-policy/` and `/terms-and-conditions/` with UAE legal counsel if needed. |
