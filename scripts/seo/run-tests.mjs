import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import {
  calculateUaeVat,
  calculateUaeVatExtended,
  calculateUaeCorporateTax,
} from "../../artifacts/bokura-landing/src/lib/vatCalculator.ts";
import {
  validateSiteUrl,
  normalizeRoutePath,
  getSiteConfig,
  syncPublicViteEnv,
} from "../../artifacts/bokura-landing/src/config/site.ts";
import { getPublishedRoutes, findRouteByPath, getAlternatePath } from "../../artifacts/bokura-landing/src/seo/routes.ts";
import { buildHreflangLinks } from "../../artifacts/bokura-landing/src/seo/hreflang.ts";
import app, { createApp } from "../../artifacts/api-server/src/app.ts";
import { resetInquiryGuardsForTest } from "../../artifacts/api-server/src/routes/inquiries.ts";

test("calculateUaeVat handles exclusive, inclusive, zero-rated, and rounding", () => {
  const excl = calculateUaeVat({ amount: 1000, mode: "exclusive", rate: 5 });
  assert.deepEqual(excl, { netAmount: 1000, vatAmount: 50, grossAmount: 1050, effectiveRate: 5 });

  const incl = calculateUaeVat({ amount: 1050, mode: "inclusive", rate: 5 });
  assert.deepEqual(incl, { netAmount: 1000, vatAmount: 50, grossAmount: 1050, effectiveRate: 5 });

  const zero = calculateUaeVat({ amount: 2500.55, mode: "inclusive", rate: 0 });
  assert.deepEqual(zero, { netAmount: 2500.55, vatAmount: 0, grossAmount: 2500.55, effectiveRate: 0 });

  assert.throws(() => calculateUaeVat({ amount: -10, mode: "exclusive", rate: 5 }));
});

test("calculateUaeVatExtended covers Exempt, Out-of-Scope, Reverse Charge, fixed discount, and FTA thresholds", () => {
  const stdWithDiscount = calculateUaeVatExtended({
    amount: 12000,
    mode: "exclusive",
    treatment: "standard",
    fixedDiscount: 2000,
    annualTaxableTurnover: 400000,
  });
  assert.equal(stdWithDiscount.netAmount, 10000);
  assert.equal(stdWithDiscount.vatAmount, 500);
  assert.equal(stdWithDiscount.grossAmount, 10500);
  assert.equal(stdWithDiscount.invoiceRequirement, "full_required");
  assert.equal(stdWithDiscount.registrationStatus, "mandatory");

  const exempt = calculateUaeVatExtended({
    amount: 5000,
    mode: "exclusive",
    treatment: "exempt",
    annualTaxableTurnover: 200000,
  });
  assert.equal(exempt.vatAmount, 0);
  assert.equal(exempt.inputVatRecoverable, "no");
  assert.equal(exempt.countsTowardThreshold, false);
  assert.equal(exempt.invoiceRequirement, "commercial_non_vat");
  assert.equal(exempt.registrationStatus, "voluntary");

  const rcm = calculateUaeVatExtended({
    amount: 4000,
    mode: "exclusive",
    treatment: "reverse_charge",
  });
  assert.equal(rcm.vatAmount, 0);
  assert.equal(rcm.reverseChargeVat, 200);
  assert.equal(rcm.invoiceRequirement, "full_required");

  const oos = calculateUaeVatExtended({
    amount: 1000,
    mode: "inclusive",
    treatment: "out_of_scope",
    fixedDiscount: 2000, // clamped to 1000
    annualTaxableTurnover: 100000,
  });
  assert.equal(oos.netAmount, 0);
  assert.equal(oos.discountApplied, 1000);
  assert.equal(oos.inputVatRecoverable, "na");
  assert.equal(oos.registrationStatus, "below_threshold");
});

