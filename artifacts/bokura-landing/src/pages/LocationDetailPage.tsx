import { useState } from "react";
import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { RelatedServices } from "@/components/seo/RelatedServices";
import { FAQList } from "@/components/FAQ";
import { InquireModal } from "@/components/InquireModal";
import { useLanguage } from "@/context/LanguageContext";
import { getBusinessConfig } from "@/config/business";
import { getLocationBySlug } from "@/content/locations";
import { findRouteByPath } from "@/seo/routes";
import NotFound from "@/pages/not-found";

export default function LocationDetailPage({ slug }: { slug: string }) {
  const { lang } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);
  const locationData = getLocationBySlug(slug);
  const business = getBusinessConfig();

  if (!locationData) {
    return <NotFound />;
  }

  const prefix = lang === "ar" ? "/ar" : "";
  const path = `${prefix}/locations/${slug}/`;
  const content = locationData.content[lang];
  const route = findRouteByPath(path);

  return (
    <PageLayout currentPath={path}>
      <article className="pt-28 sm:pt-32 pb-16 sm:pb-24 relative z-10">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-5xl">
          {route && <Breadcrumbs items={route.breadcrumbs} />}

          <header className="mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">
              {lang === "ar" ? "الموقع والتغطية الجغرافية" : "Office Location & UAE Coverage"}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-4 leading-tight">
              {content.h1}
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-3xl">
              {content.physicalPresenceNote}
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
                {lang === "ar" ? "حجز موعد في ديرة أو عن بُعد" : "Book a Deira or Remote Consultation"}
              </button>
              <Link
                href={`${prefix}/contact/`}
                className="liquid-glass px-6 py-3 rounded-full text-sm font-semibold text-white hover:text-primary"
              >
                {lang === "ar" ? "صفحة التواصل" : "View Contact Details"}
              </Link>
              {business.contact.googleMapsUrl && (
                <a
                  href={business.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-gold px-6 py-3 rounded-full text-sm font-semibold text-secondary"
                >
                  {lang === "ar" ? "عرض الموقع على خرائط جوجل ↗" : "Open Google Maps ↗"}
                </a>
              )}
            </div>
          </section>

          <section className="liquid-glass-gold p-6 sm:p-8 rounded-2xl mb-10">
            <h2 className="text-xl font-display font-bold text-white mb-3">
              {lang === "ar" ? "التمييز بين المقر الفعلي والخدمة عن بُعد" : "Physical Office vs. Remote UAE Delivery"}
            </h2>
            <p className="text-sm text-gray-200 leading-relaxed mb-6">
              {content.remoteCoverageNote}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {content.emiratesCovered.map((area) => (
                <div key={area.name} className="bg-black/45 p-4 rounded-xl border border-white/10">
                  <h3 className="text-base font-display font-semibold text-white mb-1">{area.name}</h3>
                  <p className="text-xs font-medium text-secondary mb-2">{area.mode}</p>
                  <p className="text-xs text-gray-300 leading-relaxed">{area.notes}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <section className="liquid-glass p-6 rounded-2xl">
              <h2 className="text-lg font-display font-bold text-white mb-4">
                {lang === "ar" ? "الخدمات المتاحة في ديرة ودبي" : "Services Available in Deira & Dubai"}
              </h2>
              <ul className="space-y-2.5 text-sm text-gray-300">
                {content.localServicesHighlight.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-primary font-bold shrink-0" aria-hidden="true">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="liquid-glass p-6 rounded-2xl">
              <h2 className="text-lg font-display font-bold text-white mb-4">
                {lang === "ar" ? "خيارات الاجتماعات" : "Consultation & Meeting Options"}
              </h2>
              <ul className="space-y-2.5 text-sm text-gray-300">
                {content.meetingOptions.map((opt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0" aria-hidden="true" />
                    <span>{opt}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="mb-10">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-white mb-4">
              {lang === "ar" ? "أسئلة شائعة حول موقعنا" : "Location & Coverage FAQs"}
            </h2>
            <FAQList items={content.faqs} defaultOpenFirst />
          </section>

          <RelatedServices slugs={["accounting-bookkeeping", "vat-filing-compliance", "corporate-tax"]} />
        </div>
      </article>

      <InquireModal open={modalOpen} onOpenChange={setModalOpen} sourcePath={path} />
    </PageLayout>
  );
}
