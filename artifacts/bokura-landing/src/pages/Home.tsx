import { Link } from "wouter";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { ProblemSection } from "@/components/ProblemSection";
import { WhyUs } from "@/components/WhyUs";
import { About } from "@/components/About";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { SectionReveal } from "@/components/SectionReveal";
import { useLanguage } from "@/context/LanguageContext";
import { PUBLISHED_INDUSTRIES } from "@/content/industries";
import { PUBLISHED_RESOURCES } from "@/content/resources";

export default function Home() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const prefix = isAr ? "/ar" : "";
  const ArrowIcon = isAr ? ChevronLeft : ChevronRight;

  return (
    <PageLayout currentPath={lang === "ar" ? "/ar/" : "/"}>
      {({ openModal }) => (
        <>
          <Hero onOpenModal={openModal} />

      <SectionReveal>
        <Services />
      </SectionReveal>

      <SectionReveal>
        <ProblemSection />
      </SectionReveal>

      <SectionReveal>
        <WhyUs />
      </SectionReveal>

      <SectionReveal>
        <About />
      </SectionReveal>

      {/* Industries & Resources Quick Discovery Strip for Crawl Depth */}
      <SectionReveal>
        <section className="py-14 sm:py-20 relative z-10">
          <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="surface-ledger p-6 sm:p-8 rounded-2xl flex flex-col justify-between">
                <div>
                  <h2 className="text-xl sm:text-2xl font-display font-semibold text-white mb-3">
                    {isAr ? "القطاعات التي نخدمها" : "UAE Industries We Support"}
                  </h2>
                  <p className="text-sm text-slate-300 mb-5 leading-relaxed">
                    {isAr
                      ? "حلول محاسبية متكيفة مع متطلبات البر الرئيسي والمناطق الحرة والتجزئة والتجارة الإلكترونية."
                      : "Accounting, VAT, and Corporate Tax workflows tailored for mainland LLCs, free zone entities, startups, retail, ecommerce, and trading firms."}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {PUBLISHED_INDUSTRIES.map((ind) => (
                      <Link
                        key={ind.slug}
                        href={`${prefix}/industries/${ind.slug}/`}
                        className="text-xs px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-slate-200 hover:border-primary/50 hover:text-primary transition-colors"
                      >
                        {ind.content[lang].name}
                      </Link>
                    ))}
                  </div>
                </div>
                <Link
                  href={`${prefix}/industries/`}
                  className="text-sm font-semibold text-primary hover:text-sky-300 inline-flex items-center gap-1 transition-colors self-start"
                >
                  <span>{isAr ? "استعرض جميع القطاعات" : "Explore all industries"}</span>
                  <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>

              <div className="surface-ledger p-6 sm:p-8 rounded-2xl flex flex-col justify-between">
                <div>
                  <h2 className="text-xl sm:text-2xl font-display font-semibold text-white mb-3">
                    {isAr ? "الأدلة العملية والأدوات" : "Practical UAE Guides & Tools"}
                  </h2>
                  <p className="text-sm text-slate-300 mb-5 leading-relaxed">
                    {isAr
                      ? "أدلة وقوائم تحقق وحاسبة ضريبة القيمة المضافة مبنية على الإرشادات الرسمية في الإمارات."
                      : "Reviewed guides, month-end checklists, and our UAE 5% VAT calculator referencing official FTA and MoF publications."}
                  </p>
                  <ul className="divide-y divide-white/[0.07] border border-white/[0.08] rounded-xl bg-[#070B15]/60 mb-6">
                    {PUBLISHED_RESOURCES.map((res) => (
                      <li key={res.slug}>
                        <Link
                          href={`${prefix}/resources/${res.slug}/`}
                          className="px-4 py-2.5 text-sm text-slate-200 hover:text-secondary hover:bg-white/[0.02] transition-colors flex items-center justify-between gap-2"
                        >
                          <span className="truncate">{res.content[lang].title}</span>
                          <ArrowIcon className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={`${prefix}/resources/`}
                  className="text-sm font-semibold text-secondary hover:text-amber-300 inline-flex items-center gap-1 transition-colors self-start"
                >
                  <span>{isAr ? "زيارة مركز المصادر" : "Browse resource hub"}</span>
                  <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </SectionReveal>

      <SectionReveal>
        <FAQ />
      </SectionReveal>

      <SectionReveal>
        <FinalCTA onOpenModal={openModal} />
      </SectionReveal>
        </>
      )}
    </PageLayout>
  );
}
