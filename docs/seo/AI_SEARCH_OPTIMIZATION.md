# BOKURA Generative Engine Optimization (GEO) & Answer Engine Optimization (AEO)

## Alignment with Official Search Guidance

Per Google's Generative AI Search Optimization guidance, optimizing for AI Overviews and AI Mode relies on strong SEO fundamentals—crawlable HTML, verifiable entity clarity, accurate structured data, and helpful structured answers—rather than hidden AI prompts or artificial keyword chunking.

## GEO & AEO Implementations in Code

1. **Zero-JS Server-Rendered HTML:** All 62 published English and Arabic pages serve complete headings, paragraphs, FAQs, tables, and internal links directly in raw HTML for crawlers and user-triggered AI fetchers (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Googlebot`).
2. **Direct Answer Blocks Front-Loaded:** Every service, industry, location, and resource page starts with a clear question heading (`H2`) followed immediately by a concise, self-contained 40–65 word answer paragraph before expanding into details.
3. **Structured Comparison Tables & Ordered Processes:** Service and guide pages include semantic HTML `<table>` comparisons (e.g., In-House vs. Outsourced Accounting, VAT Thresholds, Corporate Tax Bands) and `<ol>` step-by-step workflows.
4. **Entity Grounding (`SITE_URL/#business`):** Every page links back to a single authoritative `AccountingService` + `LocalBusiness` + `Organization` JSON-LD node containing only verified facts (no fabricated ratings or conflicting founding dates).
5. **Primary Regulatory Citations:** Substantive UAE tax and payroll pages cite `tax.gov.ae`, `mof.gov.ae`, `u.ae`, and `mohre.gov.ae`.
6. **Granular AI Crawler Governance (`robots.txt`):**
   - **Allowed Search & User Fetchers:** `Googlebot`, `Bingbot`, `Applebot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Perplexity-User`, `Claude-SearchBot`, `Claude-User`.
   - **Configurable Training Crawlers (`ALLOW_AI_TRAINING`):** `GPTBot`, `Google-Extended`, `ClaudeBot`, `Applebot-Extended`, `CCBot`, `Bytespider` are controlled independently from search visibility (default `Disallow: /` until owner specifies otherwise).
7. **Optional `/llms.txt`:** Generated automatically from verified public routes (`src/seo/llms.ts`) without confidential data, unpublished drafts, or manipulative directives. Treated strictly as an optional convenience file, not a ranking lever.
