import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { useLanguage } from "@/context/LanguageContext";
import { corePagesCopy } from "@/content/pages";

export default function NotFound() {
  const { lang } = useLanguage();
  const prefix = lang === "ar" ? "/ar" : "";
  const copy = corePagesCopy.notFound[lang];

  return (
    <PageLayout currentPath={prefix ? "/ar/404/" : "/404/"}>
      <div className="pt-36 pb-24 relative z-10">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-xl text-center">
          <div className="liquid-glass-static p-8 sm:p-10 rounded-2xl border border-primary/25">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">
              404
            </span>
            <h1 className="text-2xl sm:text-4xl font-display font-bold text-white mb-4">
              {copy.h1}
            </h1>
            <p className="text-sm sm:text-base text-gray-300 mb-8 leading-relaxed">
              {copy.subtitle}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href={prefix ? "/ar/" : "/"}
                className="bg-primary text-black font-semibold px-6 py-3 rounded-full text-sm"
              >
                {lang === "ar" ? "العودة للرئيسية" : "Go to Homepage"}
              </Link>
              <Link
                href={`${prefix}/services/`}
                className="liquid-glass px-6 py-3 rounded-full text-sm font-semibold text-white hover:text-primary"
              >
                {lang === "ar" ? "استعرض الخدمات" : "View Services"}
              </Link>
              <Link
                href={`${prefix}/contact/`}
                className="liquid-glass px-6 py-3 rounded-full text-sm font-semibold text-white hover:text-primary"
              >
                {lang === "ar" ? "تواصل معنا" : "Contact Us"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
