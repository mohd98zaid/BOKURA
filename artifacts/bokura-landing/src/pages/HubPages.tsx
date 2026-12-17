import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { useLanguage } from "@/context/LanguageContext";
import { corePagesCopy } from "@/content/pages";
import { PUBLISHED_SERVICES } from "@/content/services";
import { PUBLISHED_INDUSTRIES } from "@/content/industries";
import { PUBLISHED_RESOURCES } from "@/content/resources";
import { findRouteByPath } from "@/seo/routes";

export function ServicesHubPage() {
  const { lang } = useLanguage();
  const prefix = lang === "ar" ? "/ar" : "";
  const path = `${prefix}/services/`;
  const copy = corePagesCopy.servicesHub[lang];
  const route = findRouteByPath(path);

  return (
    <PageLayout currentPath={path}>
      {({ openModal }) => (
        <div className="pt-28 sm:pt-32 pb-16 sm:pb-24 relative z-10">
          <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl">
            {route && <Breadcrumbs items={route.breadcrumbs} />}
            <header className="mb-12 max-w-3xl">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-4">
                {copy.h1}
              </h1>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-6">{copy.subtitle}</p>
              <button
                type="button"
                onClick={openModal}
                className="bg-primary text-black px-6 py-3 rounded-full text-sm font-semibold"
              >
                {lang === "ar" ? "اطلب عرض سعر محاسبي" : "Request a Consultation"}
              </button>
            </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PUBLISHED_SERVICES.map((svc) => {
              const content = svc.content[lang];
              return (
                <Link
                  key={svc.slug}
                  href={`${prefix}/services/${svc.slug}/`}
                  className="liquid-glass p-6 flex flex-col justify-between hover:border-primary/50"
                >
                  <div>
                    <h2 className="text-lg font-display font-semibold text-white mb-2">
                      {content.name}
                    </h2>
                    <p className="text-sm text-gray-300 leading-relaxed mb-4">
                      {content.shortDesc}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-primary">
                    {lang === "ar" ? "تفاصيل الخدمة ←" : "View service details →"}
                  </span>
                </Link>
              );
            })}
          </div>

          <section className="mt-10 surface-ledger p-6 sm:p-8 rounded-2xl grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-lg font-display font-bold text-white mb-2">
                {lang === "ar"
                  ? "كيف نُنسّق خدمات المحاسبة والضرائب الشهرية؟"
                  : "How Monthly Accounting & Compliance Schedules Work"}
              </h2>
              <p className="text-sm text-gray-300 leading-relaxed">
                {lang === "ar"
                  ? "تجمع حزمنا الشهرية بين مسك الدفاتر، ومطابقة الحسابات المصرفية، وتجهيز ملفات ضريبة القيمة المضافة ربع السنوية، وحسابات ضريبة الشركات، وجداول رواتب نظام حماية الأجور لتجنب العمل المتراكم بنهاية العام."
                  : "Our retainers align daily bookkeeping, bank reconciliations, quarterly VAT 201 schedules, Corporate Tax record-keeping, and MoHRE WPS payroll timelines under one recurring monthly workflow—preventing year-end cleanups."}
              </p>
            </div>
            <div>
              <h2 className="text-lg font-display font-bold text-white mb-2">
                {lang === "ar"
                  ? "التغطية في دبي والإمارات السبع"
                  : "Deira Office & Remote UAE Delivery"}
              </h2>
              <p className="text-sm text-gray-300 leading-relaxed mb-3">
                {lang === "ar"
                  ? "نعقد اجتماعات حضورية بموعد مسبق في ديرة بدبي، ونخدم الشركات في أبوظبي والشارقة وعجمان وكافة الإمارات عن بُعد عبر الأنظمة السحابية."
                  : "Meet our team in person in Deira, Dubai by appointment, or onboard remotely from Abu Dhabi, Sharjah, Ajman, and across every UAE Emirate."}
              </p>
              <Link href={`${prefix}/locations/deira/`} className="text-xs font-semibold text-primary hover:underline">
                {lang === "ar" ? "تفاصيل موقع ديرة ←" : "View Deira coverage details →"}
              </Link>
            </div>
          </section>
        </div>
        </div>
      )}
    </PageLayout>
  );
}

