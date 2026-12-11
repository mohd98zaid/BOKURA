import { buildCanonicalUrl, type SiteConfig } from "@/config/site";
import { getBusinessConfig } from "@/config/business";
import { PUBLISHED_SERVICES } from "@/content/services";
import { PUBLISHED_INDUSTRIES } from "@/content/industries";
import { PUBLISHED_RESOURCES } from "@/content/resources";

export function generateLlmsTxt(site: SiteConfig): string {
  const origin = site.siteUrl.replace(/\/+$/, "");
  const business = getBusinessConfig();

  const lines: string[] = [
    `# ${business.legalName}`,
    "",
    `> ${business.legalName} is an accounting and bookkeeping service provider based in ${business.location.district}, ${business.location.city}, ${business.location.country}, serving UAE mainland LLCs, free zone companies, startups, and SMEs in English and Arabic.`,
    "",
    "## Verified Organization Facts",
    `- Legal Name: ${business.legalName}`,
    `- Location: ${business.location.district}, ${business.location.city}, ${business.location.country}`,
    `- Languages: English (en-AE), Arabic (ar-AE)`,
    `- Service Delivery: In-person consultations in Deira, Dubai by appointment and remote cloud-supported services across all UAE Emirates.`,
  ];

  if (business.contact.email) {
    lines.push(`- Email: ${business.contact.email}`);
  }
  if (business.contact.phone) {
    lines.push(`- Telephone: ${business.contact.phone}`);
  }

  lines.push(
    "",
    "## Core Pages (English)",
    `- [Homepage](${buildCanonicalUrl(origin, "/")}): Overview of BOKURA accounting, VAT, Corporate Tax, and payroll services in Dubai.`,
    `- [Services Directory](${buildCanonicalUrl(origin, "/services/")}): Full list of accounting, tax, payroll, and reporting services.`,
    `- [Deira, Dubai Location](${buildCanonicalUrl(origin, "/locations/deira/")}): Local Deira office presence and remote UAE coverage.`,
    `- [About BOKURA](${buildCanonicalUrl(origin, "/about/")}): Company overview, service scope, and editorial standards.`,
    `- [Contact](${buildCanonicalUrl(origin, "/contact/")}): Request a consultation in English or Arabic.`,
    `- [FAQ](${buildCanonicalUrl(origin, "/faq/")}): Frequently asked questions about Dubai accounting and UAE compliance.`,
    "",
    "## Arabic Edition",
    `- [الصفحة الرئيسية (العربية)](${buildCanonicalUrl(origin, "/ar/")}): خدمات بوكورا للمحاسبة ومسك الدفاتر وضريبة القيمة المضافة وضريبة الشركات في دبي.`,
    `- [الخدمات (العربية)](${buildCanonicalUrl(origin, "/ar/services/")}): دليل الخدمات المحاسبية والضريبية في الإمارات.`,
    "",
    "## Accounting & Tax Services",
    ...PUBLISHED_SERVICES.map(
      (svc) =>
        `- [${svc.content.en.name}](${buildCanonicalUrl(origin, `/services/${svc.slug}/`)}): ${svc.content.en.shortDesc}`,
    ),
    "",
    "## Industries Served",
    ...PUBLISHED_INDUSTRIES.map(
      (ind) =>
        `- [${ind.content.en.name}](${buildCanonicalUrl(origin, `/industries/${ind.slug}/`)}): ${ind.content.en.shortDesc}`,
    ),
    "",
    "## Published Guides & Tools",
    ...PUBLISHED_RESOURCES.map(
      (res) =>
        `- [${res.content.en.title}](${buildCanonicalUrl(origin, `/resources/${res.slug}/`)}): ${res.content.en.shortSummary}`,
    ),
    "",
    "## Official Regulatory References Used",
    ...business.regulatorySources.map((ref) => `- [${ref.nameEn}](${ref.url})`),
    "",
  );

  return lines.join("\n");
}
