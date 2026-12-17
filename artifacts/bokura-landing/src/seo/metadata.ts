import { buildCanonicalUrl, getLocaleForLang, type SiteConfig } from "@/config/site";
import type { RouteDefinition } from "./routes";
import { buildHreflangLinks, type HreflangLink } from "./hreflang";

export interface PageMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  robots: string;
  langAttr: "en-AE" | "ar-AE";
  dirAttr: "ltr" | "rtl";
  hreflangLinks: HreflangLink[];
  og: {
    type: "website" | "article";
    siteName: string;
    url: string;
    title: string;
    description: string;
    image: string;
    imageWidth: number;
    imageHeight: number;
    imageAlt: string;
    locale: "en_AE" | "ar_AE";
    alternateLocale: "en_AE" | "ar_AE";
  };
  twitter: {
    card: "summary_large_image";
    title: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  verification: {
    google?: string;
    bing?: string;
  };
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function buildPageMetadata(route: RouteDefinition, site: SiteConfig): PageMetadata {
  const canonicalUrl = buildCanonicalUrl(site.siteUrl, route.path);
  const shouldIndex = site.isIndexable && route.indexable && route.status === "published";
  const robots = shouldIndex
    ? "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
    : "noindex, nofollow";

  const langAttr = getLocaleForLang(route.lang);
  const dirAttr = route.lang === "ar" ? "rtl" : "ltr";
  const ogImage = `${site.siteUrl.replace(/\/+$/, "")}/opengraph.jpg`;
  const ogImageAlt =
    route.lang === "ar"
      ? "بوكورا للمحاسبة ومسك الدفاتر ذ.م.م — ديرة، دبي، الإمارات"
      : "BOKURA Accounting and Bookkeeping L.L.C — Deira, Dubai, UAE";

  return {
    title: route.title,
    description: route.description,
    canonicalUrl,
    robots,
    langAttr,
    dirAttr,
    hreflangLinks: shouldIndex ? buildHreflangLinks(route, site.siteUrl) : [],
    og: {
      type: route.ogType,
      siteName: "BOKURA Accounting and Bookkeeping L.L.C",
      url: canonicalUrl,
      title: route.title,
      description: route.description,
      image: ogImage,
      imageWidth: 1280,
      imageHeight: 720,
      imageAlt: ogImageAlt,
      locale: route.lang === "ar" ? "ar_AE" : "en_AE",
      alternateLocale: route.lang === "ar" ? "en_AE" : "ar_AE",
    },
    twitter: {
      card: "summary_large_image",
      title: route.title,
      description: route.description,
      image: ogImage,
      imageAlt: ogImageAlt,
    },
    verification: site.verification,
  };
}

export function renderHeadTags(meta: PageMetadata, jsonLdGraph: Record<string, unknown>): string {
  const lines: string[] = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="robots" content="${escapeHtml(meta.robots)}" />`,
    `<link rel="canonical" href="${escapeHtml(meta.canonicalUrl)}" />`,
  ];

  for (const link of meta.hreflangLinks) {
    lines.push(
      `<link rel="alternate" hreflang="${escapeHtml(link.hreflang)}" href="${escapeHtml(link.href)}" />`,
    );
  }

  if (meta.verification.google) {
    lines.push(`<meta name="google-site-verification" content="${escapeHtml(meta.verification.google)}" />`);
  }
  if (meta.verification.bing) {
    lines.push(`<meta name="msvalidate.01" content="${escapeHtml(meta.verification.bing)}" />`);
  }

  lines.push(
    `<meta property="og:type" content="${escapeHtml(meta.og.type)}" />`,
    `<meta property="og:site_name" content="${escapeHtml(meta.og.siteName)}" />`,
    `<meta property="og:url" content="${escapeHtml(meta.og.url)}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.og.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.og.description)}" />`,
    `<meta property="og:image" content="${escapeHtml(meta.og.image)}" />`,
    `<meta property="og:image:width" content="${meta.og.imageWidth}" />`,
    `<meta property="og:image:height" content="${meta.og.imageHeight}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(meta.og.imageAlt)}" />`,
    `<meta property="og:locale" content="${escapeHtml(meta.og.locale)}" />`,
    `<meta property="og:locale:alternate" content="${escapeHtml(meta.og.alternateLocale)}" />`,
    `<meta name="twitter:card" content="${escapeHtml(meta.twitter.card)}" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.twitter.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.twitter.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(meta.twitter.image)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(meta.twitter.imageAlt)}" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLdGraph).replace(/<\//g, "<\\/")}</script>`,
  );

  return lines.join("\n  ");
}

export function applyClientMetadata(meta: PageMetadata): void {
  if (typeof document === "undefined") return;
  document.documentElement.lang = meta.langAttr;
  document.documentElement.dir = meta.dirAttr;
  document.title = meta.title;

  const setMeta = (selector: string, attrName: string, attrVal: string, content: string) => {
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attrName, attrVal);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  };

  setMeta('meta[name="description"]', "name", "description", meta.description);
  setMeta('meta[name="robots"]', "name", "robots", meta.robots);
  setMeta('meta[property="og:type"]', "property", "og:type", meta.og.type);
  setMeta('meta[property="og:title"]', "property", "og:title", meta.og.title);
  setMeta('meta[property="og:description"]', "property", "og:description", meta.og.description);
  setMeta('meta[property="og:url"]', "property", "og:url", meta.og.url);
  setMeta('meta[property="og:locale"]', "property", "og:locale", meta.og.locale);
  setMeta('meta[property="og:locale:alternate"]', "property", "og:locale:alternate", meta.og.alternateLocale);
  setMeta('meta[name="twitter:title"]', "name", "twitter:title", meta.twitter.title);
  setMeta('meta[name="twitter:description"]', "name", "twitter:description", meta.twitter.description);

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", meta.canonicalUrl);

  for (const existing of document.head.querySelectorAll('link[rel="alternate"][hreflang]')) {
    existing.remove();
  }
  for (const alt of meta.hreflangLinks) {
    const link = document.createElement("link");
    link.setAttribute("rel", "alternate");
    link.setAttribute("hreflang", alt.hreflang);
    link.setAttribute("href", alt.href);
    document.head.appendChild(link);
  }
}
