import { buildCanonicalUrl, getLocaleForLang, type SiteConfig } from "@/config/site";
import type { BusinessConfig } from "@/config/business";
import type { FAQItem } from "@/content/types";
import { getServiceBySlug, PUBLISHED_SERVICES } from "@/content/services";
import { getResourceBySlug } from "@/content/resources";
import type { RouteDefinition } from "./routes";

export function buildPageSchemaGraph(params: {
  route: RouteDefinition;
  site: SiteConfig;
  business: BusinessConfig;
  visibleFaqs?: FAQItem[];
}): Record<string, unknown> {
  const { route, site, business, visibleFaqs } = params;
  const origin = site.siteUrl.replace(/\/+$/, "");
  const businessId = `${origin}/#business`;
  const websiteId = `${origin}/#website`;
  const canonicalUrl = buildCanonicalUrl(origin, route.path);
  const webpageId = `${canonicalUrl}#webpage`;
  const logoId = `${origin}/#logo`;
  const locale = getLocaleForLang(route.lang);

  const address: Record<string, unknown> = {
    "@type": "PostalAddress",
    addressLocality: business.location.city,
    addressRegion: business.location.city,
    addressCountry: business.location.countryCode,
  };
  if (business.contact.streetAddress) {
    address.streetAddress = `${business.contact.streetAddress}, ${business.location.district}`;
  } else {
    address.streetAddress = business.location.district;
  }
  if (business.contact.postalCode) {
    address.postalCode = business.contact.postalCode;
  }

  const businessNode: Record<string, unknown> = {
    "@type": ["AccountingService", "LocalBusiness", "Organization"],
    "@id": businessId,
    name: business.legalName,
    legalName: business.legalName,
    alternateName: [business.brandName, business.arabicLegalName],
    url: `${origin}/`,
    logo: {
      "@type": "ImageObject",
      "@id": logoId,
      url: `${origin}/bokura-logo.png`,
      width: 512,
      height: 512,
    },
    image: `${origin}/opengraph.jpg`,
    description:
      route.lang === "ar"
        ? "بوكورا للمحاسبة ومسك الدفاتر ذ.م.م — خدمات المحاسبة ومسك الدفاتر وضريبة القيمة المضافة وضريبة الشركات والرواتب والتقارير المالية في ديرة، دبي والإمارات."
        : "BOKURA Accounting and Bookkeeping L.L.C is an accounting and bookkeeping service provider based in Deira, Dubai, offering bookkeeping, VAT filing, Corporate Tax, WPS payroll, and financial reporting services for UAE businesses.",
    address,
    areaServed: [
      { "@type": "AdministrativeArea", name: "Deira, Dubai" },
      { "@type": "City", name: "Dubai" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    knowsLanguage: ["en", "ar"],
    knowsAbout: [
      "Accounting and Bookkeeping",
      "UAE VAT Compliance",
      "UAE Corporate Tax",
      "Financial Reporting",
      "Wages Protection System (WPS) Payroll",
      "Inventory Cost Management",
    ],
  };

  if (business.contact.phone) {
    businessNode.telephone = business.contact.phone;
  }
  if (business.contact.email) {
    businessNode.email = business.contact.email;
  }
  if (business.contact.googleMapsUrl) {
    businessNode.hasMap = business.contact.googleMapsUrl;
  }
  if (business.contact.openingHoursSchema && business.contact.openingHoursSchema.length > 0) {
    businessNode.openingHours = business.contact.openingHoursSchema;
  }
  if (business.socialProfiles.length > 0) {
    businessNode.sameAs = business.socialProfiles;
  }

  if (route.kind === "home" || route.kind === "services-hub") {
    businessNode.hasOfferCatalog = {
      "@type": "OfferCatalog",
      name:
        route.lang === "ar"
          ? "خدمات المحاسبة والضرائب — بوكورا الإمارات"
          : "Accounting & Financial Services — UAE",
      itemListElement: PUBLISHED_SERVICES.map((svc) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: svc.content[route.lang].name,
          description: svc.content[route.lang].shortDesc,
          url: buildCanonicalUrl(
            origin,
            route.lang === "ar" ? `/ar/services/${svc.slug}/` : `/services/${svc.slug}/`,
          ),
          provider: { "@id": businessId },
        },
      })),
    };
  }

  const websiteNode: Record<string, unknown> = {
    "@type": "WebSite",
    "@id": websiteId,
    name: business.brandName,
    alternateName: business.legalName,
    url: `${origin}/`,
    inLanguage: ["en-AE", "ar-AE"],
    publisher: { "@id": businessId },
  };

  const webPageType =
    route.kind === "about"
      ? "AboutPage"
      : route.kind === "contact"
        ? "ContactPage"
        : route.kind === "services-hub" || route.kind === "industries-hub" || route.kind === "resources-hub"
          ? "CollectionPage"
          : "WebPage";

  const webPageNode: Record<string, unknown> = {
    "@type": webPageType,
    "@id": webpageId,
    url: canonicalUrl,
    name: route.title,
    description: route.description,
    inLanguage: locale,
    isPartOf: { "@id": websiteId },
    about: { "@id": businessId },
    dateModified: route.lastmod,
  };

  const graph: Record<string, unknown>[] = [businessNode, websiteNode, webPageNode];

  if (route.breadcrumbs.length > 1) {
    const breadcrumbId = `${canonicalUrl}#breadcrumb`;
    webPageNode.breadcrumb = { "@id": breadcrumbId };
    graph.push({
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: route.breadcrumbs.map((crumb, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: crumb.label,
        item: buildCanonicalUrl(origin, crumb.path),
      })),
    });
  }

  if (route.kind === "service" && route.slug) {
    const svc = getServiceBySlug(route.slug);
    if (svc) {
      const content = svc.content[route.lang];
      graph.push({
        "@type": "Service",
        "@id": `${canonicalUrl}#service`,
        name: content.name,
        serviceType: content.name,
        description: content.directAnswer,
        url: canonicalUrl,
        provider: { "@id": businessId },
        areaServed: {
          "@type": "Country",
          name: "United Arab Emirates",
        },
        availableLanguage: ["en", "ar"],
      });
    }
  }

  if (route.kind === "resource" && route.slug) {
    const res = getResourceBySlug(route.slug);
    if (res && res.kind !== "tool") {
      const content = res.content[route.lang];
      graph.push({
        "@type": "Article",
        "@id": `${canonicalUrl}#article`,
        headline: content.title,
        description: content.shortSummary,
        inLanguage: locale,
        datePublished: res.publishedAt,
        dateModified: res.updatedAt,
        mainEntityOfPage: { "@id": webpageId },
        author: {
          "@type": "Organization",
          name: content.authorName,
          url: `${origin}/about/`,
        },
        publisher: { "@id": businessId },
        image: `${origin}/opengraph.jpg`,
        citation: content.regulatoryRefs.map((ref) => ref.url),
      });
    } else if (res && res.kind === "tool") {
      const content = res.content[route.lang];
      graph.push({
        "@type": "WebApplication",
        "@id": `${canonicalUrl}#tool`,
        name: content.title,
        description: content.shortSummary,
        url: canonicalUrl,
        inLanguage: locale,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript",
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "AED",
        },
        provider: { "@id": businessId },
      });
    }
  }

  if (visibleFaqs && visibleFaqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      inLanguage: locale,
      mainEntity: visibleFaqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