test("calculateUaeCorporateTax applies 0% up to AED 375k, 9% above, and Small Business Relief <= AED 3M", () => {
  const underThreshold = calculateUaeCorporateTax({
    annualRevenue: 1_500_000,
    taxableProfit: 375_000,
    electSmallBusinessRelief: false,
  });
  assert.equal(underThreshold.taxDue, 0);
  assert.equal(underThreshold.amountAboveThreshold, 0);

  const standardTax = calculateUaeCorporateTax({
    annualRevenue: 4_000_000,
    taxableProfit: 500_000,
    electSmallBusinessRelief: true, // ineligible because revenue > 3M
  });
  assert.equal(standardTax.smallBusinessReliefEligible, false);
  assert.equal(standardTax.smallBusinessReliefApplied, false);
  assert.equal(standardTax.amountAboveThreshold, 125_000);
  assert.equal(standardTax.taxDue, 11_250);

  const reliefApplied = calculateUaeCorporateTax({
    annualRevenue: 2_500_000,
    taxableProfit: 600_000,
    electSmallBusinessRelief: true,
  });
  assert.equal(reliefApplied.smallBusinessReliefEligible, true);
  assert.equal(reliefApplied.smallBusinessReliefApplied, true);
  assert.equal(reliefApplied.taxDue, 0);
});

test("validateSiteUrl enforces strict production origin and rejects staging domains", () => {
  assert.throws(() => validateSiteUrl(undefined, { requireStrict: true, allowPreview: false }));
  assert.throws(() =>
    validateSiteUrl("https://my-preview.replit.app", { requireStrict: true, allowPreview: false }),
  );
  assert.throws(() =>
    validateSiteUrl("https://bokura.vercel.app", { requireStrict: true, allowPreview: false }),
  );
  assert.throws(() =>
    validateSiteUrl("http://bokura.org", { requireStrict: true, allowPreview: false }),
  );

  const previewAllowed = validateSiteUrl("https://bokura.vercel.app", {
    requireStrict: true,
    allowPreview: true,
  });
  assert.equal(previewAllowed.isPreview, true);

  const prod = validateSiteUrl("https://bokura.org/", {
    requireStrict: true,
    allowPreview: false,
  });
  assert.equal(prod.origin, "https://bokura.org");
  assert.equal(prod.isPreview, false);
});

