import { Link } from "wouter";
import { useLanguage } from "@/context/LanguageContext";

export function Hero({ onOpenModal }: { onOpenModal: () => void }) {
  const { t, lang } = useLanguage();
  const servicesPath = lang === "ar" ? "/ar/services/" : "/services/";

  return (
    <section className="relative min-h-[86vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] md:w-[900px] h-[500px] sm:h-[700px] md:h-[900px] bg-primary/10 rounded-full blur-[140px] pointer-events-none"
      />

      <div className="container mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 liquid-glass px-4 py-2 rounded-full text-xs sm:text-sm text-primary font-semibold mb-7 border-primary/30">
            <span className="w-2 h-2 rounded-full bg-primary shrink-0" aria-hidden="true" />
            {t.hero.badge}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-[1.22] mb-5 tracking-tight">
            <span>{t.hero.title1}</span>{" "}
            {t.hero.title2 && (
              <>
                <br className="hidden sm:block" />
                <span>{t.hero.title2}</span>{" "}
              </>
            )}
            <span className="text-gradient-cyan block sm:inline">
              {t.hero.titleGradient}
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed px-2">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-12 sm:mb-14 px-4">
            <button
              type="button"
              onClick={onOpenModal}
              data-testid="button-hero-cta-primary"
              className="bg-primary text-black px-7 py-4 rounded-full font-semibold text-sm sm:text-base transition-all duration-200 hover:bg-primary/90 active:scale-95 text-center w-full sm:w-auto shadow-[0_0_24px_rgba(0,212,255,0.45)]"
            >
              {t.hero.ctaPrimary}
            </button>

            <Link
              href={servicesPath}
              data-testid="link-hero-cta-secondary"
              className="liquid-glass px-7 py-4 rounded-full font-semibold text-sm sm:text-base text-white hover:text-primary transition-colors text-center w-full sm:w-auto"
            >
              {t.hero.ctaSecondary}
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center items-center gap-3 sm:gap-x-8 sm:gap-y-4 text-xs sm:text-sm font-medium text-gray-300">
            {t.hero.badges.map((badge) => (
              <div key={badge} className="flex items-center justify-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" aria-hidden="true" />
                <span>{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#050508] to-transparent pointer-events-none"
      />
    </section>
  );
}
