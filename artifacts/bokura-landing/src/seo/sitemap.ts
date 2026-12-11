import { buildCanonicalUrl, type SiteConfig } from "@/config/site";
import { getPublishedRoutes } from "./routes";
import { buildHreflangLinks } from "./hreflang";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function generateSitemapXml(site: SiteConfig): string {
  const origin = site.siteUrl.replace(/\/+$/, "");
  const routes = getPublishedRoutes();

  const urlBlocks = routes.map((route) => {
    const loc = buildCanonicalUrl(origin, route.path);
    const alternates = buildHreflangLinks(route, origin);
    const altLines = alternates
      .map(
        (alt) =>
          `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`,
      )
      .join("\n");

    const imageBlock =
      route.kind === "home"
        ? `\n    <image:image>\n      <image:loc>${escapeXml(`${origin}/opengraph.jpg`)}</image:loc>\n    </image:image>`
        : "";

    return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${escapeXml(route.lastmod)}</lastmod>
${altLines}${imageBlock}
  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlBlocks.join("\n")}
</urlset>
`;
}
