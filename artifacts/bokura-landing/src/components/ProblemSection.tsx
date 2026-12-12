import { AlertCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function ProblemSection() {
  const { t, lang } = useLanguage();
  const isAr = lang === "ar";

  return (
    <section className="py-16 sm:py-24 relative z-10 overflow-hidden">
      <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-7xl">
        <div className="surface-ledger rounded-2xl p-6 sm:p-10 lg:p-12 border-s-2 border-s-secondary/70">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-semibold text-[#F3F6FB] mb-4 leading-[1.15] tracking-[-0.02em]">
                {t.problem.title1} {t.problem.titleRed} {t.problem.title2}
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-[48ch] mb-5">
                {t.problem.subtitle}
              </p>
              <p className="text-xs sm:text-sm text-secondary font-medium">
                {isAr
                  ? "ضبط السجلات الشهرية يمنع أخطاء المطابقة ويُبقي ملفات الضرائب جاهزة للمراجعة."
                  : "Consistent monthly reconciliations protect VAT filings, Corporate Tax schedules, and cash flow clarity."}
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-white/[0.08] border border-white/[0.08] rounded-xl bg-[#070B15]/75">
              {t.problem.items.map((problem, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3.5 px-4 sm:px-5 py-3.5 sm:py-4"
                  data-testid={`item-problem-${idx}`}
                >
                  <AlertCircle className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                  <span className="text-slate-200 font-medium text-sm sm:text-base">{problem}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