test("getSiteConfig handles Vercel preview and production system env vars automatically", () => {
  const saved = {
    SITE_URL: process.env.SITE_URL,
    VITE_SITE_URL: process.env.VITE_SITE_URL,
    ALLOW_PREVIEW_BUILD: process.env.ALLOW_PREVIEW_BUILD,
    VERCEL: process.env.VERCEL,
    VERCEL_ENV: process.env.VERCEL_ENV,
    VERCEL_URL: process.env.VERCEL_URL,
    VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
  };

  try {
    delete process.env.SITE_URL;
    delete process.env.VITE_SITE_URL;
    delete process.env.ALLOW_PREVIEW_BUILD;
    process.env.VERCEL = "1";

    // Preview deployment uses VERCEL_URL with noindex
    process.env.VERCEL_ENV = "preview";
    process.env.VERCEL_URL = "bokura-git-main.vercel.app";
    const previewCfg = getSiteConfig({ requireStrictUrl: true });
    assert.equal(previewCfg.siteUrl, "https://bokura-git-main.vercel.app");
    assert.equal(previewCfg.isPreviewDeployment, true);
    assert.equal(previewCfg.isIndexable, false);

    // Production without custom domain falls back to .vercel.app but stays noindex
    process.env.VERCEL_ENV = "production";
    process.env.VERCEL_PROJECT_PRODUCTION_URL = "bokura.vercel.app";
    const vercelAppProd = getSiteConfig({ requireStrictUrl: true });
    assert.equal(vercelAppProd.siteUrl, "https://bokura.vercel.app");
    assert.equal(vercelAppProd.isIndexable, false);

    // Production with custom domain becomes indexable automatically
    process.env.VERCEL_PROJECT_PRODUCTION_URL = "bokura.org";
    const customDomainProd = getSiteConfig({ requireStrictUrl: true });
    assert.equal(customDomainProd.siteUrl, "https://bokura.org");
    assert.equal(customDomainProd.isIndexable, true);
  } finally {
    for (const [k, v] of Object.entries(saved)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
  }
});

test("browser hydration and Vite public env forwarding preserve production indexability", () => {
  const savedEnv = {
    SITE_URL: process.env.SITE_URL,
    VITE_SITE_URL: process.env.VITE_SITE_URL,
    GA4_MEASUREMENT_ID: process.env.GA4_MEASUREMENT_ID,
    VITE_GA4_MEASUREMENT_ID: process.env.VITE_GA4_MEASUREMENT_ID,
    VERCEL: process.env.VERCEL,
    VERCEL_ENV: process.env.VERCEL_ENV,
    VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
  };
  const prevWindow = globalThis.window;

  try {
    for (const key of Object.keys(savedEnv)) {
      delete process.env[key];
    }

    // 1. Browser without VITE_SITE_URL on custom domain stays indexable
    globalThis.window = { location: { origin: "https://bokura.org", hostname: "bokura.org" } };
    const customBrowserCfg = getSiteConfig();
    assert.equal(customBrowserCfg.siteUrl, "https://bokura.org");
    assert.equal(customBrowserCfg.isIndexable, true);

    // 2. Browser on .vercel.app stays noindex
    globalThis.window = { location: { origin: "https://bokura.vercel.app", hostname: "bokura.vercel.app" } };
    const vercelBrowserCfg = getSiteConfig();
    assert.equal(vercelBrowserCfg.isPreviewDeployment, true);
    assert.equal(vercelBrowserCfg.isIndexable, false);

    // 3. syncPublicViteEnv forwards explicit SITE_URL + analytics, and avoids locking to .vercel.app
    delete process.env.VITE_SITE_URL;
    process.env.VERCEL = "1";
    process.env.VERCEL_ENV = "production";
    process.env.VERCEL_PROJECT_PRODUCTION_URL = "bokura.vercel.app";
    process.env.GA4_MEASUREMENT_ID = "G-TEST1234";
    syncPublicViteEnv();
    assert.equal(process.env.VITE_SITE_URL, undefined);
    assert.equal(process.env.VITE_GA4_MEASUREMENT_ID, "G-TEST1234");

    process.env.SITE_URL = "https://bokura.org";
    syncPublicViteEnv();
    assert.equal(process.env.VITE_SITE_URL, "https://bokura.org");
  } finally {
    globalThis.window = prevWindow;
    for (const [k, v] of Object.entries(savedEnv)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
  }
});

test("route registry enforces trailing slashes, EN/AR parity, and draft exclusion", () => {
  const routes = getPublishedRoutes();
  assert.ok(routes.length >= 60);
  assert.equal(normalizeRoutePath("/services"), "/services/");
  assert.equal(normalizeRoutePath("/"), "/");

  // Draft resource must not be published
  assert.equal(findRouteByPath("/resources/uae-accounting-record-retention-draft/"), undefined);

  for (const route of routes) {
    const alt = findRouteByPath(route.alternatePath);
    assert.ok(alt, `Missing alternate route for ${route.path} -> ${route.alternatePath}`);
    assert.equal(alt.alternatePath, route.path, `Non-reciprocal alternate for ${route.path}`);
    assert.equal(getAlternatePath(route.path, alt.lang), alt.path);

    const hreflangs = buildHreflangLinks(route, "https://bokura.org");
    assert.equal(hreflangs.length, 3);
    assert.equal(hreflangs.find((h) => h.hreflang === "x-default")?.href, `https://bokura.org${route.englishPath}`);
  }
});

test("API inquiry endpoint validates, fails closed when unconfigured, delivers when configured, and guards spam", async () => {
  const prevStatic = process.env.STATIC_PUBLIC_DIR;
  delete process.env.INQUIRY_WEBHOOK_URL;
  delete process.env.RESEND_API_KEY;
  delete process.env.INQUIRY_TO_EMAIL;
  delete process.env.INQUIRY_SINK_FILE;

  const server = app.listen(0);
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;

  try {
    // 1. Health check
    const healthRes = await fetch(`${baseUrl}/api/healthz`);
    assert.equal(healthRes.status, 200);

    // 2. Unconfigured delivery must fail closed (503) — never fake success
    resetInquiryGuardsForTest();
    const validPayload = {
      name: "Test Business Owner",
      phone: "+971 50 000 0000",
      email: "owner@example.ae",
      businessType: "Mainland LLC",
      monthlyTransactions: "50-200",
      message: "Looking for monthly bookkeeping and VAT filing support in Deira.",
      language: "en",
      sourcePage: "/contact/",
      website: "",
    };

    const unconfiguredRes = await fetch(`${baseUrl}/api/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(validPayload),
    });
    assert.equal(unconfiguredRes.status, 503);
    const unconfiguredBody = await unconfiguredRes.json();
    assert.equal(unconfiguredBody.ok, false);
    assert.equal(unconfiguredBody.code, "DELIVERY_NOT_CONFIGURED");

    // 3. Invalid payload returns 400
    const badRes = await fetch(`${baseUrl}/api/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...validPayload, email: "not-an-email" }),
    });
    assert.equal(badRes.status, 400);

    // 4. Honeypot triggers 400 spam rejection
    const spamRes = await fetch(`${baseUrl}/api/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...validPayload, website: "https://spam.example" }),
    });
    assert.equal(spamRes.status, 400);

    // 5. Configured sink file delivers 201 and prevents duplicate submission (409)
    const tmpFile = path.join(os.tmpdir(), `bokura-inquiry-test-${Date.now()}.jsonl`);
    process.env.INQUIRY_SINK_FILE = tmpFile;
    resetInquiryGuardsForTest();

    const okRes = await fetch(`${baseUrl}/api/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(validPayload),
    });
    assert.equal(okRes.status, 201);
    const okBody = await okRes.json();
    assert.equal(okBody.ok, true);
    assert.ok(okBody.id.startsWith("BKR-"));

    const dupRes = await fetch(`${baseUrl}/api/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(validPayload),
    });
    assert.equal(dupRes.status, 409);

    const written = await fs.readFile(tmpFile, "utf8");
    assert.ok(written.includes(okBody.id));
    await fs.unlink(tmpFile).catch(() => {});

    // 6. Rate limiter ignores un-proxied spoofed X-Forwarded-For headers and locks untrusted CORS
    resetInquiryGuardsForTest();
    for (let i = 0; i < 5; i++) {
      const r = await fetch(`${baseUrl}/api/inquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: "https://untrusted.example",
          "X-Forwarded-For": `203.0.113.${i + 1}`,
        },
        body: JSON.stringify({ ...validPayload, email: `rate${i}@example.ae` }),
      });
      assert.equal(r.status, 201);
      assert.equal(r.headers.get("access-control-allow-origin"), null);
    }
    const sixth = await fetch(`${baseUrl}/api/inquiries`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Forwarded-For": "203.0.113.99",
      },
      body: JSON.stringify({ ...validPayload, email: "rate99@example.ae" }),
    });
    assert.equal(sixth.status, 429);
    await fs.unlink(tmpFile).catch(() => {});
  } finally {
    delete process.env.INQUIRY_SINK_FILE;
    if (prevStatic) process.env.STATIC_PUBLIC_DIR = prevStatic;
    server.close();
  }
});

