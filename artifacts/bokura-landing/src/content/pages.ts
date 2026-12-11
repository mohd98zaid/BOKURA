import type { BilingualValue, FAQItem } from "./types";

export interface CorePageCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
}

export const corePagesCopy: Record<
  | "home"
  | "servicesHub"
  | "industriesHub"
  | "resourcesHub"
  | "about"
  | "contact"
  | "faq"
  | "privacy"
  | "terms"
  | "notFound",
  BilingualValue<CorePageCopy>
> = {
  home: {
    en: {
      metaTitle: "Accounting & Bookkeeping Services in Dubai, UAE | BOKURA",
      metaDescription:
        "BOKURA Accounting and Bookkeeping L.L.C provides accounting, bookkeeping, VAT filing, corporate tax, WPS payroll, and financial reporting services in Deira, Dubai and across the UAE.",
      h1: "Outsource Your Accounting in Dubai. Focus on Growth.",
      subtitle:
        "BOKURA Accounting and Bookkeeping L.L.C supports UAE businesses with daily bookkeeping, VAT filing, corporate tax registration and returns, WPS payroll, and clear financial reporting.",
    },
    ar: {
      metaTitle: "شركة محاسبة ومسك دفاتر في دبي، الإمارات | بوكورا",
      metaDescription:
        "تقدم بوكورا للمحاسبة ومسك الدفاتر ذ.م.م خدمات المحاسبة، مسك الدفاتر، ضريبة القيمة المضافة، ضريبة الشركات، رواتب نظام حماية الأجور، والتقارير المالية في ديرة، دبي والإمارات.",
      h1: "أوكِل محاسبة شركتك في دبي. وركّز على النمو.",
      subtitle:
        "تقدم بوكورا للمحاسبة ومسك الدفاتر ذ.م.م خدمات مسك الدفاتر، وإقرارات ضريبة القيمة المضافة، وضريبة الشركات، ودعم الرواتب والتقارير المالية في دبي والإمارات.",
    },
  },
  servicesHub: {
    en: {
      metaTitle: "Accounting, Tax & Payroll Services in Dubai | BOKURA",
      metaDescription:
        "Explore BOKURA's accounting, bookkeeping, UAE VAT filing, Corporate Tax registration & filing, financial reporting, WPS payroll, and inventory services in Dubai.",
      h1: "Accounting, Tax & Financial Services in Dubai, UAE",
      subtitle:
        "Dedicated service lines designed around UAE compliance calendars and clear monthly reporting for mainland LLCs and free zone companies.",
    },
    ar: {
      metaTitle: "خدمات المحاسبة والضرائب والرواتب في دبي | بوكورا",
      metaDescription:
        "استعرض خدمات بوكورا في دبي: المحاسبة ومسك الدفاتر، ضريبة القيمة المضافة، ضريبة الشركات، التقارير المالية، رواتب نظام حماية الأجور، ومراقبة المخزون.",
      h1: "خدمات المحاسبة والضرائب والشؤون المالية في دبي",
      subtitle:
        "خدمات محاسبية وضريبية متكاملة مصممة لدعم شركات البر الرئيسي والمناطق الحرة في الإمارات.",
    },
  },
  industriesHub: {
    en: {
      metaTitle: "Industries We Serve in Dubai & UAE | BOKURA Accounting",
      metaDescription:
        "Industry-tailored bookkeeping, VAT, Corporate Tax, and payroll workflows for UAE small businesses, startups, free zone companies, mainland LLCs, retail, ecommerce, and trading firms.",
      h1: "UAE Industries & Business Structures We Support",
      subtitle:
        "Accounting workflows adapted to the operational realities of mainland LLCs, free zones, retail POS, ecommerce marketplaces, and general trading companies.",
    },
    ar: {
      metaTitle: "القطاعات والأنشطة التجارية التي نخدمها في الإمارات | بوكورا",
      metaDescription:
        "حلول محاسبية وضريبية مخصصة للشركات الصغيرة، الشركات الناشئة، شركات المناطق الحرة والبر الرئيسي، التجزئة، التجارة الإلكترونية، والتجارة العامة في دبي.",
      h1: "القطاعات والكيانات التجارية التي تدعمها بوكورا في الإمارات",
      subtitle:
        "إجراءات محاسبية متكيفة مع طبيعة شركات البر الرئيسي والمناطق الحرة والتجزئة والتجارة الإلكترونية والتجارة العامة.",
    },
  },
  resourcesHub: {
    en: {
      metaTitle: "UAE Accounting, VAT & Corporate Tax Resources | BOKURA",
      metaDescription:
        "Practical guides, checklists, and calculators on UAE VAT registration, Corporate Tax compliance, monthly bookkeeping, and WPS payroll from BOKURA.",
      h1: "UAE Accounting, Tax & Payroll Resource Hub",
      subtitle:
        "Reviewed guides, practical checklists, and interactive calculators built around official UAE Federal Tax Authority, Ministry of Finance, and MoHRE publications.",
    },
    ar: {
      metaTitle: "مصادر وأدلة المحاسبة والضرائب في الإمارات | بوكورا",
      metaDescription:
        "أدلة عملية وقوائم تحقق وحاسبة ضريبة القيمة المضافة حول الضرائب ومسك الدفاتر ونظام حماية الأجور في الإمارات من بوكورا.",
        h1: "مركز مصادر المحاسبة والضرائب والرواتب في الإمارات",
      subtitle:
        "أدلة مراجَعة وقوائم تحقق وأدوات حسابية عملية مستندة إلى المصادر الرسمية للهيئة الاتحادية للضرائب ووزارة المالية ووزارة الموارد البشرية.",
    },
  },
  about: {
    en: {
      metaTitle: "About BOKURA Accounting & Bookkeeping L.L.C | Deira, Dubai",
      metaDescription:
        "Learn about BOKURA Accounting and Bookkeeping L.L.C in Deira, Dubai: our service scope, editorial and financial accuracy standards, and bilingual UAE support.",
      h1: "About BOKURA Accounting and Bookkeeping L.L.C",
      subtitle:
        "Based in Deira, Dubai, BOKURA provides structured accounting, bookkeeping, VAT, Corporate Tax, payroll, and financial reporting support in English and Arabic.",
    },
    ar: {
      metaTitle: "عن بوكورا للمحاسبة ومسك الدفاتر ذ.م.م | ديرة، دبي",
      metaDescription:
        "تعرّف على بوكورا للمحاسبة ومسك الدفاتر ذ.م.م في ديرة، دبي: نطاق خدماتنا، سياسة الدقة والمراجعة التحريرية، ودعم الأعمال باللغتين العربية والإنجليزية.",
      h1: "عن بوكورا للمحاسبة ومسك الدفاتر ذ.م.م",
      subtitle:
        "نعمل من ديرة، دبي لتقديم خدمات المحاسبة ومسك الدفاتر وضريبة القيمة المضافة وضريبة الشركات والرواتب والتقارير المالية باللغتين العربية والإنجليزية.",
    },
  },
  contact: {
    en: {
      metaTitle: "Contact BOKURA Accounting | Deira, Dubai, UAE",
      metaDescription:
        "Schedule an accounting, VAT, Corporate Tax, or WPS payroll consultation with BOKURA Accounting and Bookkeeping L.L.C in Deira, Dubai or remotely across the UAE.",
      h1: "Contact BOKURA Accounting in Deira, Dubai",
      subtitle:
        "Request an in-person appointment in Deira, Dubai or a remote consultation anywhere in the UAE using our validated inquiry form.",
    },
    ar: {
      metaTitle: "تواصل مع بوكورا للمحاسبة | ديرة، دبي، الإمارات",
      metaDescription:
        "احجز استشارة محاسبية أو ضريبية مع بوكورا للمحاسبة ومسك الدفاتر ذ.م.م حضورياً في ديرة، دبي أو عن بُعد في جميع إمارات الدولة.",
      h1: "تواصل مع بوكورا للمحاسبة في ديرة، دبي",
      subtitle:
        "اطلب موعداً حضورياً في ديرة، دبي أو استشارة مرئية عن بُعد عبر نموذج التواصل الموثق.",
    },
  },
  faq: {
    en: {
      metaTitle: "Frequently Asked Questions | BOKURA Accounting Dubai",
      metaDescription:
        "Answers to common questions about Dubai accounting, UAE VAT filing, Corporate Tax registration, free zone compliance, WPS payroll, and BOKURA engagement workflows.",
      h1: "Accounting, VAT & Corporate Tax FAQs",
      subtitle:
        "Clear, direct answers to common questions from UAE mainland LLCs, free zone founders, and SME owners.",
    },
    ar: {
      metaTitle: "الأسئلة الشائعة | بوكورا للمحاسبة دبي",
      metaDescription:
        "إجابات واضحة على الأسئلة الشائعة حول خدمات المحاسبة في دبي، ضريبة القيمة المضافة، ضريبة الشركات، المناطق الحرة، ونظام حماية الأجور.",
      h1: "الأسئلة الشائعة حول المحاسبة والضرائب في الإمارات",
      subtitle:
        "إجابات مباشرة لأكثر الأسئلة تكراراً من أصحاب الشركات في البر الرئيسي والمناطق الحرة بدبي والإمارات.",
    },
  },
  privacy: {
    en: {
      metaTitle: "Privacy Policy | BOKURA Accounting and Bookkeeping L.L.C",
      metaDescription:
        "Privacy Policy explaining how BOKURA Accounting and Bookkeeping L.L.C handles consultation inquiries, technical logs, and analytics preferences.",
      h1: "Privacy Policy",
      subtitle: "How BOKURA Accounting and Bookkeeping L.L.C collects, uses, and safeguards inquiry information.",
    },
    ar: {
      metaTitle: "سياسة الخصوصية | بوكورا للمحاسبة ومسك الدفاتر ذ.م.م",
      metaDescription:
        "توضح سياسة الخصوصية كيفية تعامل بوكورا للمحاسبة ومسك الدفاتر ذ.م.م مع بيانات الاستفسارات وتفضيلات التحليلات وحماية المعلومات.",
      h1: "سياسة الخصوصية",
      subtitle: "كيف تجمع بوكورا للمحاسبة ومسك الدفاتر ذ.م.م بيانات الاستفسار وتستخدمها وتحميها.",
    },
  },
  terms: {
    en: {
      metaTitle: "Terms & Conditions | BOKURA Accounting and Bookkeeping L.L.C",
      metaDescription:
        "Website Terms & Conditions, financial information disclaimer, and scope of services for BOKURA Accounting and Bookkeeping L.L.C.",
      h1: "Terms & Conditions",
      subtitle: "Website usage terms, financial content disclaimer, and service engagement scope.",
    },
    ar: {
      metaTitle: "الشروط والأحكام | بوكورا للمحاسبة ومسك الدفاتر ذ.م.م",
      metaDescription:
        "شروط استخدام الموقع وإخلاء المسؤولية عن المعلومات المالية ونطاق الخدمات لدى بوكورا للمحاسبة ومسك الدفاتر ذ.م.م.",
      h1: "الشروط والأحكام",
      subtitle: "شروط استخدام الموقع، وإخلاء المسؤولية المالية، ونطاق التعاقد على الخدمات.",
    },
  },
  notFound: {
    en: {
      metaTitle: "Page Not Found (404) | BOKURA Accounting",
      metaDescription: "The requested page could not be found on BOKURA Accounting and Bookkeeping L.L.C.",
      h1: "404 — Page Not Found",
      subtitle: "The page you requested does not exist or may have moved. Explore our core pages below.",
    },
    ar: {
      metaTitle: "الصفحة غير موجودة (404) | بوكورا للمحاسبة",
      metaDescription: "تعذر العثور على الصفحة المطلوبة في موقع بوكورا للمحاسبة ومسك الدفاتر ذ.م.م.",
      h1: "404 — الصفحة غير موجودة",
      subtitle: "الصفحة التي طلبتها غير متوفرة أو تم نقلها. يمكنك الانتقال عبر الروابط الرئيسية أدناه.",
    },
  },
};

