import { Link } from "wouter";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const icons = [
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>,
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>,
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>,
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>,
];

export function Services() {
  const { t, lang } = useLanguage();
  const isAr = lang === "ar";
  const prefix = isAr ? "/ar" : "";
  const ArrowIcon = isAr ? ChevronLeft : ChevronRight;

  const coreRetainers = t.services.items.slice(0, 3);
  const specializedPractices = t.services.items.slice(3);

  return (
    <section id="services" className="py-16 sm:py-24 relative z-10">
      <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-display font-semibold text-[#F3F6FB] tracking-[-0.02em] leading-[1.12] mb-3">
              {t.services.title} {t.services.titleGradient}
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-[56ch]">
              {t.services.subtitle}
            </p>
          </div>

          <Link
            href={`${prefix}/services/`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-sky-300 transition-colors shrink-0 self-start lg:self-end"
          >
            <span>{t.services.viewAll}</span>
            <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        {/* Tier 1: Core Accounting & Tax Retainers (Prominent Brass-Ruled Practice Cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
          {coreRetainers.map((service, index) => {
            const href = `${prefix}/services/${service.slug}/`;
            return (
              <Link
                key={service.slug}
                href={href}
                className="group surface-ledger rounded-2xl p-6 sm:p-7 flex flex-col border-t-2 border-t-secondary/60 hover:border-primary/45 transition-colors duration-200"
                data-testid={`card-service-${index}`}
              >
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-10 h-10 flex items-center justify-center rounded-lg border border-secondary/30 bg-secondary/10 text-secondary group-hover:text-primary group-hover:border-primary/35 group-hover:bg-primary/10 transition-colors">
                    {icons[index]}
                  </div>
                  <span className="text-xs font-medium text-secondary">
                    {isAr ? "خدمة أساسية" : "Core Practice"}
                  </span>
                </div>

                <h3 className="text-xl font-display font-semibold text-white mb-2.5 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed flex-grow">
                  {service.description}
                </p>

                <span className="mt-6 pt-4 border-t border-white/[0.08] text-xs font-semibold text-slate-200 group-hover:text-primary inline-flex items-center justify-between transition-colors">
                  <span>{t.services.learnMore}</span>
                  <ArrowIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>

        {/* Tier 2: Specialized Reporting, Payroll & Advisory Schedule (2-column Ledger Index) */}
        <div className="rounded-2xl overflow-hidden border border-white/[0.09] bg-[#0B111E]/85 divide-y md:divide-y-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-px md:bg-white/[0.08]">
          {specializedPractices.map((service, offsetIndex) => {
            const index = offsetIndex + 3;
            const href = `${prefix}/services/${service.slug}/`;
            return (
              <Link
                key={service.slug}
                href={href}
                className="group bg-[#0A101D] hover:bg-[#10192D] p-6 flex flex-col justify-between transition-colors duration-200"
                data-testid={`card-service-${index}`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-3.5">
                    <div className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] text-primary shrink-0">
                      {icons[index % icons.length]}
                    </div>
                    <h3 className="text-base sm:text-lg font-display font-semibold text-white group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-slate-300/90 text-sm leading-relaxed">
                    {service.description}
                  </p>

                  {service.highlights && (
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {service.highlights.map((h) => (
                        <span
                          key={h}
                          className="text-[11px] font-medium px-2.5 py-0.5 rounded border border-white/[0.09] bg-white/[0.03] text-slate-300"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <span className="mt-5 text-xs font-semibold text-slate-300 group-hover:text-primary inline-flex items-center gap-1 transition-colors self-start">
                  <span>{t.services.learnMore}</span>
                  <ArrowIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
