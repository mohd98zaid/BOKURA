import { Link } from "wouter";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { FAQItem } from "@/content/types";

export function FAQList({
  items,
  defaultOpenFirst = false,
}: {
  items: FAQItem[];
  defaultOpenFirst?: boolean;
}) {
  return (
    <div className="surface-ledger rounded-2xl p-4 sm:p-6 divide-y divide-white/[0.08]">
      {items.map((faq, idx) => (
        <details
          key={idx}
          open={defaultOpenFirst && idx === 0}
          className="group py-4 first:pt-1 last:pb-1"
        >
          <summary
            data-testid={`faq-trigger-${idx}`}
            className="flex cursor-pointer list-none items-center justify-between gap-4 text-start text-white hover:text-primary transition-colors font-medium text-sm sm:text-base"
          >
            <span>{faq.q}</span>
            <svg
              className="w-5 h-5 shrink-0 text-primary transition-transform duration-200 group-open:rotate-180"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
            {faq.a}
          </p>
        </details>
      ))}
    </div>
  );
}

export function FAQ() {
  const { t, lang } = useLanguage();
  const isAr = lang === "ar";
  const prefix = isAr ? "/ar" : "";
  const ArrowIcon = isAr ? ChevronLeft : ChevronRight;

  return (
    <section id="faq" className="py-16 sm:py-24 relative z-10">
      <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <h2 className="text-3xl sm:text-4xl font-display font-semibold text-[#F3F6FB] mb-4 tracking-[-0.02em] leading-[1.12]">
              {t.faq.title} {t.faq.titleGradient}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              {isAr
                ? "إجابات مباشرة حول مسك الدفاتر وضريبة القيمة المضافة وضريبة الشركات في الإمارات."
                : "Direct answers on UAE bookkeeping requirements, VAT filing, Corporate Tax preparation, and WPS payroll."}
            </p>
            <Link
              href={`${prefix}/faq/`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-sky-300 transition-colors"
            >
              <span>{t.faq.viewAll}</span>
              <ArrowIcon className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-8">
            <FAQList items={t.faq.items} defaultOpenFirst />
          </div>
        </div>
      </div>
    </section>
  );
}