export const extendedFaqs: BilingualValue<FAQItem[]> = {
  en: [
    {
      q: "What is the difference between BOKURA's bookkeeping service and a statutory audit?",
      a: "BOKURA provides day-to-day bookkeeping, reconciliations, tax preparation, and financial statement compilation—including organizing audit-ready schedules. When a statutory audit opinion is legally required by a free zone authority, bank, or UAE Corporate Tax threshold, an independent licensed statutory auditor performs the audit.",
    },
    {
      q: "How quickly can a business onboard with BOKURA?",
      a: "Onboarding speed depends on how complete your existing bank statements, trade license records, and prior invoices are. We begin with a structured document checklist so accounts are organized cleanly from the start.",
    },
    {
      q: "Which UAE regulatory portals does BOKURA align workflows with?",
      a: "We structure VAT and Corporate Tax records around Federal Tax Authority (FTA — tax.gov.ae) and Ministry of Finance (mof.gov.ae) rules, and payroll workflows around MoHRE (mohre.gov.ae) Wages Protection System formats.",
    },
  ],
  ar: [
    {
      q: "ما الفرق بين خدمات مسك الدفاتر التي تقدمها بوكورا والتدقيق القانوني؟",
      a: "تقدم بوكورا خدمات مسك الدفاتر اليومية والتسويات وإعداد الملفات الضريبية والقوائم المالية وتجهيز جداول الجاهزية للتدقيق، بينما يصدر تقرير التدقيق القانوني المعتمد عند اشتراطه من مدقق حسابات خارجي مرخص ومستقل.",
    },
    {
      q: "ما سرعة بدء العمل وتأهيل الحسابات مع بوكورا؟",
      a: "يعتمد جدول التأهيل على مدى توفر كشوف الحسابات البنكية والرخصة والفواتير السابقة، ونبدأ بقائمة مستندات واضحة لتنظيم الدفاتر منذ الخطوة الأولى.",
    },
    {
      q: "ما الجهات التنظيمية في الإمارات التي تتوافق معها إجراءات بوكورا؟",
      a: "ننظم ملفات ضريبة القيمة المضافة وضريبة الشركات وفق لوائح الهيئة الاتحادية للضرائب (tax.gov.ae) ووزارة المالية (mof.gov.ae)، وملفات الرواتب وفق نظام حماية الأجور في وزارة الموارد البشرية والتوطين (mohre.gov.ae).",
    },
  ],
};
