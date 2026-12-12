import { PageLayout } from "@/components/PageLayout";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { RelatedServices } from "@/components/seo/RelatedServices";
import { FAQList } from "@/components/FAQ";
import { VatCalculatorWidget } from "@/components/VatCalculatorWidget";
import { useLanguage } from "@/context/LanguageContext";
import { getResourceBySlug } from "@/content/resources";
import { findRouteByPath } from "@/seo/routes";
import { trackAnalyticsEvent } from "@/lib/analytics";
import NotFound from "@/pages/not-found";

export default function ResourceDetailPage({ slug }: { slug: string }) {
  const { lang } = useLanguage();
  const resource = getResourceBySlug(slug);

  if (!resource) {
    return <NotFound />;
  }

  const prefix = lang === "ar" ? "/ar" : "";
  const path = `${prefix}/resources/${slug}/`;
  const content = resource.content[lang];
  const route = findRouteByPath(path);

  const handleDownloadChecklist = () => {
    if (!content.checklistItems || typeof window === "undefined") return;
    trackAnalyticsEvent("resource_download", {
      lang,
      resource_slug: resource.slug,
      page_path: path,
    });
    const text = [
      content.title,
      "BOKURA Accounting and Bookkeeping L.L.C",
      "",
      ...content.checklistItems.map((item, idx) => `[ ] ${idx + 1}. ${item}`),
    ].join("\n");
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${resource.slug}-${lang}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const isCalculatorPage = resource.slug === "uae-vat-calculator";

  return (
    <PageLayout currentPath={path}>
      {({ openModal }) => (
        <article className={`${isCalculatorPage ? "pt-22 sm:pt-26" : "pt-28 sm:pt-32"} pb-16 sm:pb-24 relative z-10`}>
        <div className={`container mx-auto px-5 sm:px-6 lg:px-8 ${isCalculatorPage ? "max-w-6xl" : "max-w-4xl"}`}>
          {route && <Breadcrumbs items={route.breadcrumbs} />}

          <header className={isCalculatorPage ? "mb-4" : "mb-8"}>
            {!isCalculatorPage && (
              <div className="flex flex-wrap items-center gap-3 text-xs text-secondary font-medium mb-3">
                <span>{content.categoryLabel}</span>
                <span aria-hidden="true">/</span>
                <span>{content.readingTime}</span>
              </div>
            )}
            <h1 className={`${isCalculatorPage ? "text-2xl sm:text-3xl mb-1.5" : "text-3xl sm:text-4xl md:text-5xl mb-4"} font-display font-semibold text-white leading-tight`}>
              {content.title}
            </h1>
            <p className={`${isCalculatorPage ? "text-xs sm:text-sm mb-3" : "text-base sm:text-lg mb-5"} text-slate-300 leading-relaxed`}>
              {content.shortSummary}
            </p>
            {!isCalculatorPage && (
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-gray-400 border-y border-white/10 py-3">
                <span>
                  <strong className="text-gray-200">{lang === "ar" ? "إعداد:" : "Author:"}</strong>{" "}
                  {content.authorName}
                </span>
                <span>
                  <strong className="text-gray-200">{lang === "ar" ? "مراجعة:" : "Reviewed by:"}</strong>{" "}
                  {content.reviewerName}
                </span>
                <span>
                  <strong className="text-gray-200">{lang === "ar" ? "تاريخ النشر:" : "Published:"}</strong>{" "}
                  <time dateTime={resource.publishedAt}>{resource.publishedAt}</time>
                </span>
                <span>
                  <strong className="text-gray-200">{lang === "ar" ? "آخر مراجعة:" : "Updated:"}</strong>{" "}
                  <time dateTime={resource.updatedAt}>{resource.updatedAt}</time>
                </span>
              </div>
            )}
          </header>

          {isCalculatorPage && <VatCalculatorWidget />}

          {isCalculatorPage && (
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-gray-400 border-y border-white/10 py-3 mb-6">
              <span>
                <strong className="text-gray-200">{lang === "ar" ? "إعداد:" : "Author:"}</strong>{" "}
                {content.authorName}
              </span>
              <span>
                <strong className="text-gray-200">{lang === "ar" ? "مراجعة:" : "Reviewed by:"}</strong>{" "}
                {content.reviewerName}
              </span>
              <span>
                <strong className="text-gray-200">{lang === "ar" ? "تاريخ النشر:" : "Published:"}</strong>{" "}
                <time dateTime={resource.publishedAt}>{resource.publishedAt}</time>
              </span>
              <span>
                <strong className="text-gray-200">{lang === "ar" ? "آخر مراجعة:" : "Updated:"}</strong>{" "}
                <time dateTime={resource.updatedAt}>{resource.updatedAt}</time>
              </span>
            </div>
          )}

          {/* Direct AEO Answer Box */}
          <section className="liquid-glass-static p-6 rounded-2xl border border-primary/30 mb-8">
            <h2 className="text-lg font-display font-bold text-primary mb-2">
              {content.directAnswerQuestion}
            </h2>
            <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
              {content.directAnswer}
            </p>
          </section>

          <div className="space-y-8 mb-10">
            {content.sections.map((sec, idx) => (
              <section key={idx} className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-display font-bold text-white">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-sm sm:text-base text-gray-300 leading-relaxed">
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="space-y-2 text-sm text-gray-200 bg-white/[0.03] p-5 rounded-xl border border-white/10">
                    {sec.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {sec.orderedSteps && (
                  <ol className="space-y-2.5 text-sm text-gray-200 bg-white/[0.03] p-5 rounded-xl border border-white/10 list-decimal list-inside">
                    {sec.orderedSteps.map((step, sIdx) => (
                      <li key={sIdx} className="leading-relaxed">
                        {step}
                      </li>
                    ))}
                  </ol>
                )}
                {sec.table && (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse liquid-glass-static rounded-xl overflow-hidden">
                      <thead>
                        <tr className="border-b border-white/15 bg-white/5 text-white">
                          {sec.table.headers.map((h) => (
                            <th key={h} scope="col" className="p-3.5 text-start font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 text-gray-300">
                        {sec.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="p-3.5">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          {content.checklistItems && content.checklistItems.length > 0 && (
            <section className="liquid-glass p-6 sm:p-8 rounded-2xl mb-10">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <h2 className="text-xl font-display font-bold text-white">
                  {lang === "ar" ? "بنود قائمة التحقق" : "Monthly Checklist Items"}
                </h2>
                <button
                  type="button"
                  onClick={handleDownloadChecklist}
                  className="bg-primary text-black px-4 py-2 rounded-lg text-xs font-semibold hover:bg-primary/90"
                >
                  {lang === "ar" ? "تنزيل القائمة (.txt)" : "Download Checklist (.txt)"}
                </button>
              </div>
              <ul className="space-y-2.5 text-sm text-gray-200">
                {content.checklistItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 bg-black/40 p-3 rounded-lg border border-white/10">
                    <span className="text-primary font-mono text-xs mt-0.5">{String(idx + 1).padStart(2, "0")}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {content.faqs.length > 0 && (
            <section className="mb-10">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-white mb-4">
                {lang === "ar" ? "أسئلة شائعة" : "Frequently Asked Questions"}
              </h2>
              <FAQList items={content.faqs} defaultOpenFirst />
            </section>
          )}

          <section className="liquid-glass-gold p-6 rounded-2xl mb-10 space-y-3">
            {content.regulatoryRefs.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wider text-secondary mb-2">
                  {lang === "ar" ? "المصادر الرسمية" : "Official Regulatory Sources"}
                </h2>
                <ul className="flex flex-wrap gap-4 text-xs">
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
            <p className="text-xs text-gray-300 leading-relaxed border-t border-white/10 pt-3">
              <strong className="text-white">{lang === "ar" ? "تنويه:" : "Disclaimer:"}</strong>{" "}
              {content.disclaimer}
            </p>
          </section>

          <div className="liquid-glass-static p-6 rounded-2xl text-center mb-10">
            <h2 className="text-lg font-display font-bold text-white mb-2">
              {lang === "ar" ? "هل تحتاج مساعدة في تطبيق هذه الخطوات؟" : "Need Support Implementing This for Your Business?"}
            </h2>
            <p className="text-sm text-gray-300 mb-4">
              {lang === "ar"
                ? "تواصل مع فريق بوكورا في ديرة، دبي للحصول على استشارة محاسبية مخصصة."
                : "Speak with BOKURA Accounting and Bookkeeping L.L.C in Deira, Dubai."}
            </p>
            <button
              type="button"
              onClick={openModal}
              className="bg-primary text-black px-6 py-3 rounded-full text-sm font-semibold"
            >
              {lang === "ar" ? "اطلب استشارة" : "Request a Consultation"}
            </button>
          </div>

          <RelatedServices slugs={resource.relatedServiceSlugs} />
        </div>
      </article>
      )}
    </PageLayout>
  );
}
