import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const pkgRoot = path.resolve(import.meta.dirname, "..");
const publicDir = path.join(pkgRoot, "dist", "public");
const serverEntryPath = path.join(pkgRoot, "dist", "server", "entry-server.js");
const templatePath = path.join(publicDir, "index.html");

async function main() {
  const template = await fs.readFile(templatePath, "utf8");
  const serverModule = await import(pathToFileURL(serverEntryPath).href);

  const siteConfig = serverModule.getSiteConfig({ requireStrictUrl: true });
  const routes = serverModule.getPublishedRoutes();

  const applyTemplate = (rendered) =>
    template
      .replace('<html lang="en-AE" dir="ltr" class="dark">', `<html ${rendered.htmlAttrs}>`)
      .replace("<!--SSR_HEAD-->", rendered.headTags)
      .replace("<!--SSR_OUTLET-->", rendered.html);

  for (const route of routes) {
    const rendered = serverModule.renderRoute(route.path, siteConfig);
    const fullHtml = applyTemplate(rendered);

    const relativeDir = route.path === "/" ? "" : route.path.replace(/^\/+|\/+$/g, "");
    const outDir = relativeDir ? path.join(publicDir, relativeDir) : publicDir;
    await fs.mkdir(outDir, { recursive: true });
    await fs.writeFile(path.join(outDir, "index.html"), fullHtml, "utf8");
  }

  // Genuine 404 pages (noindex)
  const notFoundEn = serverModule.renderRoute("/404-not-found/", siteConfig);
  await fs.writeFile(path.join(publicDir, "404.html"), applyTemplate(notFoundEn), "utf8");

  const notFoundAr = serverModule.renderRoute("/ar/404-not-found/", siteConfig);
  const ar404Dir = path.join(publicDir, "ar", "404");
  await fs.mkdir(ar404Dir, { recursive: true });
  await fs.writeFile(path.join(ar404Dir, "index.html"), applyTemplate(notFoundAr), "utf8");

  // Generated SEO discovery files from single source of truth
  const sitemapXml = serverModule.generateSitemapXml(siteConfig);
  await fs.writeFile(path.join(publicDir, "sitemap.xml"), sitemapXml, "utf8");

  const robotsTxt = serverModule.generateRobotsTxt(siteConfig);
  await fs.writeFile(path.join(publicDir, "robots.txt"), robotsTxt, "utf8");

  const llmsTxt = serverModule.generateLlmsTxt(siteConfig);
  await fs.writeFile(path.join(publicDir, "llms.txt"), llmsTxt, "utf8");

  if (siteConfig.analytics.indexNowKey) {
    await fs.writeFile(
      path.join(publicDir, `${siteConfig.analytics.indexNowKey}.txt`),
      siteConfig.analytics.indexNowKey,
      "utf8",
    );
  }

  console.log(
    `[prerender] Generated ${routes.length} static HTML routes + 404.html + sitemap.xml + robots.txt + llms.txt for ${siteConfig.siteUrl} (indexable=${siteConfig.isIndexable})`,
  );
}

main().catch((err) => {
  console.error("[prerender] Failed:", err);
  process.exit(1);
});
