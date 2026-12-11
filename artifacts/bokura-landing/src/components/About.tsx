import { Link } from "wouter";
import { useLanguage } from "@/context/LanguageContext";

const highlightIcons = [
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
];

export function About() {
  const { t, lang } = useLanguage();
  const prefix = lang === "ar" ? "/ar" : "";

  return (
    <section id="about" className="py-16 sm:py-24 relative z-10">
      <div className="container mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <span className="inline-block text-xs sm:text-sm font-semibold text-primary uppercase tracking-widest mb-3">
              {t.about.label}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-4 leading-tight">
              {t.about.title}{" "}
              <span className="text-gradient-cyan">{t.about.titleGradient}</span>
            </h2>
          </div>

          <div className="liquid-glass-static p-6 sm:p-8 md:p-10 relative overflow-hidden rounded-2xl mb-6">
            <div className="relative z-10 space-y-4">
              <p className="text-gray-200 text-sm sm:text-base lg:text-lg leading-relaxed">
                {t.about.desc1}
              </p>
              <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed">
                {t.about.desc2}
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-sm font-semibold">
                <Link href={`${prefix}/about/`} className="text-primary hover:underline">
                  {t.about.learnMore} {lang === "ar" ? "←" : "→"}
                </Link>
                <Link href={`${prefix}/locations/deira/`} className="text-secondary hover:underline">
                  {t.footer.deiraOffice} {lang === "ar" ? "←" : "→"}
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            {t.about.highlights.map((item, idx) => (
              <div key={idx} className="liquid-glass p-5 flex gap-3 items-start">
                <div className="w-9 h-9 flex items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary shrink-0">
                  {highlightIcons[idx % highlightIcons.length]}
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-1">{item.title}</h3>
                  <p className="text-gray-300 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {t.about.stats.map((stat, idx) => (
              <div key={idx} className="liquid-glass p-4 sm:p-5 text-center" data-testid={`stat-${idx}`}>
                <div className="text-xl sm:text-2xl font-display font-bold text-gradient-cyan mb-1">
                  {stat.value}
                </div>
                <div className="text-gray-300 text-xs sm:text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
