import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Briefcase, Building2, BookOpen, ShieldCheck, PhoneCall } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getAlternatePath } from "@/seo/routes";
import { trackAnalyticsEvent } from "@/lib/analytics";

export function Navbar({ onOpenModal }: { onOpenModal: () => void }) {
  const [scrolled, setScrolled] = useState(false);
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

  const prefix = lang === "ar" ? "/ar" : "";
  const homePath = lang === "ar" ? "/ar/" : "/";
  const alternateLang = lang === "en" ? "ar" : "en";
  const alternateUrl = getAlternatePath(location || homePath, alternateLang);

  const navLinks = [
    {
      name: t.nav.services,
      shortName: lang === "ar" ? "الخدمات" : "Services",
      href: `${prefix}/services/`,
      icon: Briefcase,
    },
    {
      name: t.nav.industries,
      shortName: lang === "ar" ? "القطاعات" : "Industries",
      href: `${prefix}/industries/`,
      icon: Building2,
    },
    {
      name: t.nav.resources,
      shortName: lang === "ar" ? "المصادر" : "Resources",
      href: `${prefix}/resources/`,
      icon: BookOpen,
    },
    {
      name: t.nav.about,
      shortName: lang === "ar" ? "من نحن" : "About",
      href: `${prefix}/about/`,
      icon: ShieldCheck,
    },
    {
      name: t.nav.contact,
      shortName: lang === "ar" ? "تواصل" : "Contact",
      href: `${prefix}/contact/`,
      icon: PhoneCall,
    },
  ];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:bg-primary focus:text-black focus:px-4 focus:py-2 focus:rounded-lg focus:font-semibold"
      >
        {t.nav.skipToContent}
      </a>

      {/* Fixed Top Bar */}
      <header
        dir="ltr"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "py-2 sm:py-3" : "py-3 sm:py-5"
        }`}
      >
        <div className="container mx-auto px-3 sm:px-6 lg:px-8 max-w-7xl">
          <div
            className={`relative flex items-center justify-between gap-2 rounded-2xl px-3 sm:px-6 py-2.5 overflow-hidden transition-all duration-300 ${
              scrolled
                ? "navbar-scrolled bg-[#080D19]/92 backdrop-blur-2xl border border-white/[0.14]"
                : "bg-[#080D19]/65 backdrop-blur-md border border-white/[0.08]"
            }`}
          >
            <Link
              href={homePath}
              className="relative z-20 flex items-center gap-2 sm:gap-3.5 group shrink-0 min-w-0"
              data-testid="link-logo"
            >
              <div className="logo-ring-animated h-9 w-9 sm:h-14 sm:w-14 rounded-full overflow-hidden ring-2 ring-secondary/60 shrink-0 transition-transform duration-300 group-hover:scale-105 bg-black/40 relative">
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
                <span className="text-base sm:text-2xl font-display font-bold tracking-wider text-white whitespace-nowrap">
                  BOKURA<span className="text-primary">.</span>
                </span>
                <span className="hidden sm:block text-[9px] tracking-[0.16em] text-gray-300 font-medium uppercase mt-0.5 whitespace-nowrap">
                  Accounting &amp; Bookkeeping L.L.C
                </span>
              </div>
            </Link>

            {/* Desktop inline links */}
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

            {/* Desktop Actions */}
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
                className="bg-primary text-slate-950 px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-sky-300 transition-colors shadow-[0_6px_18px_-6px_rgba(56,189,248,0.5)] whitespace-nowrap min-w-[124px] text-center"
              >
                {t.nav.inquire}
              </button>
            </div>

            {/* Mobile Top Actions (Language Toggle + Quick Inquiry, no hamburger menu) */}
            <div className="relative z-20 flex lg:hidden items-center gap-1.5 sm:gap-2.5 shrink-0">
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
                className="liquid-glass px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-semibold text-slate-200 border border-white/15 min-w-[50px] sm:min-w-[58px] text-center whitespace-nowrap"
              >
                {lang === "en" ? "العربية" : "EN"}
              </Link>
              <button
                type="button"
                onClick={onOpenModal}
                data-testid="button-nav-mobile-inquire"
                className="bg-primary text-slate-950 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl font-semibold text-[11px] sm:text-xs hover:bg-sky-300 transition-colors shadow-[0_4px_14px_-4px_rgba(56,189,248,0.55)] whitespace-nowrap min-h-[34px] sm:min-h-[38px]"
              >
                {t.nav.inquire}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Floating Bottom Navbar */}
      <nav
        id="mobile-floating-navbar"
        dir={lang === "ar" ? "rtl" : "ltr"}
        aria-label={lang === "ar" ? "شريط التنقل العائم" : "Floating navigation bar"}
        className="fixed bottom-3 inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-[460px] z-40 lg:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        <div className="grid grid-cols-5 gap-0.5 rounded-2xl p-1.5 bg-[#0A111F]/92 backdrop-blur-2xl border border-white/[0.14] shadow-[0_14px_40px_-10px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.08)]">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const normalizedLoc = location === "/" || location === "/ar/" ? location : `${location.replace(/\/+$/, "")}/`;
            const isActive =
              normalizedLoc === link.href ||
              (link.href !== "/" && link.href !== "/ar/" && normalizedLoc.startsWith(link.href));

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                data-testid={`floating-nav-${link.href.split("/").filter(Boolean).pop() || "home"}`}
                className={`flex flex-col items-center justify-center gap-1 py-2 px-0.5 sm:px-1 rounded-xl min-h-[48px] transition-colors ${
                  isActive
                    ? "bg-primary/15 text-primary border border-primary/30"
                    : "text-slate-300 hover:text-white hover:bg-white/[0.05] border border-transparent"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="text-[9px] min-[360px]:text-[10px] sm:text-[11px] font-medium leading-none truncate max-w-full">
                  {link.shortName}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
