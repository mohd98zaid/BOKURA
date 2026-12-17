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

function filePathToRoute(filePath) {
  const rel = path.relative(distDir, filePath).replace(/\\/g, "/");
  if (rel === "index.html") return "/";
  if (rel === "404.html") return "/404/";
  if (rel.endsWith("/index.html")) return `/${rel.slice(0, -"index.html".length)}`;
  return `/${rel}`;
}

function extractTag(html, regex) {
  const m = html.match(regex);
  return m ? m[1].trim() : null;
}

async function main() {
  const htmlFiles = await collectHtmlFiles(distDir);
  if (htmlFiles.length === 0) {
    throw new Error(`No HTML files found in ${distDir}. Run build first.`);
  }

  const errors = [];
  const seenTitles = new Map();
  const seenDescriptions = new Map();
  const routeSet = new Set(htmlFiles.map(filePathToRoute));

  for (const filePath of htmlFiles) {
    const rel = path.relative(distDir, filePath).replace(/\\/g, "/");
    if (rel.startsWith("google")) continue; // verification html file

    const html = await fs.readFile(filePath, "utf8");
    const routePath = filePathToRoute(filePath);
    const is404 = routePath === "/404/" || routePath === "/ar/404/";

    // 1. Non-empty SSR body inside <div id="root">
    const rootIdx = html.indexOf('<div id="root">');
    const bodyEndIdx = html.lastIndexOf("</body>");
    const rootSlice =
      rootIdx !== -1 && bodyEndIdx !== -1 ? html.slice(rootIdx + '<div id="root">'.length, bodyEndIdx) : "";
    if (rootSlice.trim().length < 200 || !/<h1[\s>]/i.test(rootSlice)) {
      errors.push(`${routePath}: Empty or insufficient SSR HTML inside #root`);
    }

    // 2. Check no forbidden opacity:0 SSR trap
    if (/style="[^"]*opacity:\s*0(?:\s*;|\s*")/i.test(html)) {
      errors.push(`${routePath}: Found inline opacity:0 in server-rendered HTML`);
    }

    // 3. Language and direction
    const expectedLang = routePath === "/ar/" || routePath.startsWith("/ar/") ? "ar-AE" : "en-AE";
    const expectedDir = expectedLang === "ar-AE" ? "rtl" : "ltr";
    if (!new RegExp(`<html[^>]*lang="${expectedLang}"`, "i").test(html)) {
      errors.push(`${routePath}: Missing lang="${expectedLang}" on <html>`);
    }
    if (!new RegExp(`<html[^>]*dir="${expectedDir}"`, "i").test(html)) {
      errors.push(`${routePath}: Missing dir="${expectedDir}" on <html>`);
    }

    // 4. Title & Description
    const decodeEntities = (s) =>
      s
        .replaceAll("&amp;", "&")
        .replaceAll("&lt;", "<")
        .replaceAll("&gt;", ">")
        .replaceAll("&quot;", '"')
        .replaceAll("&#39;", "'");
    const rawTitle = extractTag(html, /<title>([^<]+)<\/title>/i);
    const rawDescription = extractTag(html, /<meta\s+name="description"\s+content="([^"]*)"/i);
    const title = rawTitle ? decodeEntities(rawTitle) : null;
    const description = rawDescription ? decodeEntities(rawDescription) : null;
    if (!title) errors.push(`${routePath}: Missing <title>`);
    if (!description) errors.push(`${routePath}: Missing meta description`);
    if (!is404 && title && title.length > 65) {
      errors.push(`${routePath}: <title> exceeds 65 characters (${title.length})`);
    }
    if (!is404 && description && description.length > 165) {
      errors.push(`${routePath}: Meta description exceeds 165 characters (${description.length})`);
    }

    // 5. Canonical
    const canonicalMatches = [...html.matchAll(/<link\s+rel="canonical"\s+href="([^"]+)"/gi)];
    if (canonicalMatches.length !== 1) {
      errors.push(`${routePath}: Expected exactly 1 canonical tag, found ${canonicalMatches.length}`);
    } else if (siteUrl && !is404) {
      const expectedCanonical = `${siteUrl}${routePath}`;
      if (canonicalMatches[0][1] !== expectedCanonical) {
        errors.push(`${routePath}: Canonical mismatch (${canonicalMatches[0][1]} !== ${expectedCanonical})`);
      }
    }

    // 6. H1 count
    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
    if (h1Count !== 1) {
      errors.push(`${routePath}: Expected exactly 1 <h1>, found ${h1Count}`);
    }

    // 7. Robots directive
    const robots = extractTag(html, /<meta\s+name="robots"\s+content="([^"]*)"/i) || "";
    if (is404) {
      if (!robots.includes("noindex")) {
        errors.push(`${routePath}: 404 page must declare noindex`);
      }
    } else {
      if (process.env.ALLOW_PREVIEW_BUILD !== "true" && robots.includes("noindex")) {
        errors.push(`${routePath}: Production indexable page accidentally contains noindex`);
      }
      if (title) {
        if (seenTitles.has(title)) {
          errors.push(`${routePath}: Duplicate <title> also on ${seenTitles.get(title)} ("${title}")`);
        }
        seenTitles.set(title, routePath);
      }
      if (description) {
        if (seenDescriptions.has(description)) {
          errors.push(`${routePath}: Duplicate meta description also on ${seenDescriptions.get(description)}`);
        }
        seenDescriptions.set(description, routePath);
      }

      // 8. Reciprocal hreflang check
      const altMatches = [
        ...html.matchAll(/<link\s+rel="alternate"\s+hreflang="([^"]+)"\s+href="([^"]+)"/gi),
      ];
      const hreflangs = new Map(altMatches.map((m) => [m[1], m[2]]));
      for (const reqLang of ["en-AE", "ar-AE", "x-default"]) {
        const href = hreflangs.get(reqLang);
        if (!href) {
          errors.push(`${routePath}: Missing hreflang="${reqLang}"`);
        } else if (siteUrl) {
          const targetPath = href.replace(siteUrl, "");
          if (!routeSet.has(targetPath)) {
            errors.push(`${routePath}: hreflang="${reqLang}" target ${targetPath} not found in build`);
          }
        }
      }
    }

    // 9. Forbidden legacy tags & placeholder data
    if (/<meta\s+name="keywords"/i.test(html)) {
      errors.push(`${routePath}: Legacy <meta name="keywords"> present`);
    }
    if (/<meta\s+name="revisit-after"/i.test(html)) {
      errors.push(`${routePath}: Legacy <meta name="revisit-after"> present`);
    }
    if (/replit\.app|AggregateRating/i.test(html)) {
      errors.push(`${routePath}: Found legacy staging origin or unsupported AggregateRating in rendered HTML`);
    }
    if (/uae-accounting-record-retention-draft/i.test(html)) {
      errors.push(`${routePath}: Unpublished draft leaked into rendered HTML`);
    }

    // 10. Images alt + dimensions
    const imgTags = [...html.matchAll(/<img\b[^>]*>/gi)];
    for (const [tag] of imgTags) {
      if (!/alt="[^"]+"/i.test(tag)) {
        errors.push(`${routePath}: <img> missing non-empty alt text: ${tag}`);
      }
      if (!/width="/i.test(tag) || !/height="/i.test(tag)) {
        errors.push(`${routePath}: <img> missing explicit width/height: ${tag}`);
      }
    }
  }

  if (errors.length > 0) {
    console.error(`[seo:validate] FAILED with ${errors.length} error(s):`);
    for (const err of errors) console.error(`  - ${err}`);
    process.exit(1);
  }

  console.log(`[seo:validate] PASS — Validated ${htmlFiles.length} HTML files (${seenTitles.size} unique indexable pages).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
