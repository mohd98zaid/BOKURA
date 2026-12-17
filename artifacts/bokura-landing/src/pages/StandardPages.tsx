import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { InquiryForm } from "@/components/InquiryForm";
import { FAQList } from "@/components/FAQ";
import { useLanguage } from "@/context/LanguageContext";
import { getBusinessConfig } from "@/config/business";
import { corePagesCopy, extendedFaqs } from "@/content/pages";
import { findRouteByPath } from "@/seo/routes";
import { trackAnalyticsEvent } from "@/lib/analytics";

export function AboutPage() {
  const { lang } = useLanguage();
  const business = getBusinessConfig();
  const prefix = lang === "ar" ? "/ar" : "";
  const path = `${prefix}/about/`;
  const copy = corePagesCopy.about[lang];
  const route = findRouteByPath(path);

  return (
    <PageLayout currentPath={path}>
      <article className="pt-28 sm:pt-32 pb-16 sm:pb-24 relative z-10">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-4xl">
          {route && <Breadcrumbs items={route.breadcrumbs} />}

          <header className="mb-10">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-semibold text-white mb-4">
              {copy.h1}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">{copy.subtitle}</p>
          </header>

          <section className="liquid-glass-static p-6 sm:p-8 rounded-2xl mb-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-white">
              {lang === "ar" ? "من نحن ونطاق خدماتنا" : "Who BOKURA Is & Our Service Scope"}
            </h2>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              {lang === "ar"
                ? `${business.arabicLegalName} (${business.legalName}) شركة تقدم خدمات المحاسبة ومسك الدفاتر في ديرة، دبي بدولة الإمارات العربية المتحدة. نركز على مساعدة الشركات الصغيرة والمتوسطة والشركات الناشئة وشركات البر الرئيسي والمناطق الحرة على إبقاء سجلاتها المالية منظمة وجاهزة لالتزامات ضريبة القيمة المضافة وضريبة الشركات ونظام حماية الأجور.`
                : `${business.legalName} is an accounting and bookkeeping service provider based in Deira, Dubai, United Arab Emirates. We support SMEs, startups, mainland LLCs, and free zone companies with daily bookkeeping, bank reconciliations, VAT return preparation, Corporate Tax registration and return preparation, WPS payroll schedules, inventory cost tracking, and management financial reporting.`}
            </p>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              {lang === "ar"
                ? "وضوح النطاق المهني: تركز بوكورا على مسك الدفاتر وإعداد الحسابات وتجهيز الملفات الضريبية والتقارير الإدارية. وعندما تتطلب اللوائح أو البنوك تقرير تدقيق قانوني معتمد، نُجهز دفاترك لتكون مستوفاة للتعاون مع مدقق حسابات خارجي مرخص ومستقل."
                : "Clear Service Scope: BOKURA focuses on bookkeeping, reconciliations, tax preparation support, and management reporting—including preparing organized schedules for external audit readiness. Where a statutory audit opinion is required by law, a free zone authority, or a lender, an independent licensed statutory auditor must perform the audit."}
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <section className="liquid-glass p-6 rounded-2xl space-y-3">
              <h2 className="text-lg font-display font-bold text-white">
                {lang === "ar" ? "السياسة التحريرية والمراجعة" : "Editorial & Review Policy"}
              </h2>
              <p className="text-sm text-gray-300 leading-relaxed">
                {lang === "ar"
                  ? "تُراجَع جميع الأدلة الضريبية والمحاسبية المنشورة على موقعنا مقابل النصوص الرسمية الصادرة عن الهيئة الاتحادية للضرائب ووزارة المالية ووزارة الموارد البشرية والتوطين قبل النشر، ولا تُنشر المقالات التي هي قيد المراجعة."
                  : "All educational accounting and tax articles published on BOKURA are reviewed against primary UAE regulatory publications (FTA, Ministry of Finance, MoHRE, and UAE Government Portal) prior to publication. Drafts remain excluded from public indexing until reviewed."}
              </p>
            </section>

            <section className="liquid-glass p-6 rounded-2xl space-y-3">
              <h2 className="text-lg font-display font-bold text-white">
                {lang === "ar" ? "سياسة التصحيح والتحديث" : "Corrections & Financial Disclaimer"}
              </h2>
              <p className="text-sm text-gray-300 leading-relaxed">
                {lang === "ar"
                  ? "نُحدِّث صفحاتنا عند تغير اللوائح أو النسب أو المواعيد الرسمية في الإمارات مع توضيح تاريخ المراجعة. المعلومات المنشورة لأغراض التثقيف العام ولا تُعد مشورة قانونية أو ضريبية ملزمة دون دراسة مستندات شركتك."
                  : "We update our guides when UAE statutory thresholds, filing rules, or regulatory decisions change, showing verified publication and review dates. Website content is informational and does not replace engagement-specific professional review."}
              </p>
            </section>
          </div>

          <section className="liquid-glass-gold p-6 rounded-2xl mb-8">
            <h2 className="text-lg font-display font-bold text-white mb-3">
              {lang === "ar" ? "المصادر التنظيمية الرسمية المعتمدة" : "Primary Regulatory Sources Referenced"}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
              {business.regulatorySources.map((src) => (
                <li key={src.id}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    {lang === "ar" ? src.nameAr : src.nameEn} ↗
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <div className="flex flex-wrap gap-4">
            <Link href={`${prefix}/services/`} className="bg-primary text-black font-semibold px-6 py-3 rounded-full text-sm">
              {lang === "ar" ? "استعرض الخدمات" : "Explore Services"}
            </Link>
            <Link href={`${prefix}/contact/`} className="liquid-glass px-6 py-3 rounded-full text-sm font-semibold text-white">
              {lang === "ar" ? "تواصل معنا" : "Contact BOKURA"}
            </Link>
          </div>
        </div>
      </article>
    </PageLayout>
  );
}

export function ContactPage() {
  const { lang } = useLanguage();
  const business = getBusinessConfig();
  const prefix = lang === "ar" ? "/ar" : "";
  const path = `${prefix}/contact/`;
  const copy = corePagesCopy.contact[lang];
  const route = findRouteByPath(path);

  return (
    <PageLayout currentPath={path}>
      <div className="pt-28 sm:pt-32 pb-16 sm:pb-24 relative z-10">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl">
          {route && <Breadcrumbs items={route.breadcrumbs} />}

          <header className="mb-10 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-semibold text-white mb-4">
              {copy.h1}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">{copy.subtitle}</p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 liquid-glass-static p-6 sm:p-8 rounded-2xl">
              <h2 className="text-xl font-display font-bold text-white mb-2">
                {lang === "ar" ? "أرسل تفاصيل استفسارك" : "Send Your Business Inquiry"}
              </h2>
              <p className="text-xs sm:text-sm text-gray-300 mb-6">
                {lang === "ar"
                  ? "يتم التحقق من صحة البيانات وإرسال الطلب مباشرةً لخادم بوكورا."
                  : "Validated directly on our server. Share your business structure and accounting needs below."}
              </p>
              <InquiryForm sourcePath={path} idPrefix="contact-inq" />
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <section className="liquid-glass p-6 rounded-2xl space-y-4">
                <h2 className="text-lg font-display font-bold text-white">
                  {lang === "ar" ? "بيانات الشركة والموقع" : "Business & Location Details"}
                </h2>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="text-xs text-gray-400">{lang === "ar" ? "الاسم القانوني" : "Legal Business Name"}</dt>
                    <dd className="text-white font-medium">{business.legalName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-gray-400">{lang === "ar" ? "المقر الرئيسي" : "Office Area"}</dt>
                    <dd className="text-gray-200">
                      {business.contact.streetAddress
                        ? `${business.contact.streetAddress}, ${business.location.district}, ${business.location.city}, ${business.location.country}`
                        : lang === "ar"
                          ? "ديرة، دبي، الإمارات العربية المتحدة"
                          : "Deira, Dubai, UAE"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-gray-400">{lang === "ar" ? "نطاق التغطية" : "Service Coverage"}</dt>
                    <dd className="text-gray-200">
                      {lang === "ar"
                        ? "حضورياً في ديرة ودبي، وعن بُعد عبر السحابة لجميع إمارات الدولة."
                        : "In-person in Deira, Dubai and remote cloud delivery across all UAE Emirates."}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-gray-400">{lang === "ar" ? "اللغات المتاحة" : "Languages Supported"}</dt>
                    <dd className="text-gray-200">
                      {lang === "ar" ? "العربية والإنجليزية" : "English & Arabic"}
                    </dd>
                  </div>

                  {business.contact.email && (
                    <div>
                      <dt className="text-xs text-gray-400">{lang === "ar" ? "البريد الإلكتروني" : "Email"}</dt>
                      <dd>
                        <a
                          href={`mailto:${business.contact.email}`}
                          onClick={() => trackAnalyticsEvent("email_click", { lang, page_path: path })}
                          className="text-primary hover:underline"
                        >
                          {business.contact.email}
                        </a>
                      </dd>
                    </div>
                  )}

                  {business.contact.phone && (
                    <div>
                      <dt className="text-xs text-gray-400">{lang === "ar" ? "الهاتف" : "Telephone"}</dt>
                      <dd>
                        <a
                          href={`tel:${business.contact.phone.replace(/\s+/g, "")}`}
                          dir="ltr"
                          onClick={() => trackAnalyticsEvent("phone_click", { lang, page_path: path })}
                          className="text-primary hover:underline inline-block tabular-nums"
                        >
                          {business.contact.phone}
                        </a>
                      </dd>
                    </div>
                  )}

                  {(business.contact.openingHoursDisplayEn || business.contact.openingHoursDisplayAr) && (
                    <div>
                      <dt className="text-xs text-gray-400">{lang === "ar" ? "ساعات العمل" : "Business Hours"}</dt>
                      <dd className="text-gray-200">
                        {lang === "ar"
                          ? business.contact.openingHoursDisplayAr ?? business.contact.openingHoursDisplayEn
                          : business.contact.openingHoursDisplayEn}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="pt-2 flex flex-wrap gap-3">
                  <Link href={`${prefix}/locations/deira/`} className="text-xs font-semibold text-primary hover:underline">
                    {lang === "ar" ? "تفاصيل التغطية في ديرة والإمارات" : "View Deira & UAE coverage"}
                  </Link>
                  {business.contact.googleMapsUrl && (
                    <a
                      href={business.contact.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-secondary hover:underline"
                    >
                      {lang === "ar" ? "فتح خرائط جوجل ↗" : "Google Maps Directions ↗"}
                    </a>
                  )}
                </div>
              </section>

              <section className="liquid-glass-gold p-6 rounded-2xl space-y-2">
                <h2 className="text-base font-display font-bold text-white">
                  {lang === "ar" ? "خيارات الاجتماعات" : "Meeting Options"}
                </h2>
                <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
                  <li>• {lang === "ar" ? "اجتماع حضوري في ديرة، دبي (بموعد مسبق)" : "In-person office consultation in Deira, Dubai (by appointment)"}</li>
                  <li>• {lang === "ar" ? "استشارة مرئية عن بُعد (Zoom / Google Meet / Teams)" : "Remote video consultation (Zoom, Google Meet, or Microsoft Teams)"}</li>
                  <li>• {lang === "ar" ? "مراجعة أولية للملفات المحاسبية والضريبية" : "Initial bookkeeping, VAT, or Corporate Tax scope review"}</li>
                </ul>
              </section>

              <section className="liquid-glass p-6 rounded-2xl space-y-2.5">
                <h2 className="text-base font-display font-bold text-white">
                  {lang === "ar" ? "ما الذي يُفضل تجهيزه للاستشارة الأولى؟" : "What Helps Us Scope Your Consultation Faster"}
                </h2>
                <ul className="space-y-1.5 text-xs sm:text-sm text-gray-300">
                  <li>• {lang === "ar" ? "نوع الرخصة التجارية (بر رئيسي أم منطقة حرة)" : "Trade license jurisdiction (Dubai Mainland DED or Free Zone authority)"}</li>
                  <li>• {lang === "ar" ? "متوسط عدد الفواتير والمعاملات البنكية شهرياً" : "Approximate monthly sales/purchase invoices and bank accounts"}</li>
                  <li>• {lang === "ar" ? "حالة التسجيل في ضريبة القيمة المضافة وضريبة الشركات" : "Current VAT TRN status and Corporate Tax EmaraTax registration status"}</li>
                  <li>• {lang === "ar" ? "البرنامج المحاسبي الحالي إن وُجد (مثل Zoho أو Xero أو QuickBooks)" : "Current accounting software, if any (Zoho Books, Xero, QuickBooks, or spreadsheets)"}</li>
                </ul>
              </section>
            </aside>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}

export function FaqPage() {
  const { t, lang } = useLanguage();
  const prefix = lang === "ar" ? "/ar" : "";
  const path = `${prefix}/faq/`;
  const copy = corePagesCopy.faq[lang];
  const route = findRouteByPath(path);
  const allFaqs = [...t.faq.items, ...extendedFaqs[lang]];

  return (
    <PageLayout currentPath={path}>
      <div className="pt-28 sm:pt-32 pb-16 sm:pb-24 relative z-10">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-4xl">
          {route && <Breadcrumbs items={route.breadcrumbs} />}
          <header className="mb-10">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-4">
              {copy.h1}
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">{copy.subtitle}</p>
          </header>

          <FAQList items={allFaqs} defaultOpenFirst />

          <div className="mt-10 liquid-glass-static p-6 rounded-2xl text-center">
            <h2 className="text-lg font-display font-bold text-white mb-2">
              {lang === "ar" ? "هل لديك سؤال خاص بوضع شركتك؟" : "Have a Question Specific to Your Entity?"}
            </h2>
            <p className="text-sm text-gray-300 mb-4">
              {lang === "ar"
                ? "تواصل معنا للحصول على إجابة مخصصة لنوع رخصتك وحجم معاملاتك."
                : "Reach out to discuss your Dubai mainland or free zone license and accounting volume."}
            </p>
            <Link href={`${prefix}/contact/`} className="inline-block bg-primary text-black font-semibold px-6 py-3 rounded-full text-sm">
              {lang === "ar" ? "تواصل مع بوكورا" : "Contact BOKURA"}
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}

export function PrivacyPolicyPage() {
  const { lang } = useLanguage();
  const prefix = lang === "ar" ? "/ar" : "";
  const path = `${prefix}/privacy-policy/`;
  const copy = corePagesCopy.privacy[lang];
  const route = findRouteByPath(path);

  return (
    <PageLayout currentPath={path}>
      <article className="pt-28 sm:pt-32 pb-16 sm:pb-24 relative z-10">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-3xl space-y-6">
          {route && <Breadcrumbs items={route.breadcrumbs} />}
          <header>
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mb-3">{copy.h1}</h1>
            <p className="text-gray-300 text-sm sm:text-base">{copy.subtitle}</p>
          </header>

          <section className="liquid-glass-static p-6 sm:p-8 rounded-2xl space-y-5 text-sm sm:text-base text-gray-300 leading-relaxed">
            {lang === "ar" ? (
              <>
                <h2 className="text-lg font-display font-bold text-white">1. البيانات التي نجمعها</h2>
                <p>عند إرسال نموذج الاستشارة عبر موقع بوكورا للمحاسبة ومسك الدفاتر ذ.م.م، نجمع الاسم ورقم الهاتف والبريد الإلكتروني ونوع الكيان التجاري وحجم المعاملات التقديري ورسالتك للرد على طلبك وتقييم نطاق الخدمة المحاسبية المطلوب.</p>
                <h2 className="text-lg font-display font-bold text-white">2. كيفية استخدام البيانات وحمايتها</h2>
                <p>تُستخدم تفاصيل الاستفسار حصراً للتواصل معك بشأن خدمات المحاسبة ومسك الدفاتر وضريبة القيمة المضافة وضريبة الشركات والرواتب، ولا تُباع أو تُؤجر لأي أطراف ثالثة. كما نحرص على معالجة البيانات وفق مبادئ حماية البيانات الشخصية المعمول بها في دولة الإمارات.</p>
                <h2 className="text-lg font-display font-bold text-white">3. التحليلات وملفات التفضيلات</h2>
                <p>لا تُرسل بياناتك الشخصية أو محتوى رسالتك إلى أدوات التحليلات، ولا تعمل أدوات القياس الاختيارية إلا بعد موافقتك الصريحة، مع إمكانية رفضها أو تعديلها في أي وقت.</p>
                <h2 className="text-lg font-display font-bold text-white">4. الاحتفاظ بالبيانات وحقوق الوصول</h2>
                <p>يمكنك طلب تحديث بيانات التواصل الخاصة بك أو حذفها من سجلات الاستفسارات بمراسلتنا على البريد الرسمي الموضح في صفحة التواصل.</p>
              </>
            ) : (
              <>
                <h2 className="text-lg font-display font-bold text-white">1. Information We Collect</h2>
                <p>When you submit our consultation inquiry form, BOKURA Accounting and Bookkeeping L.L.C collects your name, phone number, email address, UAE business structure, estimated monthly transaction volume, and inquiry message solely to evaluate and respond to your business request.</p>
                <h2 className="text-lg font-display font-bold text-white">2. How Information Is Used & Protected</h2>
                <p>We use inquiry details exclusively to communicate regarding requested accounting, bookkeeping, VAT filing, Corporate Tax, financial reporting, or WPS payroll services. We do not sell, rent, or distribute contact details to unrelated third parties, and handle business records in line with UAE personal data protection principles.</p>
                <h2 className="text-lg font-display font-bold text-white">3. Analytics & Consent Controls</h2>
                <p>Personal names, email addresses, telephone numbers, and free-text inquiry messages are never transmitted to analytics tools. Optional usage measurement runs only after explicit visitor consent.</p>
                <h2 className="text-lg font-display font-bold text-white">4. Retention & Contact Requests</h2>
                <p>Inquiry records are retained only as long as necessary to respond to your consultation or maintain active client correspondence. To update or remove contact records, reach us via the official channels listed on our Contact page.</p>
              </>
            )}
          </section>
        </div>
      </article>
    </PageLayout>
  );
}

export function TermsPage() {
  const { lang } = useLanguage();
  const prefix = lang === "ar" ? "/ar" : "";
  const path = `${prefix}/terms-and-conditions/`;
  const copy = corePagesCopy.terms[lang];
  const route = findRouteByPath(path);

  return (
    <PageLayout currentPath={path}>
      <article className="pt-28 sm:pt-32 pb-16 sm:pb-24 relative z-10">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-3xl space-y-6">
          {route && <Breadcrumbs items={route.breadcrumbs} />}
          <header>
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mb-3">{copy.h1}</h1>
            <p className="text-gray-300 text-sm sm:text-base">{copy.subtitle}</p>
          </header>

          <section className="liquid-glass-static p-6 sm:p-8 rounded-2xl space-y-5 text-sm sm:text-base text-gray-300 leading-relaxed">
            {lang === "ar" ? (
              <>
                <h2 className="text-lg font-display font-bold text-white">1. طبيعة المعلومات المنشورة</h2>
                <p>الأدلة والقوائم وحاسبة ضريبة القيمة المضافة وضريبة الشركات على هذا الموقع مخصصة للتثقيف العام حول الأطر التنظيمية في دولة الإمارات، ولا تُنشئ علاقة تعاقدية أو استشارة ضريبية أو قانونية مخصصة.</p>
                <h2 className="text-lg font-display font-bold text-white">2. نطاق التعاقد الفعلي والتدقيق القانوني</h2>
                <p>تُقدَّم خدمات المحاسبة ومسك الدفاتر وإعداد الملفات الضريبية من قبل بوكورا للمحاسبة ومسك الدفاتر ذ.م.م بموجب اتفاقية خدمة مكتوبة تحدد النطاق والمواعيد والمستندات المطلوبة من العميل. وعند اشتراط تقرير تدقيق حسابات قانوني، يتم ذلك عبر مدقق حسابات خارجي مرخص ومستقل.</p>
                <h2 className="text-lg font-display font-bold text-white">3. دقة المستندات والمواعيد الضريبية</h2>
                <p>تعتمد سلامة الإقرارات والتقارير المالية على اكتمال وصحة الفواتير وكشوف الحسابات التي يقدمها العميل ضمن الجدول الزمني المتفق عليه قبل المواعيد النهائية للهيئة الاتحادية للضرائب.</p>
              </>
            ) : (
              <>
                <h2 className="text-lg font-display font-bold text-white">1. Informational Purpose & Disclaimer</h2>
                <p>Educational guides, checklists, and interactive VAT or Corporate Tax estimators published on this website provide general business information regarding UAE accounting and tax workflows. They do not constitute personalized tax, legal, or statutory audit advice, and browsing this website does not create a client relationship.</p>
                <h2 className="text-lg font-display font-bold text-white">2. Written Engagement Scope & Statutory Audits</h2>
                <p>All accounting, bookkeeping, tax preparation, and payroll services delivered by BOKURA Accounting and Bookkeeping L.L.C are governed by a signed engagement letter specifying scope, fee structure, deliverables, and reporting cadence. Where statutory audit sign-off is required by law, a bank, or a free zone authority, an independent licensed statutory auditor must perform the audit.</p>
                <h2 className="text-lg font-display font-bold text-white">3. Client Records & Regulatory Deadlines</h2>
                <p>Timely VAT, Corporate Tax, and WPS payroll preparation depends on clients providing complete, authentic source invoices, bank statements, and payroll approvals ahead of statutory Federal Tax Authority (FTA) and MoHRE submission windows.</p>
              </>
            )}
          </section>
        </div>
      </article>
    </PageLayout>
  );
}
