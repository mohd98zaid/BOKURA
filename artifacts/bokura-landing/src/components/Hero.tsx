import { useState } from "react";
import { Link } from "wouter";
import { ChevronLeft, ChevronRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getBusinessConfig } from "@/config/business";

type EntityTrack = "mainland" | "freezone";

export function Hero({ onOpenModal }: { onOpenModal: () => void }) {
  const { t, lang } = useLanguage();
  const business = getBusinessConfig();
  const isAr = lang === "ar";
  const prefix = isAr ? "/ar" : "";
  const servicesPath = `${prefix}/services/`;
  const ArrowIcon = isAr ? ChevronLeft : ChevronRight;
  const [entityTrack, setEntityTrack] = useState<EntityTrack>("mainland");

  const ledgerSchedules: Record<
    EntityTrack,
    Array<{
      scope: string;
      deliverable: string;
      cadence: string;
      href: string;
    }>
  > = isAr
    ? {
        mainland: [
          {
            scope: "الدفاتر اليومية وتسوية البنوك",
            deliverable: "قائمة الدخل والميزانية ومطابقة كشوف الحسابات",
            cadence: "إغلاق شهري",
            href: `${prefix}/services/accounting-bookkeeping/`,
          },
          {
            scope: "إقرارات ضريبة القيمة المضافة",
            deliverable: "مطابقة ضريبة المخرجات والمدخلات وتقديم الهيئة",
            cadence: "5% أساسية",
            href: `${prefix}/services/vat-filing-compliance/`,
          },
          {
            scope: "ضريبة الشركات للبر الرئيسي",
            deliverable: "حساب الوعاء الضريبي وإعداد الإقرار السنوي",
            cadence: "0% / 9%",
            href: `${prefix}/services/corporate-tax/`,
          },
          {
            scope: "رواتب نظام حماية الأجور",
            deliverable: "إعداد جداول الرواتب الشهرية ومخصصات نهاية الخدمة",
            cadence: "متوافق MoHRE",
            href: `${prefix}/services/payroll-wps/`,
          },
        ],
        freezone: [
          {
            scope: "حسابات شركات المناطق الحرة",
            deliverable: "دفاتر منظمة ومستندات جاهزة للتدقيق السنوي",
            cadence: "جاهز للتدقيق",
            href: `${prefix}/industries/free-zone-companies/`,
          },
          {
            scope: "ضريبة القيمة المضافة للمنطقة الحرة",
            deliverable: "تمييز المناطق المحددة والتوريدات المحلية والخارجية",
            cadence: "5% / 0%",
            href: `${prefix}/services/vat-filing-compliance/`,
          },
          {
            scope: "ضريبة الشركات والأشخاص المؤهلين",
            deliverable: "تقييم الإعفاءات والتسجيل في بوابة إمارات تاكس",
            cadence: "القانون 47",
            href: `${prefix}/services/corporate-tax/`,
          },
          {
            scope: "التقارير الإدارية للبنوك والجهات",
            deliverable: "حزم مالية دورية لدعم التجديد والتسهيلات المصرفية",
            cadence: "شهري / ربعي",
            href: `${prefix}/services/financial-reporting/`,
          },
        ],
      }
    : {
        mainland: [
          {
            scope: "Monthly Bookkeeping & Reconciliations",
            deliverable: "General ledger, bank matching, AP/AR & month-end close",
            cadence: "Monthly Close",
            href: `${prefix}/services/accounting-bookkeeping/`,
          },
          {
            scope: "UAE VAT Return Preparation",
            deliverable: "Output/input tax reconciliation & FTA portal schedules",
            cadence: "5% Standard",
            href: `${prefix}/services/vat-filing-compliance/`,
          },
          {
            scope: "Corporate Tax Compliance",
            deliverable: "Taxable profit adjustments under Decree-Law No. 47",
            cadence: "0% / 9% Band",
            href: `${prefix}/services/corporate-tax/`,
          },
          {
            scope: "WPS Payroll & End-of-Service",
            deliverable: "Monthly salary registers, leave & gratuity accruals",
            cadence: "MoHRE WPS",
            href: `${prefix}/services/payroll-wps/`,
          },
        ],
        freezone: [
          {
            scope: "Free Zone Ledger Maintenance",
            deliverable: "Structured schedules prepared for annual auditor review",
            cadence: "Audit-Ready",
            href: `${prefix}/industries/free-zone-companies/`,
          },
          {
            scope: "Free Zone VAT Classification",
            deliverable: "Designated zone, zero-rated export & mainland supply splits",
            cadence: "5% / 0% VAT",
            href: `${prefix}/services/vat-filing-compliance/`,
          },
          {
            scope: "Corporate Tax & QFZP Documentation",
            deliverable: "EmaraTax registration & qualifying income supporting files",
            cadence: "Annual Return",
            href: `${prefix}/services/corporate-tax/`,
          },
          {
            scope: "Management & Banking Packs",
            deliverable: "Profit & Loss, Balance Sheet & Cash Flow statements",
            cadence: "Quarterly",
            href: `${prefix}/services/financial-reporting/`,
          },
        ],
      };

  const activeRows = ledgerSchedules[entityTrack];

  return (
    <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden">
      <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Executive Column (7 cols) */}
          <div className="lg:col-span-7 text-start">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-secondary font-medium mb-5">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.65rem] font-display font-semibold text-[#F3F6FB] leading-[1.08] tracking-[-0.025em] mb-6 max-w-2xl">
              {t.hero.title1} {t.hero.title2} {t.hero.titleGradient}
            </h1>

            <p className="text-base sm:text-lg text-slate-300/95 mb-8 max-w-[58ch] leading-relaxed">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 mb-9">
              <button
                type="button"
                onClick={onOpenModal}
                data-testid="button-hero-cta-primary"
                className="bg-primary text-slate-950 px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base transition-colors duration-200 hover:bg-sky-300 active:scale-[0.99] inline-flex items-center justify-center gap-2 min-h-[48px] shadow-[0_8px_24px_-8px_rgba(56,189,248,0.5)]"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <Link
                href={servicesPath}
                data-testid="link-hero-cta-secondary"
                className="px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-slate-100 hover:text-primary border border-white/[0.14] bg-white/[0.03] hover:bg-white/[0.07] transition-colors text-center inline-flex items-center justify-center min-h-[48px]"
              >
                {t.hero.ctaSecondary}
              </Link>
            </div>

            {/* Verified Practice Pillars */}
            <div className="pt-6 border-t border-white/[0.1] grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-6 text-xs sm:text-sm text-slate-300">
              {t.hero.badges.map((badge) => (
                <div key={badge} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span className="font-medium text-slate-200">{badge}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Interactive Accountant Scope Workbench (5 cols) */}
          <div className="lg:col-span-5">
            <div className="surface-ledger rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-white/[0.09] bg-white/[0.025] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-medium text-secondary">
                    {isAr ? "نطاق الامتثال السنوي" : "Client Accounting Schedule"}
                  </div>
                  <div className="text-sm font-semibold text-white mt-0.5">
                    {business.legalName}
                  </div>
                </div>

                {/* Interactive Entity Toggle for Mainland vs Free Zone */}
                <div
                  role="tablist"
                  aria-label={isAr ? "نوع الكيان التجاري" : "UAE entity structure"}
                  className="inline-flex rounded-lg p-0.5 bg-[#060911] border border-white/[0.1]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={entityTrack === "mainland"}
                    onClick={() => setEntityTrack("mainland")}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                      entityTrack === "mainland"
                        ? "bg-primary/20 text-primary"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {isAr ? "بر رئيسي" : "Mainland"}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={entityTrack === "freezone"}
                    onClick={() => setEntityTrack("freezone")}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                      entityTrack === "freezone"
                        ? "bg-primary/20 text-primary"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {isAr ? "منطقة حرة" : "Free Zone"}
                  </button>
                </div>
              </div>

              <div className="divide-y divide-white/[0.07]">
                {activeRows.map((row) => (
                  <Link
                    key={row.scope}
                    href={row.href}
                    className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-white/[0.03] transition-colors group"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-slate-100 group-hover:text-primary transition-colors truncate">
                        {row.scope}
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5 truncate">{row.deliverable}</p>
                    </div>
                    <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-primary tabular-nums shrink-0">
                      {row.cadence}
                    </span>
                  </Link>
                ))}
              </div>

              {/* Action & Direct Desk Footer */}
              <div className="px-5 py-3.5 border-t border-white/[0.09] bg-white/[0.02] flex flex-col gap-2.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <Link
                    href={`${prefix}/resources/uae-vat-calculator/`}
                    className="font-semibold text-primary hover:text-sky-300 transition-colors inline-flex items-center gap-1"
                  >
                    <span>{isAr ? "حاسبة ضريبة القيمة المضافة 5%" : "UAE 5% VAT Calculator"}</span>
                    <ArrowIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`${prefix}/resources/monthly-bookkeeping-checklist/`}
                    className="text-slate-300 hover:text-secondary transition-colors"
                  >
                    {isAr ? "قائمة الإغلاق الشهري" : "Close Checklist"}
                  </Link>
                </div>
                <div className="pt-2 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-slate-300">
                  {business.contact.email && (
                    <a
                      href={`mailto:${business.contact.email}`}
                      className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                      <span>{business.contact.email}</span>
                    </a>
                  )}
                  {business.contact.phone && (
                    <a
                      href={`tel:${business.contact.phone.replace(/\s+/g, "")}`}
                      dir="ltr"
                      className="inline-flex items-center gap-1.5 hover:text-secondary transition-colors tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
                      <span>{business.contact.phone}</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
