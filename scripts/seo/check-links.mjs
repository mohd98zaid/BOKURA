import fs from "node:fs/promises";
import path from "node:path";

const distDir = path.resolve(import.meta.dirname, "../../artifacts/bokura-landing/dist/public");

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

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function resolveInternalTarget(href) {
  const clean = href.split("#")[0]?.split("?")[0] || "/";
  if (!clean || clean === "/") {
    return (await exists(path.join(distDir, "index.html"))) ? "/" : null;
  }
  const normalized = clean.endsWith("/") ? clean : `${clean}/`;
  const dirIndex = path.join(distDir, normalized.replace(/^\/+/, ""), "index.html");
  if (await exists(dirIndex)) return normalized;

  const directFile = path.join(distDir, clean.replace(/^\/+/, ""));
  if (await exists(directFile)) return clean;
  return null;
}

async function main() {
  const htmlFiles = await collectHtmlFiles(distDir);
  const graph = new Map();
  const brokenLinks = [];

  for (const filePath of htmlFiles) {
    const rel = path.relative(distDir, filePath).replace(/\\/g, "/");
    if (rel.startsWith("google")) continue;
    const route = filePathToRoute(filePath);
    const html = await fs.readFile(filePath, "utf8");

    const hrefs = [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)].map((m) => m[1]);
    const targets = new Set();

    for (const href of hrefs) {
      if (
        href.startsWith("http://") ||
        href.startsWith("https://") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("#")
      ) {
        continue;
      }
      if (!href.startsWith("/")) continue;

      const resolved = await resolveInternalTarget(href);
      if (!resolved) {
        brokenLinks.push(`${route} -> ${href}`);
      } else {
        targets.add(resolved);
      }
    }
    graph.set(route, [...targets]);
  }

  const bfsDepth = (start) => {
    const depthMap = new Map([[start, 0]]);
    const queue = [start];
    while (queue.length > 0) {
      const current = queue.shift();
      const currentDepth = depthMap.get(current);
      for (const next of graph.get(current) ?? []) {
        if (!depthMap.has(next)) {
          depthMap.set(next, currentDepth + 1);
          queue.push(next);
        }
      }
    }
    return depthMap;
  };

  // BFS from "/" and "/ar/" to check orphan pages & crawl depth in both editions
  const enDepth = bfsDepth("/");
  const arDepth = bfsDepth("/ar/");

  const orphans = [];
  const tooDeep = [];
  for (const route of graph.keys()) {
    if (route === "/404/" || route === "/ar/404/") continue;
    const isAr = route === "/ar/" || route.startsWith("/ar/");
    const activeDepth = isAr ? arDepth : enDepth;
    const rootLabel = isAr ? "/ar/" : "/";

    if (!enDepth.has(route) || !activeDepth.has(route)) {
      orphans.push(route);
    } else if (activeDepth.get(route) > 3) {
      tooDeep.push(`${route} (depth=${activeDepth.get(route)} from ${rootLabel})`);
    }
  }

  if (brokenLinks.length > 0 || orphans.length > 0 || tooDeep.length > 0) {
    if (brokenLinks.length > 0) {
      console.error(`[seo:links] Broken internal links (${brokenLinks.length}):`);
      for (const b of brokenLinks) console.error(`  - ${b}`);
    }
    if (orphans.length > 0) {
      console.error(`[seo:links] Orphan pages unreachable from root (${orphans.length}):`);
      for (const o of orphans) console.error(`  - ${o}`);
    }
    if (tooDeep.length > 0) {
      console.error(`[seo:links] Pages deeper than 3 clicks (${tooDeep.length}):`);
      for (const d of tooDeep) console.error(`  - ${d}`);
    }
    process.exit(1);
  }

  console.log(
    `[seo:links] PASS — Checked ${graph.size} pages: 0 broken links, 0 orphan pages, all EN/AR pages <= 3 clicks from their roots.`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
