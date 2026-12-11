import { createContext, useContext, useEffect, ReactNode } from "react";
import { useLocation } from "wouter";
import { type Lang, type Translations, translations } from "@/i18n/translations";
import { detectLangFromPath, getLocaleForLang } from "@/config/site";

interface LanguageContextType {
  lang: Lang;
  locale: "en-AE" | "ar-AE";
  t: Translations;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  locale: "en-AE",
  t: translations.en,
  isRTL: false,
});

export function LanguageProvider({
  children,
  forcedLang,
}: {
  children: ReactNode;
  forcedLang?: Lang;
}) {
  const [location] = useLocation();
  const lang: Lang = forcedLang ?? detectLangFromPath(location || "/");
  const isRTL = lang === "ar";
  const locale = getLocaleForLang(lang);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
      document.documentElement.dir = isRTL ? "rtl" : "ltr";
    }
  }, [locale, isRTL]);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        locale,
        t: translations[lang],
        isRTL,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
