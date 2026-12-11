import { Link } from "wouter";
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
    <div className="liquid-glass p-4 sm:p-6 md:p-8 divide-y divide-primary/15">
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
          <p className="mt-3 text-gray-300 text-sm sm:text-base leading-relaxed">
            {faq.a}
          </p>
        </details>
      ))}
    </div>
  );
}

export function FAQ() {
  const { t, lang } = useLanguage();
  const prefix = lang === "ar" ? "/ar" : "";

  return (
    <section id="faq" className="py-16 sm:py-24 relative z-10">
      <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-3xl">
        <div className="text-center mb-8 sm:mb-12">
          <span className="inline-block text-xs sm:text-sm font-semibold text-primary uppercase tracking-widest mb-3">
            {t.faq.label}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-4">
            {t.faq.title} <span className="text-gradient-cyan">{t.faq.titleGradient}</span>
          </h2>
        </div>

        <FAQList items={t.faq.items} defaultOpenFirst />

        <div className="mt-6 text-center">
          <Link
            href={`${prefix}/faq/`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            {t.faq.viewAll} {lang === "ar" ? "←" : "→"}
          </Link>
        </div>
      </div>
    </section>
  );
}
