import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useLanguage } from "@/context/LanguageContext";
import { getAlternatePath } from "@/seo/routes";
import { trackAnalyticsEvent } from "@/lib/analytics";

export function Navbar({ onOpenModal }: { onOpenModal: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, lang } = useLanguage();
  const [location] = useLocation();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const prefix = lang === "ar" ? "/ar" : "";
  const homePath = lang === "ar" ? "/ar/" : "/";
  const alternateLang = lang === "en" ? "ar" : "en";
  const alternateUrl = getAlternatePath(location || homePath, alternateLang);

  const navLinks = [
    { name: t.nav.services, href: `${prefix}/services/` },
    { name: t.nav.industries, href: `${prefix}/industries/` },
    { name: t.nav.resources, href: `${prefix}/resources/` },
    { name: t.nav.about, href: `${prefix}/about/` },
    { name: t.nav.contact, href: `${prefix}/contact/` },
  ];

  const isGlassActive = scrolled || mobileMenuOpen;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:bg-primary focus:text-black focus:px-4 focus:py-2 focus:rounded-lg focus:font-semibold"
      >
        {t.nav.skipToContent}
      </a>

      <header
        dir="ltr"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "py-2 sm:py-3" : "py-3 sm:py-5"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`relative flex items-center justify-between rounded-2xl px-4 sm:px-6 py-2.5 overflow-hidden transition-all duration-300 ${
              isGlassActive
                ? "navbar-scrolled bg-black/80 backdrop-blur-2xl border border-primary/25"
                : "bg-black/35 backdrop-blur-md border border-white/10"
            }`}
          >
            <Link
              href={homePath}
              className="relative z-20 flex items-center gap-3 sm:gap-3.5 group shrink-0"
              data-testid="link-logo"
            >
              <div className="logo-ring-animated h-12 w-12 sm:h-14 sm:w-14 rounded-full overflow-hidden ring-2 ring-secondary/60 shrink-0 transition-transform duration-300 group-hover:scale-105 bg-black/40 relative">
                <img
                  src="/bokura-logo-navbar.webp"
                  alt="BOKURA Accounting and Bookkeeping L.L.C Logo"
                  width={56}
                  height={56}
                  className="h-full w-full object-cover"
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-xl sm:text-2xl font-display font-bold tracking-wider text-white whitespace-nowrap">
                  BOKURA<span className="text-primary">.</span>
                </span>
                <span className="text-[8px] sm:text-[9px] tracking-[0.16em] text-gray-300 font-medium uppercase mt-0.5 whitespace-nowrap">
                  Accounting &amp; Bookkeeping L.L.C
                </span>
              </div>
            </Link>

            <nav
              dir={lang === "ar" ? "rtl" : "ltr"}
              aria-label={lang === "ar" ? "التنقل الرئيسي" : "Main navigation"}
              className="relative z-20 hidden lg:flex items-center gap-6"
            >
              {navLinks.map((link) => {
                const isActive = location === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                      isActive ? "text-primary" : "text-gray-200 hover:text-primary"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            <div className="relative z-20 hidden lg:flex items-center gap-3 shrink-0">
              <Link
                href={alternateUrl}
                hrefLang={alternateLang === "ar" ? "ar-AE" : "en-AE"}
                onClick={() =>
                  trackAnalyticsEvent("language_switch", {
                    lang,
                    target_lang: alternateLang,
                    page_path: location,
                  })
                }
                data-testid="button-lang-toggle"
                className="liquid-glass px-3.5 py-1.5 rounded-full text-xs font-semibold text-gray-200 hover:text-white border border-white/15 hover:border-primary/50 transition-all min-w-[78px] text-center whitespace-nowrap"
              >
                {lang === "en" ? "العربية" : "English"}
              </Link>
              <button
                type="button"
                onClick={onOpenModal}
                data-testid="button-nav-inquire"
                className="bg-primary text-black px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-primary/90 transition-all shadow-[0_0_18px_rgba(0,212,255,0.4)] whitespace-nowrap min-w-[124px] text-center"
              >
                {t.nav.inquire}
              </button>
            </div>

            <div className="relative z-20 flex lg:hidden items-center gap-2 shrink-0">
              <Link
                href={alternateUrl}
                hrefLang={alternateLang === "ar" ? "ar-AE" : "en-AE"}
                onClick={() =>
                  trackAnalyticsEvent("language_switch", {
                    lang,
                    target_lang: alternateLang,
                    page_path: location,
                  })
                }
                data-testid="button-lang-toggle-mobile"
                className="liquid-glass px-3 py-1.5 rounded-full text-xs font-semibold text-gray-200 border border-white/15 min-w-[58px] text-center whitespace-nowrap"
              >
                {lang === "en" ? "العربية" : "EN"}
              </Link>
              <button
                type="button"
                className="text-white p-2 rounded-xl hover:bg-white/10 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                data-testid="button-mobile-menu"
                aria-label={t.nav.menuLabel}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          dir={lang === "ar" ? "rtl" : "ltr"}
          className="fixed top-[76px] left-3 right-3 z-40 rounded-2xl overflow-hidden lg:hidden border border-primary/25 shadow-2xl bg-[#07070f]/98 backdrop-blur-xl"
        >
          <nav aria-label={lang === "ar" ? "قائمة الجوال" : "Mobile navigation"} className="p-5 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-gray-200 hover:text-primary hover:bg-white/5 transition-colors px-3 py-3 rounded-xl border-s-2 border-transparent hover:border-primary/60"
              >
                {link.name}
              </Link>
            ))}
            <div className="h-px my-2 bg-primary/15" />
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal();
              }}
              data-testid="button-nav-mobile-inquire"
              className="mt-1 bg-primary text-black px-6 py-3.5 rounded-xl font-bold text-base w-full"
            >
              {t.nav.inquireFree}
            </button>
          </nav>
        </div>
      )}
    </>
  );
}
