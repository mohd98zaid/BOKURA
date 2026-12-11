import { useState } from "react";
import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { RelatedServices } from "@/components/seo/RelatedServices";
import { RelatedResources } from "@/components/seo/RelatedResources";
import { FAQList } from "@/components/FAQ";
import { InquireModal } from "@/components/InquireModal";
import { useLanguage } from "@/context/LanguageContext";
import { getIndustryBySlug } from "@/content/industries";
import { findRouteByPath } from "@/seo/routes";
import NotFound from "@/pages/not-found";

export default function IndustryDetailPage({ slug }: { slug: string }) {
  const { lang } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    return <NotFound />;
  }

  const prefix = lang === "ar" ? "/ar" : "";
  const path = `${prefix}/industries/${slug}/`;
  const content = industry.content[lang];
  const route = findRouteByPath(path);

  return (
    <PageLayout currentPath={path}>
      <article className="pt-28 sm:pt-32 pb-16 sm:pb-24 relative z-10">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-5xl">
          {route && <Breadcrumbs items={route.breadcrumbs} />}

          <header className="mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">
              {lang === "ar" ? "القطاعات والكيانات في الإمارات" : "UAE Sector Accounting"}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-4 leading-tight">
              {content.h1}
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-3xl">
              {content.shortDesc}
            </p>
          </header>

          <section className="liquid-glass-static p-6 sm:p-8 rounded-2xl border border-primary/30 mb-10">
            <h2 className="text-lg sm:text-xl font-display font-bold text-primary mb-2">
              {content.directAnswerQuestion}
            </h2>
            <p className="text-sm sm:text-base text-gray-200 leading-relaxed mb-5">
              {content.directAnswer}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="bg-primary text-black font-semibold px-6 py-3 rounded-full text-sm hover:bg-primary/90"
              >
                {lang === "ar" ? "اطلب استشارة لقطاعك" : "Request Industry Consultation"}
              </button>
              <Link
                href={`${prefix}/locations/deira/`}
                className="liquid-glass px-6 py-3 rounded-full text-sm font-semibold text-white hover:text-primary"
              >
                {lang === "ar" ? "مقرنا في ديرة، دبي" : "Deira, Dubai Office"}
              </Link>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <section className="liquid-glass p-6 rounded-2xl">
              <h2 className="text-lg font-display font-bold text-white mb-4">
                {lang === "ar" ? "التحديات المحاسبية الشائعة" : "Common Accounting Challenges"}
              </h2>
              <ul className="space-y-2.5 text-sm text-gray-300">
                {content.accountingChallenges.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="liquid-glass p-6 rounded-2xl">
              <h2 className="text-lg font-display font-bold text-white mb-4">
                {lang === "ar" ? "كيف تدعمكم بوكورا" : "How BOKURA Supports Your Team"}
              </h2>
              <ul className="space-y-2.5 text-sm text-gray-300">
                {content.howBokuraHelps.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-primary font-bold shrink-0" aria-hidden="true">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="liquid-glass-gold p-6 sm:p-8 rounded-2xl mb-10">
            <h2 className="text-lg sm:text-xl font-display font-bold text-white mb-4">
              {lang === "ar" ? "أولويات الامتثال في الإمارات" : "Key UAE Compliance Priorities"}
            </h2>
            <ul className="space-y-2 text-sm text-gray-200">
              {content.complianceFocus.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {content.faqs.length > 0 && (
            <section className="mb-10">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-white mb-4">
                {lang === "ar" ? "أسئلة شائعة" : "Frequently Asked Questions"}
              </h2>
              <FAQList items={content.faqs} defaultOpenFirst />
            </section>
          )}

          <RelatedServices slugs={industry.relatedServiceSlugs} />
          <RelatedResources slugs={industry.relatedResourceSlugs} />
        </div>
      </article>

      <InquireModal open={modalOpen} onOpenChange={setModalOpen} sourcePath={path} />
    </PageLayout>
  );
}
