import { buildCanonicalUrl } from "@/config/site";
import type { RouteDefinition } from "./routes";

export interface HreflangLink {
  hreflang: "en-AE" | "ar-AE" | "x-default";
  href: string;
}

export function buildHreflangLinks(route: RouteDefinition, siteUrl: string): HreflangLink[] {
  if (!route.indexable) return [];

  const enUrl = buildCanonicalUrl(siteUrl, route.englishPath);
  const arPath = route.lang === "en" ? route.alternatePath : route.path;
  const arUrl = buildCanonicalUrl(siteUrl, arPath);

  return [
    { hreflang: "en-AE", href: enUrl },
    { hreflang: "ar-AE", href: arUrl },
    { hreflang: "x-default", href: enUrl },
  ];
}
