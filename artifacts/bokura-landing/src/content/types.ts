import type { SupportedLang } from "@/config/site";

export type PublicationStatus = "draft" | "review" | "published";

export interface FAQItem {
  q: string;
  a: string;
}

export interface ComparisonRow {
  criterion: string;
  optionA: string;
  optionB: string;
}

export interface ComparisonTable {
  title: string;
  headers: [string, string, string];
  rows: ComparisonRow[];
}

export interface RegulatoryRef {
  label: string;
  url: string;
}

export interface BilingualValue<T> {
  en: T;
  ar: T;
}

export interface ServiceLocaleContent {
  name: string;
  shortDesc: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  directAnswerQuestion: string;
  directAnswer: string;
  overview: string;
  whoItIsFor: string[];
  problemsAddressed: string[];
  included: string[];
  documentsRequired: string[];
  processSteps: Array<{ title: string; detail: string }>;
  deliverables: string[];
  complianceConsiderations: string;
  pricingFactors: string[];
  comparison?: ComparisonTable;
  faqs: FAQItem[];
  regulatoryRefs: RegulatoryRef[];
}

export interface ServiceDefinition {
  slug: string;
  lastmod: string;
  status: PublicationStatus;
  iconKey:
    | "bookkeeping"
    | "vat"
    | "corporateTax"
    | "ctRegistration"
    | "ctFiling"
    | "reporting"
    | "payroll"
    | "inventory"
    | "consultation";
  relatedServices: string[];
  relatedResources: string[];
  relatedIndustries: string[];
  content: BilingualValue<ServiceLocaleContent>;
}

export interface IndustryLocaleContent {
  name: string;
  shortDesc: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  directAnswerQuestion: string;
  directAnswer: string;
  accountingChallenges: string[];
  howBokuraHelps: string[];
  complianceFocus: string[];
  recommendedServices: string[];
  faqs: FAQItem[];
}

export interface IndustryDefinition {
  slug: string;
  lastmod: string;
  status: PublicationStatus;
  relatedServiceSlugs: string[];
  relatedResourceSlugs: string[];
  content: BilingualValue<IndustryLocaleContent>;
}

export interface LocationLocaleContent {
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  directAnswerQuestion: string;
  directAnswer: string;
  physicalPresenceNote: string;
  remoteCoverageNote: string;
  emiratesCovered: Array<{ name: string; mode: string; notes: string }>;
  meetingOptions: string[];
  localServicesHighlight: string[];
  faqs: FAQItem[];
}

export interface LocationDefinition {
  slug: string;
  lastmod: string;
  status: PublicationStatus;
  content: BilingualValue<LocationLocaleContent>;
}

export interface ResourceSection {
  heading: string;
  directAnswer?: string;
  paragraphs: string[];
  bullets?: string[];
  orderedSteps?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface ResourceLocaleContent {
  title: string;
  shortSummary: string;
  metaTitle: string;
  metaDescription: string;
  categoryLabel: string;
  readingTime: string;
  authorName: string;
  reviewerName: string;
  directAnswerQuestion: string;
  directAnswer: string;
  sections: ResourceSection[];
  checklistItems?: string[];
  faqs: FAQItem[];
  regulatoryRefs: RegulatoryRef[];
  disclaimer: string;
}

export interface ResourceDefinition {
  slug: string;
  kind: "guide" | "checklist" | "tool";
  status: PublicationStatus;
  publishedAt: string;
  updatedAt: string;
  reviewedAt: string;
  relatedServiceSlugs: string[];
  content: BilingualValue<ResourceLocaleContent>;
}

export function pickLang<T>(val: BilingualValue<T>, lang: SupportedLang): T {
  return lang === "ar" ? val.ar : val.en;
}
