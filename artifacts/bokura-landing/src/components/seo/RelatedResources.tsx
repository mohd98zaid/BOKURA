import { Link } from "wouter";
import { useLanguage } from "@/context/LanguageContext";
import { PUBLISHED_RESOURCES } from "@/content/resources";

export function RelatedResources({
  slugs,
  title,
}: {
  slugs: string[];
  title?: string;
}) {
  const { lang } = useLanguage();
  const resources = slugs
    .map((s) => PUBLISHED_RESOURCES.find((r) => r.slug === s))
    .filter((r): r is NonNullable<typeof r> => Boolean(r));

  if (resources.length === 0) return null;

  const heading =
    title ?? (lang === "ar" ? "أدلة ومصادر تعليمية ذات صلة" : "Related Guides & Resources");

  return (
    <section className="mt-10 pt-8 border-t border-white/10">
      <h2 className="text-xl sm:text-2xl font-display font-bold text-white mb-5">
        {heading}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {resources.map((res) => {
          const content = res.content[lang];
          const href = lang === "ar" ? `/ar/resources/${res.slug}/` : `/resources/${res.slug}/`;
          return (
            <Link
              key={res.slug}
              href={href}
              className="liquid-glass-gold p-5 block hover:border-secondary/60 transition-colors"
            >
              <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-secondary mb-1.5">
                {content.categoryLabel}
              </span>
              <h3 className="text-base font-display font-semibold text-white mb-2">
                {content.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                {content.shortSummary}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