test("Static SSG server returns HTTP 200 with full raw HTML for EN/AR routes and genuine HTTP 404 for missing paths", async () => {
  const staticDir = path.resolve(import.meta.dirname, "../../artifacts/bokura-landing/dist/public");
  const staticApp = createApp({ staticDir });
  const server = staticApp.listen(0);
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;

  try {
    const enRes = await fetch(`${baseUrl}/`);
    assert.equal(enRes.status, 200);
    assert.equal(enRes.headers.get("x-content-type-options"), "nosniff");
    const enHtml = await enRes.text();
    assert.ok(enHtml.includes('<html lang="en-AE" dir="ltr"'));
    assert.ok(enHtml.includes("Outsource Your Accounting"));

    const arRes = await fetch(`${baseUrl}/ar/services/vat-filing-compliance/`);
    assert.equal(arRes.status, 200);
    const arHtml = await arRes.text();
    assert.ok(arHtml.includes('<html lang="ar-AE" dir="rtl"'));
    assert.ok(arHtml.includes("ضريبة القيمة المضافة"));

    const calcRes = await fetch(`${baseUrl}/resources/uae-vat-calculator/`);
    assert.equal(calcRes.status, 200);
    const calcHtml = await calcRes.text();
    assert.ok(calcHtml.includes('"@type":"WebApplication"'));

    const missingEn = await fetch(`${baseUrl}/does-not-exist-anywhere/`);
    assert.equal(missingEn.status, 404);
    const missingHtml = await missingEn.text();
    assert.ok(missingHtml.includes("404"));
    assert.ok(missingHtml.includes("noindex"));

    const missingAr = await fetch(`${baseUrl}/ar/unknown-page/`);
    assert.equal(missingAr.status, 404);
    const missingArHtml = await missingAr.text();
    assert.ok(missingArHtml.includes('dir="rtl"'));
    assert.ok(missingArHtml.includes("noindex"));

    const robotsRes = await fetch(`${baseUrl}/robots.txt`);
    assert.equal(robotsRes.status, 200);
    const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
    assert.equal(sitemapRes.status, 200);
  } finally {
    server.close();
  }
});
