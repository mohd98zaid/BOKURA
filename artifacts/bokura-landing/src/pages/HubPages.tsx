import { useState } from "react";
import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { InquireModal } from "@/components/InquireModal";
import { useLanguage } from "@/context/LanguageContext";
import { corePagesCopy } from "@/content/pages";
import { PUBLISHED_SERVICES } from "@/content/services";
import { PUBLISHED_INDUSTRIES } from "@/content/industries";
import { PUBLISHED_RESOURCES } from "@/content/resources";
import { findRouteByPath } from "@/seo/routes";

export function ServicesHubPage() {
  const { lang } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);
  const prefix = lang === "ar" ? "/ar" : "";
  const path = `${prefix}/services/`;
  const copy = corePagesCopy.servicesHub[lang];
  const route = findRouteByPath(path);

  return (
    <PageLayout currentPath={path}>
      <div className="pt-28 sm:pt-32 pb-16 sm:pb-24 relative z-10">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl">
          {route && <Breadcrumbs items={route.breadcrumbs} />}
          <header className="mb-12 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-4">
              {copy.h1}
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-6">{copy.subtitle}</p>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="bg-primary text-black px-6 py-3 rounded-full text-sm font-semibold"
            >
              {lang === "ar" ? "اطلب عرض سعر محاسبي" : "Request a Consultation"}
            </button>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PUBLISHED_SERVICES.map((svc) => {
              const content = svc.content[lang];
              return (
                <Link
                  key={svc.slug}
                  href={`${prefix}/services/${svc.slug}/`}
                  className="liquid-glass p-6 flex flex-col justify-between hover:border-primary/50"
                >
                  <div>
                    <h2 className="text-lg font-display font-semibold text-white mb-2">
                      {content.name}
                    </h2>
                    <p className="text-sm text-gray-300 leading-relaxed mb-4">
                      {content.shortDesc}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-primary">
                    {lang === "ar" ? "تفاصيل الخدمة ←" : "View service details →"}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
      <InquireModal open={modalOpen} onOpenChange={setModalOpen} sourcePath={path} />
    </PageLayout>
  );
}

export function IndustriesHubPage() {
  const { lang } = useLanguage();
  const prefix = lang === "ar" ? "/ar" : "";
  const path = `${prefix}/industries/`;
  const copy = corePagesCopy.industriesHub[lang];
  const route = findRouteByPath(path);

  return (
    <PageLayout currentPath={path}>
      <div className="pt-28 sm:pt-32 pb-16 sm:pb-24 relative z-10">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl">
          {route && <Breadcrumbs items={route.breadcrumbs} />}
          <header className="mb-12 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-4">
              {copy.h1}
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">{copy.subtitle}</p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PUBLISHED_INDUSTRIES.map((ind) => {
              const content = ind.content[lang];
              return (
                <Link
                  key={ind.slug}
                  href={`${prefix}/industries/${ind.slug}/`}
                  className="liquid-glass p-6 flex flex-col justify-between"
                >
                  <div>
                    <h2 className="text-lg font-display font-semibold text-white mb-2">
                      {content.name}
                    </h2>
                    <p className="text-sm text-gray-300 leading-relaxed mb-4">
                      {content.shortDesc}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-primary">
                    {lang === "ar" ? "عرض متطلبات القطاع ←" : "Explore sector workflow →"}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}

export function ResourcesHubPage() {
  const { lang } = useLanguage();
  const prefix = lang === "ar" ? "/ar" : "";
  const path = `${prefix}/resources/`;
  const copy = corePagesCopy.resourcesHub[lang];
  const route = findRouteByPath(path);

  return (
    <PageLayout currentPath={path}>
      <div className="pt-28 sm:pt-32 pb-16 sm:pb-24 relative z-10">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl">
          {route && <Breadcrumbs items={route.breadcrumbs} />}
          <header className="mb-12 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-4">
              {copy.h1}
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">{copy.subtitle}</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PUBLISHED_RESOURCES.map((res) => {
              const content = res.content[lang];
              return (
                <Link
                  key={res.slug}
                  href={`${prefix}/resources/${res.slug}/`}
                  className="liquid-glass-gold p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-secondary font-semibold uppercase tracking-wider mb-2">
                      <span>{content.categoryLabel}</span>
                      <span className="text-gray-400 font-normal">{content.readingTime}</span>
                    </div>
                    <h2 className="text-xl font-display font-semibold text-white mb-2">
                      {content.title}
                    </h2>
                    <p className="text-sm text-gray-300 leading-relaxed mb-4">
                      {content.shortSummary}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-primary">
                    {lang === "ar" ? "فتح الدليل ←" : "Read guide →"}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
