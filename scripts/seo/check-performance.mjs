import fs from "node:fs/promises";
import path from "node:path";
import zlib from "node:zlib";

const distDir = path.resolve(import.meta.dirname, "../../artifacts/bokura-landing/dist/public");

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (entry.isFile()) {
      files.push(full);
    }
  }
  return files;
}

async function main() {
  const files = await walk(distDir);
  const errors = [];
  const assetSummary = [];

  for (const filePath of files) {
    const rel = path.relative(distDir, filePath).replace(/\\/g, "/");
    const buf = await fs.readFile(filePath);
    const bytes = buf.length;

    if (/\.(png|jpg|jpeg|webp|ico|svg)$/i.test(rel)) {
      assetSummary.push({ file: rel, bytes });
      if (bytes > 150 * 1024) {
        errors.push(`Oversized image asset (${bytes} bytes > 150 KB): ${rel}`);
      }
      if (rel === "bokura-logo-navbar.webp" && bytes > 30 * 1024) {
        errors.push(`Navbar logo exceeds 30 KB target (${bytes} bytes): ${rel}`);
      }
    }

    if (/^assets\/.+\.(js|css)$/i.test(rel)) {
      const gzipBytes = zlib.gzipSync(buf).length;
      assetSummary.push({ file: rel, bytes, gzipBytes });
      if (/^assets\/index-.*\.js$/i.test(rel) && gzipBytes > 160 * 1024) {
        errors.push(`Main JS entry chunk exceeds 160 KB gzip (${gzipBytes} bytes): ${rel}`);
      }
    }
  }

  // Verify Three.js is NOT referenced by <script> preload/module in static index.html
  const indexHtml = await fs.readFile(path.join(distDir, "index.html"), "utf8");
  if (/three-[a-zA-Z0-9_-]+\.js/.test(indexHtml)) {
    errors.push("index.html eagerly loads Three.js chunk in initial <head>/<body>");
  }

  console.log("[seo:performance] Asset & Bundle Summary:");
  for (const item of assetSummary.sort((a, b) => b.bytes - a.bytes)) {
    const gz = item.gzipBytes ? ` (gzip: ${(item.gzipBytes / 1024).toFixed(2)} KB)` : "";
    console.log(`  - ${item.file}: ${(item.bytes / 1024).toFixed(2)} KB${gz}`);
  }

  if (errors.length > 0) {
    console.error(`[seo:performance] FAILED with ${errors.length} error(s):`);
    for (const err of errors) console.error(`  - ${err}`);
    process.exit(1);
  }

  console.log("[seo:performance] PASS — All image and bundle budgets met.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
