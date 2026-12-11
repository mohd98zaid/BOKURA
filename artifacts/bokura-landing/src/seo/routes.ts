import { type SupportedLang, normalizeRoutePath } from "@/config/site";
import { corePagesCopy } from "@/content/pages";
import { PUBLISHED_SERVICES } from "@/content/services";
import { PUBLISHED_INDUSTRIES } from "@/content/industries";
import { PUBLISHED_LOCATIONS } from "@/content/locations";
import { PUBLISHED_RESOURCES } from "@/content/resources";
import type { PublicationStatus } from "@/content/types";

export type RouteKind =
  | "home"
  | "services-hub"
  | "service"
  | "industries-hub"
  | "industry"
  | "location"
  | "resources-hub"
  | "resource"
  | "about"
  | "contact"
  | "faq"
  | "privacy"
  | "terms"
  | "not-found";

export interface BreadcrumbItem {
  label: string;
  path: string;
}

export interface RouteDefinition {
  id: string;
  kind: RouteKind;
  lang: SupportedLang;
  path: string;
  alternatePath: string;
  englishPath: string;
  slug?: string;
  title: string;
  description: string;
  ogType: "website" | "article";
  lastmod: string;
  indexable: boolean;
  status: PublicationStatus;
  breadcrumbs: BreadcrumbItem[];
}

const CORE_LASTMOD = "2026-12-11";

function makePair(params: {
  id: string;
  kind: RouteKind;
  enPath: string;
  arPath: string;
  slug?: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  ogType?: "website" | "article";
  lastmod: string;
  indexable?: boolean;
  status?: PublicationStatus;
  breadcrumbsEn: BreadcrumbItem[];
  breadcrumbsAr: BreadcrumbItem[];
}): RouteDefinition[] {
  const ogType = params.ogType ?? "website";
  const indexable = params.indexable ?? true;
  const status = params.status ?? "published";

  return [
    {
      id: `${params.id}-en`,
      kind: params.kind,
      lang: "en",
      path: params.enPath,
      alternatePath: params.arPath,
      englishPath: params.enPath,
      slug: params.slug,
      title: params.titleEn,
      description: params.descEn,
      ogType,
      lastmod: params.lastmod,
      indexable,
      status,
      breadcrumbs: params.breadcrumbsEn,
    },
    {
      id: `${params.id}-ar`,
      kind: params.kind,
      lang: "ar",
      path: params.arPath,
      alternatePath: params.enPath,
      englishPath: params.enPath,
      slug: params.slug,
      title: params.titleAr,
      description: params.descAr,
      ogType,
      lastmod: params.lastmod,
      indexable,
      status,
      breadcrumbs: params.breadcrumbsAr,
    },
  ];
}

