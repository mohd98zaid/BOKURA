import { useEffect, useState } from "react";
import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { RelatedServices } from "@/components/seo/RelatedServices";
import { RelatedResources } from "@/components/seo/RelatedResources";
import { FAQList } from "@/components/FAQ";
import { InquireModal } from "@/components/InquireModal";
import { useLanguage } from "@/context/LanguageContext";
import { getServiceBySlug } from "@/content/services";
import { findRouteByPath } from "@/seo/routes";
import { trackAnalyticsEvent } from "@/lib/analytics";
import NotFound from "@/pages/not-found";

export default function ServiceDetailPage({ slug }: { slug: string }) {
  const { lang } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);
  const service = getServiceBySlug(slug);

  const prefix = lang === "ar" ? "/ar" : "";
  const path = `${prefix}/services/${slug}/`;

  useEffect(() => {
    if (service) {
      trackAnalyticsEvent("service_page_view", {
        lang,
        service_slug: service.slug,
        page_path: path,
      });
    }
  }, [service, lang, path]);

  if (!service) {
    return <NotFound />;
  }

  const content = service.content[lang];
  const route = findRouteByPath(path);

  return (
    <PageLayout currentPath={path}>
      <article className="pt-28 sm:pt-32 pb-16 sm:pb-24 relative z-10">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-5xl">
          {route && <Breadcrumbs items={route.breadcrumbs} />}

          <header className="mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">
              {lang === "ar" ? "خدمات بوكورا — دبي والإمارات" : "BOKURA Services — Dubai & UAE"}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-5 leading-tight">
              {content.h1}
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-3xl">
              {content.overview}
            </p>
          </header>

          {/* Direct AEO Answer Block */}
          <section
            aria-labelledby="direct-answer-heading"
            className="liquid-glass-static p-6 sm:p-8 rounded-2xl border border-primary/30 mb-10"
          >
            <h2 id="direct-answer-heading" className="text-lg sm:text-xl font-display font-bold text-primary mb-2">
              {content.directAnswerQuestion}
            </h2>
            <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
              {content.directAnswer}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="bg-primary text-black font-semibold px-6 py-3 rounded-full text-sm hover:bg-primary/90 transition-colors"
              >
                {lang === "ar" ? "اطلب استشارة لهذه الخدمة" : "Request a Consultation"}
              </button>
              <Link
                href={`${prefix}/contact/`}
                className="liquid-glass px-6 py-3 rounded-full text-sm font-semibold text-white hover:text-primary"
              >
                {lang === "ar" ? "تواصل مع مكتب ديرة" : "Contact Our Dubai Team"}
              </Link>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <section className="liquid-glass p-6 rounded-2xl">
              <h2 className="text-lg font-display font-bold text-white mb-4">
                {lang === "ar" ? "لمن صُممت هذه الخدمة؟" : "Who This Service Is For"}
              </h2>
              <ul className="space-y-2.5 text-sm text-gray-300">
                {content.whoItIsFor.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="liquid-glass p-6 rounded-2xl">
              <h2 className="text-lg font-display font-bold text-white mb-4">
                {lang === "ar" ? "التحديات التي نعالجها" : "Business Challenges Addressed"}
              </h2>
              <ul className="space-y-2.5 text-sm text-gray-300">
                {content.problemsAddressed.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="liquid-glass-static p-6 sm:p-8 rounded-2xl mb-10">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-white mb-4">
              {lang === "ar" ? "نطاق العمل والخدمات المشمولة" : "What Is Included"}
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-200">
              {content.included.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 bg-black/40 p-3.5 rounded-xl border border-white/10">
                  <span className="text-primary font-bold shrink-0" aria-hidden="true">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <section className="liquid-glass p-6 rounded-2xl">
              <h2 className="text-lg font-display font-bold text-white mb-4">
                {lang === "ar" ? "المستندات المطلوبة للبدء" : "Documents Required"}
              </h2>
              <ul className="space-y-2.5 text-sm text-gray-300">
                {content.documentsRequired.map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" aria-hidden="true" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="liquid-glass p-6 rounded-2xl">
              <h2 className="text-lg font-display font-bold text-white mb-4">
                {lang === "ar" ? "المخرجات والتقارير المتوقعة" : "Expected Deliverables"}
              </h2>
              <ul className="space-y-2.5 text-sm text-gray-300">
                {content.deliverables.map((del, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0" aria-hidden="true" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="mb-10">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-white mb-5">
              {lang === "ar" ? "خطوات العمل خطوة بخطوة" : "Step-by-Step Engagement Process"}
            </h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {content.processSteps.map((step, idx) => (
                <li key={idx} className="liquid-glass p-5 rounded-2xl">
                  <h3 className="text-base font-display font-semibold text-primary mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">{step.detail}</p>
                </li>
              ))}
            </ol>
          </section>

          {content.comparison && (
            <section className="mb-10 overflow-x-auto">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-white mb-4">
                {content.comparison.title}
              </h2>
              <table className="w-full text-sm text-start border-collapse liquid-glass-static rounded-2xl overflow-hidden">
                <thead>
                  <tr className="border-b border-white/15 bg-white/5 text-white">
                    {content.comparison.headers.map((h) => (
                      <th key={h} scope="col" className="p-4 text-start font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-gray-300">
                  {content.comparison.rows.map((row, idx) => (
                    <tr key={idx}>
                      <th scope="row" className="p-4 text-start font-medium text-white">
                        {row.criterion}
                      </th>
                      <td className="p-4">{row.optionA}</td>
                      <td className="p-4 text-primary/95">{row.optionB}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <section className="liquid-glass-gold p-6 rounded-2xl">
              <h2 className="text-lg font-display font-bold text-white mb-3">
                {lang === "ar" ? "اعتبارات الامتثال التنظيمي" : "Compliance Considerations"}
              </h2>
              <p className="text-sm text-gray-200 leading-relaxed mb-4">
                {content.complianceConsiderations}
              </p>
              {content.regulatoryRefs.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-secondary mb-2">
                    {lang === "ar" ? "المراجع الرسمية" : "Official UAE Regulatory References"}
                  </h3>
                  <ul className="space-y-1.5 text-xs">
                    {content.regulatoryRefs.map((ref) => (
                      <li key={ref.url}>
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          {ref.label} ↗
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            <section className="liquid-glass p-6 rounded-2xl">
              <h2 className="text-lg font-display font-bold text-white mb-3">
                {lang === "ar" ? "العوامل المؤثرة في التسعير" : "Pricing & Scope Factors"}
              </h2>
              <ul className="space-y-2 text-sm text-gray-300">
                {content.pricingFactors.map((factor, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" aria-hidden="true" />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {content.faqs.length > 0 && (
            <section className="mb-10">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-white mb-4">
                {lang === "ar" ? "أسئلة شائعة حول هذه الخدمة" : "Frequently Asked Questions"}
              </h2>
              <FAQList items={content.faqs} defaultOpenFirst />
            </section>
          )}

          <RelatedServices slugs={service.relatedServices} />
          <RelatedResources slugs={service.relatedResources} />
        </div>
      </article>

      <InquireModal open={modalOpen} onOpenChange={setModalOpen} sourcePath={path} />
    </PageLayout>
  );
}
