import { renderToString } from "react-dom/server";
import App from "./App";
import { detectLangFromPath, getSiteConfig, type SiteConfig } from "@/config/site";
import { getBusinessConfig } from "@/config/business";
import { findRouteByPath, getNotFoundRoute, getPublishedRoutes, type RouteDefinition } from "@/seo/routes";
import { buildPageMetadata, renderHeadTags } from "@/seo/metadata";
import { buildPageSchemaGraph } from "@/seo/schema";
import { generateSitemapXml } from "@/seo/sitemap";
import { generateRobotsTxt } from "@/seo/robots";
import { generateLlmsTxt } from "@/seo/llms";
import { translations } from "@/i18n/translations";
import { extendedFaqs } from "@/content/pages";
import { getServiceBySlug } from "@/content/services";
import { getIndustryBySlug } from "@/content/industries";
import { getLocationBySlug } from "@/content/locations";
import { getResourceBySlug } from "@/content/resources";
import type { FAQItem } from "@/content/types";

function getVisibleFaqsForRoute(route: RouteDefinition): FAQItem[] | undefined {
  if (route.kind === "home") {
    return translations[route.lang].faq.items;
  }
  if (route.kind === "faq") {
    return [...translations[route.lang].faq.items, ...extendedFaqs[route.lang]];
  }
  if (route.kind === "service" && route.slug) {
    return getServiceBySlug(route.slug)?.content[route.lang].faqs;
  }
  if (route.kind === "industry" && route.slug) {
    return getIndustryBySlug(route.slug)?.content[route.lang].faqs;
  }
  if (route.kind === "location" && route.slug) {
    return getLocationBySlug(route.slug)?.content[route.lang].faqs;
  }
  if (route.kind === "resource" && route.slug) {
    return getResourceBySlug(route.slug)?.content[route.lang].faqs;
  }
  return undefined;
}

export interface RenderedRouteOutput {
  html: string;
  headTags: string;
  htmlAttrs: string;
  statusCode: number;
  route: RouteDefinition;
}

export function renderRoute(pathname: string, overrideSiteConfig?: SiteConfig): RenderedRouteOutput {
  const site = overrideSiteConfig ?? getSiteConfig();
  const business = getBusinessConfig();
  const lang = detectLangFromPath(pathname);
  const matched = findRouteByPath(pathname);
  const route = matched ?? getNotFoundRoute(lang);
  const statusCode = matched ? 200 : 404;

  const meta = buildPageMetadata(route, site);
  const visibleFaqs = getVisibleFaqsForRoute(route);
  const schemaGraph = buildPageSchemaGraph({
    route,
    site,
    business,
    visibleFaqs,
  });
  const headTags = renderHeadTags(meta, schemaGraph);
  const htmlAttrs = `lang="${meta.langAttr}" dir="${meta.dirAttr}" class="dark"`;
  const html = renderToString(<App ssrPath={route.path} />);

  return {
    html,
    headTags,
    htmlAttrs,
    statusCode,
    route,
  };
}

export { getPublishedRoutes, generateSitemapXml, generateRobotsTxt, generateLlmsTxt, getSiteConfig };
