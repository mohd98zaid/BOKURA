import { Link } from "wouter";
import type { BreadcrumbItem } from "@/seo/routes";
import { useLanguage } from "@/context/LanguageContext";

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const { lang } = useLanguage();
  if (items.length <= 1) return null;

  return (
    <nav aria-label={lang === "ar" ? "مسار التنقل" : "Breadcrumb"} className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-400">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-2">
              {idx > 0 && (
                <span aria-hidden="true" className="text-gray-600">
                  {lang === "ar" ? "‹" : "/"}
                </span>
              )}
              {isLast ? (
                <span aria-current="page" className="text-primary font-medium">
                  {item.label}
                </span>
              ) : (
                <Link href={item.path} className="hover:text-white transition-colors">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
