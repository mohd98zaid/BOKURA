import fs from "node:fs/promises";
import path from "node:path";

const distDir = path.resolve(import.meta.dirname, "../../artifacts/bokura-landing/dist/public");
const siteUrl = (process.env.SITE_URL || "").replace(/\/+$/, "");

async function main() {
  const sitemapPath = path.join(distDir, "sitemap.xml");
  const robotsPath = path.join(distDir, "robots.txt");
  const llmsPath = path.join(distDir, "llms.txt");

  const [sitemap, robots, llms] = await Promise.all([
    fs.readFile(sitemapPath, "utf8"),
    fs.readFile(robotsPath, "utf8"),
    fs.readFile(llmsPath, "utf8"),
  ]);

  const errors = [];

  if (!sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>') || !sitemap.includes("<urlset")) {
    errors.push("sitemap.xml missing XML declaration or <urlset>");
  }
  if (/<changefreq>|<priority>|<image:title>|<image:caption>|<image:geo_location>/i.test(sitemap)) {
    errors.push("sitemap.xml contains deprecated tags (<changefreq>, <priority>, or deprecated image tags)");
  }

  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (locs.length === 0) {
    errors.push("sitemap.xml contains 0 <loc> entries");
  }

  const uniqueLocs = new Set(locs);
  if (uniqueLocs.size !== locs.length) {
    errors.push("sitemap.xml contains duplicate <loc> entries");
  }

  for (const loc of locs) {
    if (siteUrl && !loc.startsWith(siteUrl)) {
      errors.push(`sitemap.xml <loc> origin mismatch: ${loc}`);
    }
    if (loc.includes("#") || loc.includes("?")) {
      errors.push(`sitemap.xml contains fragment or query parameter: ${loc}`);
    }
    const relPath = loc.replace(/^https?:\/\/[^/]+/, "");
    const targetFile =
      relPath === "/"
        ? path.join(distDir, "index.html")
        : path.join(distDir, relPath.replace(/^\/+|\/+$/g, ""), "index.html");
    try {
      await fs.access(targetFile);
    } catch {
      errors.push(`sitemap.xml URL missing static file in build: ${loc}`);
    }
  }

  const lastmods = [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]);
  if (lastmods.length !== locs.length) {
    errors.push("Every <url> in sitemap.xml must include a <lastmod>");
  }
  for (const lm of lastmods) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(lm)) {
      errors.push(`Invalid W3C <lastmod> date: ${lm}`);
    }
  }

  if (process.env.ALLOW_PREVIEW_BUILD !== "true") {
    if (!robots.includes("Sitemap:") || (siteUrl && !robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`))) {
      errors.push("robots.txt missing production Sitemap directive");
    }
    if (/Crawl-delay/i.test(robots)) {
      errors.push("robots.txt should not throttle crawlers with Crawl-delay");
    }
  }

  if (!llms.includes("BOKURA Accounting and Bookkeeping L.L.C") || /971555660189/.test(llms)) {
    errors.push("llms.txt missing legal entity name or contains placeholder data");
  }

  if (errors.length > 0) {
    console.error(`[seo:sitemap] FAILED with ${errors.length} error(s):`);
    for (const err of errors) console.error(`  - ${err}`);
    process.exit(1);
  }

  console.log(`[seo:sitemap] PASS — Validated sitemap.xml (${locs.length} URLs), robots.txt, and llms.txt.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
