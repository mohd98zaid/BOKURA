import { Link } from "wouter";
import { useLanguage } from "@/context/LanguageContext";
import { getBusinessConfig } from "@/config/business";
import { PUBLISHED_SERVICES } from "@/content/services";
import { trackAnalyticsEvent } from "@/lib/analytics";

export function Footer() {
  const { t, lang } = useLanguage();
  const business = getBusinessConfig();
  const prefix = lang === "ar" ? "/ar" : "";

  const featuredServices = PUBLISHED_SERVICES.slice(0, 5);

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#05080F]/95 backdrop-blur-xl pt-12 sm:pt-16 pb-24 lg:pb-8">
      <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-12">
          <div>
            <Link href={prefix ? "/ar/" : "/"} className="flex items-center gap-3 mb-3">
              <div className="h-12 w-12 rounded-full overflow-hidden ring-1 ring-secondary/50 shrink-0 bg-black/40">
                <img
                  src="/bokura-logo-footer.webp"
                  alt="BOKURA Accounting and Bookkeeping L.L.C Logo"
                  width={48}
                  height={48}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span className="text-2xl font-display font-bold tracking-wider text-white">
                BOKURA<span className="text-primary">.</span>
              </span>
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              {t.footer.description}
            </p>
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <span className="w-2 h-2 rounded-full bg-primary shrink-0" aria-hidden="true" />
              {t.footer.accepting}
            </div>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              {t.footer.servicesHeading}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {featuredServices.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`${prefix}/services/${svc.slug}/`}
                    className="text-gray-300 hover:text-primary transition-colors"
                  >
                    {svc.content[lang].name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={`${prefix}/services/`} className="text-primary font-medium hover:underline">
                  {t.services.viewAll}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              {t.footer.companyHeading}
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href={`${prefix}/industries/`} className="text-gray-300 hover:text-primary transition-colors">
                  {t.nav.industries}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/resources/`} className="text-gray-300 hover:text-primary transition-colors">
                  {t.nav.resources}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/locations/deira/`} className="text-gray-300 hover:text-primary transition-colors">
                  {t.footer.deiraOffice}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/about/`} className="text-gray-300 hover:text-primary transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/faq/`} className="text-gray-300 hover:text-primary transition-colors">
                  {t.nav.faq}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              {t.footer.contact}
            </h2>
            <ul className="space-y-2.5 text-gray-300 text-sm">
              <li>
                <Link href={`${prefix}/locations/deira/`} className="hover:text-primary transition-colors">
                  {business.contact.streetAddress
                    ? `${business.contact.streetAddress}, ${t.footer.locationLabel}`
                    : t.footer.locationLabel}
                </Link>
              </li>
              {business.contact.email && (
                <li>
                  <a
                    href={`mailto:${business.contact.email}`}
                    onClick={() => trackAnalyticsEvent("email_click", { lang })}
                    className="hover:text-primary transition-colors break-all"
                  >
                    {business.contact.email}
                  </a>
                </li>
              )}
              {business.contact.phone && (
                <li>
                  <a
                    href={`tel:${business.contact.phone.replace(/\s+/g, "")}`}
                    dir="ltr"
                    onClick={() => trackAnalyticsEvent("phone_click", { lang })}
                    className="hover:text-primary transition-colors inline-block tabular-nums"
                  >
                    {business.contact.phone}
                  </a>
                </li>
              )}
              <li>
                <Link
                  href={`${prefix}/contact/`}
                  onClick={() => trackAnalyticsEvent("contact_click", { lang, cta_location: "footer" })}
                  className="inline-block text-primary font-medium hover:underline"
                >
                  {t.footer.requestQuote}
                </Link>
              </li>
            </ul>
            <p className="text-xs text-gray-400 mt-3 leading-relaxed">
              {t.footer.contactNote}
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-gray-400 text-xs">
          <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
          <div className="flex flex-wrap gap-5">
            <Link href={`${prefix}/privacy-policy/`} className="hover:text-white transition-colors">
              {t.footer.privacy}
            </Link>
            <Link href={`${prefix}/terms-and-conditions/`} className="hover:text-white transition-colors">
              {t.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
