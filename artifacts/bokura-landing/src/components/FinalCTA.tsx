import { useLanguage } from "@/context/LanguageContext";

export function FinalCTA({ onOpenModal }: { onOpenModal: () => void }) {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-24 relative z-10">
      <div className="container mx-auto px-5 sm:px-6 lg:px-8">
        <div className="liquid-glass-static relative overflow-hidden rounded-2xl sm:rounded-3xl p-8 sm:p-12 md:p-16 text-center">
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-r from-primary/15 via-secondary/10 to-primary/15 blur-[80px] pointer-events-none"
          />

          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="inline-block text-xs sm:text-sm font-semibold text-primary uppercase tracking-widest mb-4">
              {t.finalCta.label}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-4 sm:mb-6 leading-tight">
              {t.finalCta.title}
            </h2>
            <p className="text-sm sm:text-base md:text-xl text-gray-300 mb-8 sm:mb-10 max-w-xl mx-auto leading-relaxed">
              {t.finalCta.subtitle}
            </p>
            <button
              type="button"
              onClick={onOpenModal}
              data-testid="button-final-cta"
              className="bg-primary text-black px-8 sm:px-10 py-4 rounded-full font-bold text-base sm:text-lg shadow-[0_0_24px_rgba(0,212,255,0.45)] hover:bg-primary/90 transition-all duration-200 w-full sm:w-auto"
            >
              {t.finalCta.cta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
