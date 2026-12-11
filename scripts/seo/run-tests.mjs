import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { calculateUaeVat } from "../../artifacts/bokura-landing/src/lib/vatCalculator.ts";
import { validateSiteUrl, normalizeRoutePath } from "../../artifacts/bokura-landing/src/config/site.ts";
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