export function IndustriesHubPage() {
  const { lang } = useLanguage();
  const prefix = lang === "ar" ? "/ar" : "";
  const path = `${prefix}/industries/`;
  const copy = corePagesCopy.industriesHub[lang];
  const route = findRouteByPath(path);

  return (
    <PageLayout currentPath={path}>
      <div className="pt-28 sm:pt-32 pb-16 sm:pb-24 relative z-10">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl">
          {route && <Breadcrumbs items={route.breadcrumbs} />}
          <header className="mb-12 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-4">
              {copy.h1}
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">{copy.subtitle}</p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PUBLISHED_INDUSTRIES.map((ind) => {
              const content = ind.content[lang];
              return (
                <Link
                  key={ind.slug}
                  href={`${prefix}/industries/${ind.slug}/`}
                  className="liquid-glass p-6 flex flex-col justify-between"
                >
                  <div>
                    <h2 className="text-lg font-display font-semibold text-white mb-2">
                      {content.name}
                    </h2>
                    <p className="text-sm text-gray-300 leading-relaxed mb-4">
                      {content.shortDesc}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-primary">
                    {lang === "ar" ? "عرض متطلبات القطاع ←" : "Explore sector workflow →"}
                  </span>
                </Link>
              );
            })}
          </div>

          <section className="mt-10 surface-ledger p-6 sm:p-8 rounded-2xl grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-lg font-display font-bold text-white mb-2">
                {lang === "ar"
                  ? "شركات البر الرئيسي مقابل المناطق الحرة"
                  : "Mainland DED vs. Free Zone Accounting Requirements"}
              </h2>
              <p className="text-sm text-gray-300 leading-relaxed">
                {lang === "ar"
                  ? "تختلف التزامات التوثيق حسب طبيعة الترخيص؛ فبينما تركز شركات المناطق الحرة على تصنيف المناطق المحددة وجاهزية التدقيق للتجديد وتأهل ضريبة الشركات، تحتاج شركات البر الرئيسي لتسويات مستمرة للذمم والمخزون ورواتب نظام حماية الأجور."
                  : "Documentation requirements differ by license jurisdiction: Free Zone companies require Designated Zone VAT classification, audit-ready annual schedules, and Corporate Tax qualifying income files, whereas Mainland LLCs often balance multi-branch POS, supplier ledgers, and MoHRE WPS payroll."}
              </p>
            </div>
            <div>
              <h2 className="text-lg font-display font-bold text-white mb-2">
                {lang === "ar"
                  ? "ابدأ بترتيب دليل الحسابات لقطاعك"
                  : "Tailored Chart of Accounts Setup"}
              </h2>
              <p className="text-sm text-gray-300 leading-relaxed mb-3">
                {lang === "ar"
                  ? "نصمم هيكل الحسابات ومراكز التكلفة بما يتناسب مع نشاطك التجاري أو الخدمي أو متاجر التجارة الإلكترونية قبل بدء الإغلاق الشهري."
                  : "We configure your chart of accounts, VAT tax codes, and inventory or marketplace clearing accounts to match how your business actually operates."}
              </p>
              <Link href={`${prefix}/contact/`} className="text-xs font-semibold text-primary hover:underline">
                {lang === "ar" ? "احجز مراجعة لنشاطك ←" : "Schedule a sector scope call →"}
              </Link>
            </div>
          </section>
        </div>
      </div>
    </PageLayout>
  );
}

export function ResourcesHubPage() {
  const { lang } = useLanguage();
  const prefix = lang === "ar" ? "/ar" : "";
  const path = `${prefix}/resources/`;
  const copy = corePagesCopy.resourcesHub[lang];
  const route = findRouteByPath(path);

  return (
    <PageLayout currentPath={path}>
      <div className="pt-28 sm:pt-32 pb-16 sm:pb-24 relative z-10">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl">
          {route && <Breadcrumbs items={route.breadcrumbs} />}
          <header className="mb-12 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-4">
              {copy.h1}
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">{copy.subtitle}</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PUBLISHED_RESOURCES.map((res) => {
              const content = res.content[lang];
              return (
                <Link
                  key={res.slug}
                  href={`${prefix}/resources/${res.slug}/`}
                  className="liquid-glass-gold p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-secondary font-semibold uppercase tracking-wider mb-2">
                      <span>{content.categoryLabel}</span>
                      <span className="text-gray-400 font-normal">{content.readingTime}</span>
                    </div>
                    <h2 className="text-xl font-display font-semibold text-white mb-2">
                      {content.title}
                    </h2>
                    <p className="text-sm text-gray-300 leading-relaxed mb-4">
                      {content.shortSummary}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-primary">
                    {lang === "ar" ? "فتح الدليل ←" : "Read guide →"}
                  </span>
                </Link>
              );
            })}
          </div>

          <section className="mt-10 surface-ledger p-6 sm:p-8 rounded-2xl">
            <h2 className="text-lg font-display font-bold text-white mb-2">
              {lang === "ar"
                ? "المعايير التحريرية والمرجعية الرسمية"
                : "Editorial Review & Regulatory Verification Standards"}
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              {lang === "ar"
                ? "تستند كل الأدلة وقوائم التحقق والحاسبات في هذا المركز إلى النصوص الرسمية المنشورة لدى الهيئة الاتحادية للضرائب ووزارة المالية ووزارة الموارد البشرية والتوطين، وتُراجع دورياً قبل إتاحتها للفهرسة."
                : "Every guide, checklist, and calculator in this hub is checked against published Federal Tax Authority (FTA), UAE Ministry of Finance (MoF), and MoHRE guidance before publication. Draft materials remain excluded until editorial verification is complete."}
            </p>
          </section>
        </div>
      </div>
    </PageLayout>
  );
}
