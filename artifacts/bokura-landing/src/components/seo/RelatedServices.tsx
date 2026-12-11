import { Link } from "wouter";
import { useLanguage } from "@/context/LanguageContext";
import { PUBLISHED_SERVICES } from "@/content/services";

export function RelatedServices({
  slugs,
  title,
}: {
  slugs: string[];
  title?: string;
}) {
  const { lang } = useLanguage();
  const services = slugs
    .map((s) => PUBLISHED_SERVICES.find((svc) => svc.slug === s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  if (services.length === 0) return null;

  const heading =
    title ?? (lang === "ar" ? "خدمات محاسبية ذات صلة" : "Related Accounting Services");

  return (
    <section className="mt-12 pt-8 border-t border-white/10">
      <h2 className="text-xl sm:text-2xl font-display font-bold text-white mb-5">
        {heading}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {services.map((svc) => {
          const content = svc.content[lang];
          const href = lang === "ar" ? `/ar/services/${svc.slug}/` : `/services/${svc.slug}/`;
          return (
            <Link
              key={svc.slug}
              href={href}
              className="liquid-glass p-5 block hover:border-primary/50 transition-colors"
            >
              <h3 className="text-base font-display font-semibold text-white mb-2">
                {content.name}
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-3">
                {content.shortDesc}
              </p>
              <span className="text-xs font-semibold text-primary">
                {lang === "ar" ? "عرض تفاصيل الخدمة ←" : "Explore service →"}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
