import fs from "node:fs/promises";
import path from "node:path";

const distDir = path.resolve(import.meta.dirname, "../../artifacts/bokura-landing/dist/public");
const siteUrl = (process.env.SITE_URL || "").replace(/\/+$/, "");

async function collectHtmlFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectHtmlFiles(full)));
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      files.push(full);
    }
  }
  return files;
}

async function main() {
  const htmlFiles = await collectHtmlFiles(distDir);
  const errors = [];
  let totalBlocks = 0;

  for (const filePath of htmlFiles) {
    const rel = path.relative(distDir, filePath).replace(/\\/g, "/");
    if (rel.startsWith("google")) continue;
    const html = await fs.readFile(filePath, "utf8");
    const isAr = rel === "ar/index.html" || rel.startsWith("ar/");
    const expectedLang = isAr ? "ar-AE" : "en-AE";

    const matches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    if (matches.length === 0) {
      errors.push(`${rel}: Missing JSON-LD structured data`);
      continue;
    }

    for (const m of matches) {
      totalBlocks++;
      let parsed;
      try {
        parsed = JSON.parse(m[1]);
      } catch (err) {
        errors.push(`${rel}: Invalid JSON-LD syntax: ${err.message}`);
        continue;
      }

      if (parsed["@context"] !== "https://schema.org") {
        errors.push(`${rel}: JSON-LD missing @context="https://schema.org"`);
      }

      const graph = Array.isArray(parsed["@graph"]) ? parsed["@graph"] : [parsed];
      const faqNodes = graph.filter((n) => n["@type"] === "FAQPage");
      if (faqNodes.length > 1) {
        errors.push(`${rel}: Duplicate FAQPage nodes found (${faqNodes.length})`);
      }

      for (const node of graph) {
        const types = Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]];
        if (types.includes("AggregateRating") || "aggregateRating" in node) {
          errors.push(`${rel}: Forbidden unverified aggregateRating present`);
        }
        if (node["@type"] === "WebPage" || node["@type"] === "AboutPage" || node["@type"] === "ContactPage" || node["@type"] === "CollectionPage") {
          if (node.inLanguage !== expectedLang) {
            errors.push(`${rel}: WebPage inLanguage "${node.inLanguage}" !== "${expectedLang}"`);
          }
        }
        if (node["@type"] === "FAQPage" && node.inLanguage !== expectedLang) {
          errors.push(`${rel}: FAQPage inLanguage "${node.inLanguage}" !== "${expectedLang}"`);
        }
        if (node["@type"] === "BreadcrumbList") {
          for (const item of node.itemListElement || []) {
            if (typeof item.item === "string" && item.item.includes("#")) {
              errors.push(`${rel}: BreadcrumbList item uses fragment URL (${item.item})`);
            }
          }
        }
      }

      const serialized = JSON.stringify(parsed);
      if (siteUrl && !serialized.includes(`${siteUrl}/#business`)) {
        errors.push(`${rel}: Missing authoritative ${siteUrl}/#business entity reference`);
      }
      if (/00000|971555660189|TollFree/.test(serialized)) {
        errors.push(`${rel}: Placeholder data detected inside JSON-LD`);
      }
    }
  }

  if (errors.length > 0) {
    console.error(`[seo:schema] FAILED with ${errors.length} error(s):`);
    for (const err of errors) console.error(`  - ${err}`);
    process.exit(1);
  }

  console.log(`[seo:schema] PASS — Validated ${totalBlocks} JSON-LD graphs across ${htmlFiles.length} HTML files.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
