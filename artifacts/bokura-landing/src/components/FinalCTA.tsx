import { Link } from "wouter";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getBusinessConfig } from "@/config/business";

export function FinalCTA({ onOpenModal }: { onOpenModal: () => void }) {
  const { t, lang } = useLanguage();
  const business = getBusinessConfig();
  const isAr = lang === "ar";
  const prefix = isAr ? "/ar" : "";
  const ArrowIcon = isAr ? ChevronLeft : ChevronRight;

  return (
    <section className="py-16 sm:py-24 relative z-10">
      <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-7xl">
        <div className="surface-ledger relative overflow-hidden rounded-2xl p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8 border-t-2 border-t-primary/50">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-semibold text-[#F3F6FB] mb-3 tracking-[-0.02em] leading-[1.12]">
              {t.finalCta.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-[56ch] mb-4">
              {t.finalCta.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-300">
              <span>{isAr ? "ديرة، دبي، الإمارات العربية المتحدة" : "Deira, Dubai, UAE"}</span>
              {business.contact.email && (
                <a href={`mailto:${business.contact.email}`} className="text-primary hover:underline">
                  {business.contact.email}
                </a>
              )}
              {business.contact.phone && (
                <a
                  href={`tel:${business.contact.phone.replace(/\s+/g, "")}`}
                  dir="ltr"
                  className="text-secondary hover:underline tabular-nums inline-block"
                >
                  {business.contact.phone}
                </a>
              )}
            </div>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenModal}
              data-testid="button-final-cta"
              className="bg-primary text-slate-950 px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base hover:bg-sky-300 transition-colors inline-flex items-center justify-center gap-2 min-h-[48px] shadow-[0_8px_24px_-8px_rgba(56,189,248,0.5)]"
            >
              <span>{t.finalCta.cta}</span>
              <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
            <Link
              href={`${prefix}/contact/`}
              className="px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-200 hover:text-primary border border-white/[0.14] bg-white/[0.03] hover:bg-white/[0.07] transition-colors text-center inline-flex items-center justify-center min-h-[48px]"
            >
              {t.footer.deiraOffice}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
