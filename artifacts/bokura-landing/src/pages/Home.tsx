import { useState } from "react";
import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { ProblemSection } from "@/components/ProblemSection";
import { WhyUs } from "@/components/WhyUs";
import { About } from "@/components/About";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { SectionReveal } from "@/components/SectionReveal";
import { InquireModal } from "@/components/InquireModal";
import { useLanguage } from "@/context/LanguageContext";
import { PUBLISHED_INDUSTRIES } from "@/content/industries";
import { PUBLISHED_RESOURCES } from "@/content/resources";

export default function Home() {
  const [heroModalOpen, setHeroModalOpen] = useState(false);
  const { lang } = useLanguage();
  const prefix = lang === "ar" ? "/ar" : "";

  return (
    <PageLayout currentPath={lang === "ar" ? "/ar/" : "/"}>
      <Hero onOpenModal={() => setHeroModalOpen(true)} />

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
        <section className="py-12 sm:py-16 relative z-10">
          <div className="container mx-auto px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="liquid-glass-static p-6 sm:p-8 rounded-2xl">
                <h2 className="text-xl sm:text-2xl font-display font-bold text-white mb-3">
                  {lang === "ar" ? "القطاعات التي نخدمها" : "UAE Industries We Support"}
                </h2>
                <p className="text-sm text-gray-300 mb-5">
                  {lang === "ar"
                    ? "حلول محاسبية متكيفة مع متطلبات البر الرئيسي والمناطق الحرة والتجزئة والتجارة الإلكترونية."
                    : "Accounting, VAT, and Corporate Tax workflows tailored for mainland LLCs, free zone entities, startups, retail, ecommerce, and trading firms."}
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {PUBLISHED_INDUSTRIES.map((ind) => (
                    <Link
                      key={ind.slug}
                      href={`${prefix}/industries/${ind.slug}/`}
                      className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/15 text-gray-200 hover:border-primary/50 hover:text-primary transition-colors"
                    >
                      {ind.content[lang].name}
                    </Link>
                  ))}
                </div>
                <Link
                  href={`${prefix}/industries/`}
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  {lang === "ar" ? "استعرض جميع القطاعات ←" : "Explore all industries →"}
                </Link>
              </div>

              <div className="liquid-glass-static p-6 sm:p-8 rounded-2xl">
                <h2 className="text-xl sm:text-2xl font-display font-bold text-white mb-3">
                  {lang === "ar" ? "الأدلة العملية والأدوات" : "Practical UAE Guides & Tools"}
                </h2>
                <p className="text-sm text-gray-300 mb-5">
                  {lang === "ar"
                    ? "أدلة وقوائم تحقق وحاسبة ضريبة القيمة المضافة مبنية على الإرشادات الرسمية في الإمارات."
                    : "Reviewed guides, month-end checklists, and our UAE 5% VAT calculator referencing official FTA and MoF publications."}
                </p>
                <ul className="space-y-2 mb-5">
                  {PUBLISHED_RESOURCES.map((res) => (
                    <li key={res.slug}>
                      <Link
                        href={`${prefix}/resources/${res.slug}/`}
                        className="text-sm text-gray-200 hover:text-secondary transition-colors inline-flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" aria-hidden="true" />
                        {res.content[lang].title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`${prefix}/resources/`}
                  className="text-sm font-semibold text-secondary hover:underline"
                >
                  {lang === "ar" ? "زيارة مركز المصادر ←" : "Browse resource hub →"}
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
        <FinalCTA onOpenModal={() => setHeroModalOpen(true)} />
      </SectionReveal>

      <InquireModal
        open={heroModalOpen}
        onOpenChange={setHeroModalOpen}
        sourcePath={lang === "ar" ? "/ar/" : "/"}
      />
    </PageLayout>
  );
}
