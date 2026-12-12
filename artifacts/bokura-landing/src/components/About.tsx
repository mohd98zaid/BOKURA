import { Link } from "wouter";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const highlightIcons = [
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
];

export function About() {
  const { t, lang } = useLanguage();
  const isAr = lang === "ar";
  const prefix = isAr ? "/ar" : "";
  const ArrowIcon = isAr ? ChevronLeft : ChevronRight;

  const monthlyCadence = isAr
    ? [
        {
          step: "1",
          title: "مراجعة الأرصدة الافتتاحية والوثائق",
          desc: "ترتيب الفواتير وكشوف البنوك وهيكل الكيان القانوني وتحديد المواعيد الضريبية.",
        },
        {
          step: "2",
          title: "القيد المحاسبي والمطابقة الشهرية",
          desc: "مطابقة البنوك والذمم وإعداد مسودة قائمة الدخل والميزانية والرواتب.",
        },
        {
          step: "3",
          title: "الإقرارات الضريبية والتقارير التنفيذية",
          desc: "تسليم إقرارات ضريبة القيمة المضافة وضريبة الشركات وتقارير الإدارة باللغتين.",
        },
      ]
    : [
        {
          step: "1",
          title: "Opening Balance & Document Onboarding",
          desc: "Align invoices, bank feeds, chart of accounts, and UAE tax deadlines.",
        },
        {
          step: "2",
          title: "Monthly Bookkeeping & Bank Reconciliation",
          desc: "Reconcile bank accounts, payables/receivables, and WPS payroll sheets.",
        },
        {
          step: "3",
          title: "Tax Schedules & Management Close Pack",
          desc: "Prepare VAT returns, Corporate Tax schedules, P&L, and Balance Sheet.",
        },
      ];

  return (
    <section id="about" className="py-16 sm:py-24 relative z-10">
      <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Narrative & Engagement Sequence */}
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-display font-semibold text-[#F3F6FB] mb-5 tracking-[-0.02em] leading-[1.12]">
              {t.about.title} {t.about.titleGradient}
            </h2>

            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed max-w-[60ch] mb-7">
              <p>{t.about.desc1}</p>
              <p>{t.about.desc2}</p>
            </div>

            {/* Real 3-step Monthly Operating Sequence */}
            <div className="mb-7 space-y-3">
              <h3 className="text-sm font-semibold text-secondary">
                {isAr ? "دورة العمل الشهرية مع فريقنا" : "How Monthly Engagements Run"}
              </h3>
              <ol className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {monthlyCadence.map((item) => (
                  <li
                    key={item.step}
                    className="rounded-xl border border-white/[0.08] bg-[#0B111E]/75 p-4"
                  >
                    <div className="w-6 h-6 rounded-md bg-primary/15 border border-primary/30 text-primary text-xs font-semibold flex items-center justify-center mb-2.5 tabular-nums">
                      {item.step}
                    </div>
                    <div className="text-sm font-semibold text-white mb-1">{item.title}</div>
                    <p className="text-xs text-slate-300/90 leading-relaxed">{item.desc}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-wrap gap-5 text-sm font-semibold">
              <Link
                href={`${prefix}/about/`}
                className="text-primary hover:text-sky-300 inline-flex items-center gap-1 transition-colors"
              >
                <span>{t.about.learnMore}</span>
                <ArrowIcon className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href={`${prefix}/locations/deira/`}
                className="text-secondary hover:text-amber-300 inline-flex items-center gap-1 transition-colors"
              >
                <span>{t.footer.deiraOffice}</span>
                <ArrowIcon className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Highlights & Metrics Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="surface-ledger rounded-2xl divide-y divide-white/[0.08]">
              {t.about.highlights.map((item, idx) => (
                <div key={idx} className="p-4 sm:p-5 flex gap-3.5 items-start">
                  <div className="w-8 h-8 flex items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary shrink-0 mt-0.5">
                    {highlightIcons[idx % highlightIcons.length]}
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-sm mb-1">{item.title}</h3>
                    <p className="text-slate-300/90 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {t.about.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-white/[0.09] bg-[#0B111E]/85 p-4"
                  data-testid={`stat-${idx}`}
                >
                  <div className="text-lg sm:text-xl font-display font-semibold text-primary tabular-nums mb-0.5">
                    {stat.value}
                  </div>
                  <div className="text-slate-300 text-xs">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
