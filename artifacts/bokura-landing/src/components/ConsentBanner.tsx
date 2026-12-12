import { useEffect, useState } from "react";
import { Link } from "wouter";
import { getSiteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";
import { getAnalyticsConsent, setAnalyticsConsent, ensureAnalyticsLoaded } from "@/lib/analytics";

export function ConsentBanner() {
  const { lang } = useLanguage();
  const site = getSiteConfig();
  const [visible, setVisible] = useState(false);

  const hasAnalyticsConfigured = Boolean(
    site.analytics.ga4MeasurementId || site.analytics.clarityProjectId,
  );

  useEffect(() => {
    if (!hasAnalyticsConfigured) return;
    const current = getAnalyticsConsent();
    if (current === "unset") {
      setVisible(true);
    } else if (current === "granted") {
      ensureAnalyticsLoaded(site.analytics);
    }
  }, [hasAnalyticsConfigured, site.analytics.ga4MeasurementId, site.analytics.clarityProjectId]);

  if (!hasAnalyticsConfigured || !visible) return null;

  const privacyHref = lang === "ar" ? "/ar/privacy-policy/" : "/privacy-policy/";

  const handleChoice = (choice: "granted" | "denied") => {
    setAnalyticsConsent(choice);
    if (choice === "granted") {
      ensureAnalyticsLoaded(site.analytics);
    }
    setVisible(false);
  };

  return (
    <aside
      aria-label={lang === "ar" ? "تفضيلات الخصوصية" : "Privacy preferences"}
      className="fixed bottom-24 lg:bottom-4 start-4 end-4 sm:end-auto sm:max-w-md z-50 rounded-2xl border border-primary/25 bg-[#07070f]/95 backdrop-blur-xl p-4 shadow-2xl"
    >
      <p className="text-xs text-gray-200 leading-relaxed mb-3">
        {lang === "ar"
          ? "نستخدم تحليلات محدودة خالية من البيانات الشخصية لفهم أداء صفحاتنا عند موافقتك."
          : "We use privacy-safe, PII-free analytics to measure page performance only with your consent."}{" "}
        <Link href={privacyHref} className="text-primary underline">
          {lang === "ar" ? "سياسة الخصوصية" : "Privacy Policy"}
        </Link>
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => handleChoice("granted")}
          className="bg-primary text-black text-xs font-semibold px-3.5 py-1.5 rounded-lg"
        >
          {lang === "ar" ? "موافق" : "Accept"}
        </button>
        <button
          type="button"
          onClick={() => handleChoice("denied")}
          className="border border-white/15 text-gray-200 text-xs px-3.5 py-1.5 rounded-lg hover:bg-white/5"
        >
          {lang === "ar" ? "رفض" : "Decline"}
        </button>
      </div>
    </aside>
  );
}