const ROUTES: RouteDefinition[] = [
  ...makePair({
    id: "home",
    kind: "home",
    enPath: "/",
    arPath: "/ar/",
    titleEn: corePagesCopy.home.en.metaTitle,
    titleAr: corePagesCopy.home.ar.metaTitle,
    descEn: corePagesCopy.home.en.metaDescription,
    descAr: corePagesCopy.home.ar.metaDescription,
    lastmod: CORE_LASTMOD,
    breadcrumbsEn: [{ label: "Home", path: "/" }],
    breadcrumbsAr: [{ label: "الرئيسية", path: "/ar/" }],
  }),
  ...makePair({
    id: "services-hub",
    kind: "services-hub",
    enPath: "/services/",
    arPath: "/ar/services/",
    titleEn: corePagesCopy.servicesHub.en.metaTitle,
    titleAr: corePagesCopy.servicesHub.ar.metaTitle,
    descEn: corePagesCopy.servicesHub.en.metaDescription,
    descAr: corePagesCopy.servicesHub.ar.metaDescription,
    lastmod: CORE_LASTMOD,
    breadcrumbsEn: [
      { label: "Home", path: "/" },
      { label: "Services", path: "/services/" },
    ],
    breadcrumbsAr: [
      { label: "الرئيسية", path: "/ar/" },
      { label: "الخدمات", path: "/ar/services/" },
    ],
  }),
  ...PUBLISHED_SERVICES.flatMap((svc) =>
    makePair({
      id: `service-${svc.slug}`,
      kind: "service",
      enPath: `/services/${svc.slug}/`,
      arPath: `/ar/services/${svc.slug}/`,
      slug: svc.slug,
      titleEn: svc.content.en.metaTitle,
      titleAr: svc.content.ar.metaTitle,
      descEn: svc.content.en.metaDescription,
      descAr: svc.content.ar.metaDescription,
      lastmod: svc.lastmod,
      status: svc.status,
      breadcrumbsEn: [
        { label: "Home", path: "/" },
        { label: "Services", path: "/services/" },
        { label: svc.content.en.name, path: `/services/${svc.slug}/` },
      ],
      breadcrumbsAr: [
        { label: "الرئيسية", path: "/ar/" },
        { label: "الخدمات", path: "/ar/services/" },
        { label: svc.content.ar.name, path: `/ar/services/${svc.slug}/` },
      ],
    }),
  ),
  ...makePair({
    id: "industries-hub",
    kind: "industries-hub",
    enPath: "/industries/",
    arPath: "/ar/industries/",
    titleEn: corePagesCopy.industriesHub.en.metaTitle,
    titleAr: corePagesCopy.industriesHub.ar.metaTitle,
    descEn: corePagesCopy.industriesHub.en.metaDescription,
    descAr: corePagesCopy.industriesHub.ar.metaDescription,
    lastmod: CORE_LASTMOD,
    breadcrumbsEn: [
      { label: "Home", path: "/" },
      { label: "Industries", path: "/industries/" },
    ],
    breadcrumbsAr: [
      { label: "الرئيسية", path: "/ar/" },
      { label: "القطاعات", path: "/ar/industries/" },
    ],
  }),
  ...PUBLISHED_INDUSTRIES.flatMap((ind) =>
    makePair({
      id: `industry-${ind.slug}`,
      kind: "industry",
      enPath: `/industries/${ind.slug}/`,
      arPath: `/ar/industries/${ind.slug}/`,
      slug: ind.slug,
      titleEn: ind.content.en.metaTitle,
      titleAr: ind.content.ar.metaTitle,
      descEn: ind.content.en.metaDescription,
      descAr: ind.content.ar.metaDescription,
      lastmod: ind.lastmod,
      status: ind.status,
      breadcrumbsEn: [
        { label: "Home", path: "/" },
        { label: "Industries", path: "/industries/" },
        { label: ind.content.en.name, path: `/industries/${ind.slug}/` },
      ],
      breadcrumbsAr: [
        { label: "الرئيسية", path: "/ar/" },
        { label: "القطاعات", path: "/ar/industries/" },
        { label: ind.content.ar.name, path: `/ar/industries/${ind.slug}/` },
      ],
    }),
  ),
  ...PUBLISHED_LOCATIONS.flatMap((loc) =>
    makePair({
      id: `location-${loc.slug}`,
      kind: "location",
      enPath: `/locations/${loc.slug}/`,
      arPath: `/ar/locations/${loc.slug}/`,
      slug: loc.slug,
      titleEn: loc.content.en.metaTitle,
      titleAr: loc.content.ar.metaTitle,
      descEn: loc.content.en.metaDescription,
      descAr: loc.content.ar.metaDescription,
      lastmod: loc.lastmod,
      status: loc.status,
      breadcrumbsEn: [
        { label: "Home", path: "/" },
        { label: loc.content.en.name, path: `/locations/${loc.slug}/` },
      ],
      breadcrumbsAr: [
        { label: "الرئيسية", path: "/ar/" },
        { label: loc.content.ar.name, path: `/ar/locations/${loc.slug}/` },
      ],
    }),
  ),
  ...makePair({
    id: "resources-hub",
    kind: "resources-hub",
    enPath: "/resources/",
    arPath: "/ar/resources/",
    titleEn: corePagesCopy.resourcesHub.en.metaTitle,
    titleAr: corePagesCopy.resourcesHub.ar.metaTitle,
    descEn: corePagesCopy.resourcesHub.en.metaDescription,
    descAr: corePagesCopy.resourcesHub.ar.metaDescription,
    lastmod: CORE_LASTMOD,
    breadcrumbsEn: [
      { label: "Home", path: "/" },
      { label: "Resources", path: "/resources/" },
    ],
    breadcrumbsAr: [
      { label: "الرئيسية", path: "/ar/" },
      { label: "المصادر", path: "/ar/resources/" },
    ],
  }),
  ...PUBLISHED_RESOURCES.flatMap((res) =>
    makePair({
      id: `resource-${res.slug}`,
      kind: "resource",
      enPath: `/resources/${res.slug}/`,
      arPath: `/ar/resources/${res.slug}/`,
      slug: res.slug,
      titleEn: res.content.en.metaTitle,
      titleAr: res.content.ar.metaTitle,
      descEn: res.content.en.metaDescription,
      descAr: res.content.ar.metaDescription,
      ogType: res.kind === "tool" ? "website" : "article",
      lastmod: res.updatedAt,
      status: res.status,
      breadcrumbsEn: [
        { label: "Home", path: "/" },
        { label: "Resources", path: "/resources/" },
        { label: res.content.en.title, path: `/resources/${res.slug}/` },
      ],
      breadcrumbsAr: [
        { label: "الرئيسية", path: "/ar/" },
        { label: "المصادر", path: "/ar/resources/" },
        { label: res.content.ar.title, path: `/ar/resources/${res.slug}/` },
      ],
    }),
  ),
  ...makePair({
    id: "about",
    kind: "about",
    enPath: "/about/",
    arPath: "/ar/about/",
    titleEn: corePagesCopy.about.en.metaTitle,
    titleAr: corePagesCopy.about.ar.metaTitle,
    descEn: corePagesCopy.about.en.metaDescription,
    descAr: corePagesCopy.about.ar.metaDescription,
    lastmod: CORE_LASTMOD,
    breadcrumbsEn: [
      { label: "Home", path: "/" },
      { label: "About", path: "/about/" },
    ],
    breadcrumbsAr: [
      { label: "الرئيسية", path: "/ar/" },
      { label: "من نحن", path: "/ar/about/" },
    ],
  }),
  ...makePair({
    id: "contact",
    kind: "contact",
    enPath: "/contact/",
    arPath: "/ar/contact/",
    titleEn: corePagesCopy.contact.en.metaTitle,
    titleAr: corePagesCopy.contact.ar.metaTitle,
    descEn: corePagesCopy.contact.en.metaDescription,
    descAr: corePagesCopy.contact.ar.metaDescription,
    lastmod: CORE_LASTMOD,
    breadcrumbsEn: [
      { label: "Home", path: "/" },
      { label: "Contact", path: "/contact/" },
    ],
    breadcrumbsAr: [
      { label: "الرئيسية", path: "/ar/" },
      { label: "تواصل معنا", path: "/ar/contact/" },
    ],
  }),
  ...makePair({
    id: "faq",
    kind: "faq",
    enPath: "/faq/",
    arPath: "/ar/faq/",
    titleEn: corePagesCopy.faq.en.metaTitle,
    titleAr: corePagesCopy.faq.ar.metaTitle,
    descEn: corePagesCopy.faq.en.metaDescription,
    descAr: corePagesCopy.faq.ar.metaDescription,
    lastmod: CORE_LASTMOD,
    breadcrumbsEn: [
      { label: "Home", path: "/" },
      { label: "FAQ", path: "/faq/" },
    ],
    breadcrumbsAr: [
      { label: "الرئيسية", path: "/ar/" },
      { label: "الأسئلة الشائعة", path: "/ar/faq/" },
    ],
  }),
  ...makePair({
    id: "privacy",
    kind: "privacy",
    enPath: "/privacy-policy/",
    arPath: "/ar/privacy-policy/",
    titleEn: corePagesCopy.privacy.en.metaTitle,
    titleAr: corePagesCopy.privacy.ar.metaTitle,
    descEn: corePagesCopy.privacy.en.metaDescription,
    descAr: corePagesCopy.privacy.ar.metaDescription,
    lastmod: CORE_LASTMOD,
    breadcrumbsEn: [
      { label: "Home", path: "/" },
      { label: "Privacy Policy", path: "/privacy-policy/" },
    ],
    breadcrumbsAr: [
      { label: "الرئيسية", path: "/ar/" },
      { label: "سياسة الخصوصية", path: "/ar/privacy-policy/" },
    ],
  }),
  ...makePair({
    id: "terms",
    kind: "terms",
    enPath: "/terms-and-conditions/",
    arPath: "/ar/terms-and-conditions/",
    titleEn: corePagesCopy.terms.en.metaTitle,
    titleAr: corePagesCopy.terms.ar.metaTitle,
    descEn: corePagesCopy.terms.en.metaDescription,
    descAr: corePagesCopy.terms.ar.metaDescription,
    lastmod: CORE_LASTMOD,
    breadcrumbsEn: [
      { label: "Home", path: "/" },
      { label: "Terms & Conditions", path: "/terms-and-conditions/" },
    ],
    breadcrumbsAr: [
      { label: "الرئيسية", path: "/ar/" },
      { label: "الشروط والأحكام", path: "/ar/terms-and-conditions/" },
    ],
  }),
];

export function getPublishedRoutes(): RouteDefinition[] {
  return ROUTES.filter((r) => r.status === "published" && r.indexable);
}

export function findRouteByPath(pathname: string): RouteDefinition | undefined {
  const normalized = normalizeRoutePath(pathname);
  return ROUTES.find((r) => r.path === normalized);
}

export function getAlternatePath(pathname: string, targetLang: SupportedLang): string {
  const match = findRouteByPath(pathname);
  if (match) {
    return match.lang === targetLang ? match.path : match.alternatePath;
  }
  return targetLang === "ar" ? "/ar/" : "/";
}

export function getNotFoundRoute(lang: SupportedLang): RouteDefinition {
  const copy = corePagesCopy.notFound[lang];
  return {
    id: `not-found-${lang}`,
    kind: "not-found",
    lang,
    path: lang === "ar" ? "/ar/404/" : "/404/",
    alternatePath: lang === "ar" ? "/404/" : "/ar/404/",
    englishPath: "/404/",
    title: copy.metaTitle,
    description: copy.metaDescription,
    ogType: "website",
    lastmod: CORE_LASTMOD,
    indexable: false,
    status: "published",
    breadcrumbs: [],
  };
}
