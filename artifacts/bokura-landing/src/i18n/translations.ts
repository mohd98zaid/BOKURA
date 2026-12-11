export type Lang = "en" | "ar";

export interface ServiceCardTranslation {
  slug: string;
  title: string;
  description: string;
  highlights?: string[];
}

export interface Translations {
  nav: {
    services: string;
    industries: string;
    resources: string;
    about: string;
    contact: string;
    faq: string;
    inquire: string;
    inquireFree: string;
    skipToContent: string;
    menuLabel: string;
  };
  hero: {
    badge: string;
    title1: string;
    title2: string;
    titleGradient: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    badges: string[];
  };
  services: {
    label: string;
    title: string;
    titleGradient: string;
    subtitle: string;
    learnMore: string;
    viewAll: string;
    items: ServiceCardTranslation[];
  };
  problem: {
    label: string;
    title1: string;
    titleRed: string;
    title2: string;
    subtitle: string;
    items: string[];
  };
  whyUs: {
    label: string;
    title: string;
    titleGradient: string;
    title2: string;
    subtitle: string;
    items: Array<{ title: string; desc: string }>;
  };
  about: {
    label: string;
    title: string;
    titleGradient: string;
    desc1: string;
    desc2: string;
    learnMore: string;
    stats: Array<{ value: string; label: string }>;
    highlights: Array<{ title: string; desc: string }>;
  };
  faq: {
    label: string;
    title: string;
    titleGradient: string;
    viewAll: string;
    items: Array<{ q: string; a: string }>;
  };
  finalCta: {
    label: string;
    title: string;
    subtitle: string;
    cta: string;
  };
  footer: {
    description: string;
    accepting: string;
    contact: string;
    servicesHeading: string;
    companyHeading: string;
    contactNote: string;
    locationLabel: string;
    copyright: string;
    privacy: string;
    terms: string;
    deiraOffice: string;
    requestQuote: string;
  };
  floatingCta: string;
  modal: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    businessTypeLabel: string;
    businessTypePlaceholder: string;
    transactionsLabel: string;
    transactionsPlaceholder: string;
    painPointLabel: string;
    painPointPlaceholder: string;
    privacyNotice: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successMsg: string;
    errorTitle: string;
    notConfiguredMsg: string;
    whatsappFallback: string;
    retryButton: string;
  };
}

export const translations: Record<Lang, Translations> = {
  en: {
    nav: {
      services: "Services",
      industries: "Industries",
      resources: "Resources",
      about: "About",
      contact: "Contact",
      faq: "FAQ",
      inquire: "Inquire Now",
      inquireFree: "Request a Consultation",
      skipToContent: "Skip to main content",
      menuLabel: "Toggle navigation menu",
    },
    hero: {
      badge: "Deira, Dubai Accounting Partner",
      title1: "Outsource Your Accounting",
      title2: "in Dubai.",
      titleGradient: "Focus on Growth.",
      subtitle:
        "BOKURA Accounting and Bookkeeping L.L.C supports UAE businesses with daily bookkeeping, VAT filing, corporate tax registration and returns, WPS payroll, and clear financial reporting.",
      ctaPrimary: "Request a Financial Consultation",
      ctaSecondary: "Explore Our Services",
      badges: [
        "Deira, Dubai Based",
        "UAE VAT & Corporate Tax Support",
        "WPS Payroll Preparation",
        "English & Arabic Service",
      ],
    },
    services: {
      label: "What We Do",
      title: "Comprehensive Financial",
      titleGradient: "Services",
      subtitle:
        "Structured bookkeeping, tax compliance, payroll, and reporting support tailored for mainland LLCs and free zone companies in the UAE.",
      learnMore: "Explore service",
      viewAll: "View all accounting services",
      items: [
        {
          slug: "accounting-bookkeeping",
          title: "Daily Accounting & Bookkeeping",
          description:
            "Accurate recording of financial transactions, bank reconciliations, and general ledger maintenance to keep your accounts organized.",
        },
        {
          slug: "vat-filing-compliance",
          title: "VAT Filing & Compliance",
          description:
            "Preparation and timely submission of UAE VAT returns aligned with Federal Tax Authority (FTA) requirements, plus reconciliation support.",
        },
        {
          slug: "corporate-tax",
          title: "Corporate Tax Advisory & Filing",
          description:
            "End-to-end support for UAE Corporate Tax registration, taxable income computation, and return filing under Federal Decree-Law No. 47 of 2022.",
        },
        {
          slug: "financial-reporting",
          title: "Financial Reporting & Statements",
          description:
            "Profit & Loss statements, Balance Sheets, Cash Flow reports, and structured management packs for owners, banks, and stakeholders.",
          highlights: ["Profit & Loss", "Balance Sheet", "Cash Flow", "Management Packs"],
        },
        {
          slug: "payroll-wps",
          title: "Payroll Management & WPS Support",
          description:
            "Monthly payroll calculations, WPS-ready salary sheet preparation, leave and gratuity tracking, and structured employee payroll records.",
        },
        {
          slug: "inventory-cost-management",
          title: "Inventory Control & Cost Management",
          description:
            "Stock movement tracking, cost of goods sold (COGS) monitoring, and internal inventory controls for trading and retail businesses.",
        },
        {
          slug: "business-consultation",
          title: "Business Consultation Services",
          description:
            "Practical financial planning, budgeting, cash flow visibility, and accounting workflow setup for startups and growing SMEs.",
        },
        {
          slug: "corporate-tax-registration",
          title: "Corporate Tax Registration",
          description:
            "Guided corporate tax registration preparation and documentation organization for UAE mainland and free zone entities.",
          highlights: ["EmaraTax Prep", "Entity Review", "Deadline Tracking"],
        },
        {
          slug: "corporate-tax-filing",
          title: "Corporate Tax Return Filing",
          description:
            "Annual financial computation, tax-adjustment schedules, Small Business Relief assessment, and timely corporate tax return preparation.",
          highlights: ["Tax Schedules", "Relief Assessment", "Annual Filing"],
        },
      ],
    },
    problem: {
      label: "Operational Reality",
      title1: "Is Your Business",
      titleRed: "Losing Visibility",
      title2: "in the Numbers?",
      subtitle:
        "With UAE VAT obligations, Corporate Tax timelines, and WPS payroll rules, disorganized books turn minor record-keeping gaps into avoidable administrative friction and late-filing exposure.",
      items: [
        "Disorganized VAT invoices and return deadlines",
        "Uncertainty around Corporate Tax registration & filing",
        "Unreconciled bank statements and overdue ledgers",
        "Manual payroll sheets and WPS formatting errors",
        "Delayed month-end close and cash flow blind spots",
        "Lack of structured statements for banks or partners",
      ],
    },
    whyUs: {
      label: "Why BOKURA",
      title: "Structured",
      titleGradient: "UAE Accounting",
      title2: "Support.",
      subtitle:
        "We combine consistent daily bookkeeping with practical knowledge of UAE compliance workflows so business owners stay informed.",
      items: [
        {
          title: "UAE Mainland & Free Zone Familiarity",
          desc: "Practical experience supporting Dubai mainland LLCs and UAE free zone companies with their day-to-day accounting workflows.",
        },
        {
          title: "VAT & Corporate Tax Alignment",
          desc: "Clean ledger categorization designed to streamline VAT return preparation and annual corporate tax computations.",
        },
        {
          title: "WPS Payroll Workflow Support",
          desc: "Accurate monthly salary schedules, leave accruals, and WPS file preparation aligned with UAE labor practices.",
        },
        {
          title: "Dedicated Point of Contact",
          desc: "Consistent communication with a team that understands your chart of accounts, vendors, and reporting rhythm.",
        },
        {
          title: "Deira, Dubai Office & Remote UAE Delivery",
          desc: "Physical presence in Deira, Dubai alongside cloud accounting workflows serving clients remotely across all UAE Emirates.",
        },
        {
          title: "Bilingual English & Arabic Communication",
          desc: "Clear financial explanations, consultations, and reporting guidance delivered in both English and Arabic.",
        },
      ],
    },
    about: {
      label: "About BOKURA",
      title: "Your Accounting & Bookkeeping Office",
      titleGradient: "in Deira, Dubai",
      desc1:
        "BOKURA Accounting and Bookkeeping L.L.C is an accounting and bookkeeping service provider based in Deira, Dubai, serving SMEs, startups, mainland LLCs, and free zone companies across the UAE.",
      desc2:
        "We handle daily transaction recording, bank reconciliations, VAT compliance workflows, corporate tax preparation, WPS payroll support, and management reporting so owners can operate with clear financial records.",
      learnMore: "Read more about BOKURA",
      stats: [
        { value: "Deira", label: "Dubai Location" },
        { value: "UAE", label: "Remote Coverage" },
        { value: "EN / AR", label: "Bilingual Support" },
        { value: "Flex", label: "In-Person or Remote" },
      ],
      highlights: [
        {
          title: "Deira, Dubai Presence",
          desc: "Based in Deira, Dubai, offering convenient access for businesses in Dubai and surrounding commercial districts.",
        },
        {
          title: "In-Person & Remote Meetings",
          desc: "Schedule consultations at our Deira office or connect remotely via video call according to your team's schedule.",
        },
        {
          title: "Mainland & Free Zone Scope",
          desc: "Tailored bookkeeping and compliance workflows for SMEs, retail, ecommerce, trading, and service companies.",
        },
      ],
    },
    faq: {
      label: "FAQ",
      title: "Frequently Asked",
      titleGradient: "Questions",
      viewAll: "View full FAQ hub",
      items: [
        {
          q: "What accounting and bookkeeping services does BOKURA provide in Dubai?",
          a: "BOKURA provides daily bookkeeping, bank reconciliations, accounts receivable and payable tracking, VAT filing preparation, corporate tax registration and return support, financial reporting (Profit & Loss, Balance Sheet, Cash Flow), WPS payroll support, inventory cost tracking, and business financial consultation.",
        },
        {
          q: "Does BOKURA handle UAE Corporate Tax registration and filing?",
          a: "Yes. We assist UAE mainland and free zone businesses with Corporate Tax registration preparation, organizing financial statements, calculating taxable income under Federal Decree-Law No. 47 of 2022, assessing Small Business Relief eligibility where applicable, and preparing returns.",
        },
        {
          q: "How does BOKURA support VAT filing and FTA compliance?",
          a: "We review sales and purchase tax invoices, reconcile output and input VAT, prepare periodic VAT return summaries aligned with Federal Tax Authority (FTA) rules, and help maintain organized VAT records for the statutory retention period.",
        },
        {
          q: "Do you work with both free zone companies and mainland LLCs?",
          a: "Yes. We support mainland LLCs as well as companies operating across UAE free zones, adapting reporting structures, expense tracking, and tax documentation to each entity's requirements.",
        },
        {
          q: "What financial reports do you prepare for management or banks?",
          a: "We prepare monthly or quarterly Profit & Loss statements, Balance Sheets, Cash Flow summaries, aged receivables/payables reports, and structured financial packages for management review or external financing applications.",
        },
        {
          q: "Where is BOKURA located and do you serve clients outside Dubai?",
          a: "BOKURA is based in Deira, Dubai, United Arab Emirates. In addition to serving clients across Dubai in person, we provide remote and cloud-based accounting services across Abu Dhabi, Sharjah, Ajman, and the wider UAE.",
        },
        {
          q: "How is outsourced accounting priced?",
          a: "Monthly accounting engagement scope depends on your entity structure, monthly transaction volume, VAT/corporate tax requirements, and payroll headcount. Contact us for a tailored scope assessment and transparent quote.",
        },
        {
          q: "Can BOKURA support businesses in both English and Arabic?",
          a: "Yes. Our team communicates, conducts consultations, and supports financial documentation workflows in both English and Arabic.",
        },
      ],
    },
    finalCta: {
      label: "Take the Next Step",
      title: "Ready for Organized, Reliable Financial Records?",
      subtitle:
        "Speak with BOKURA Accounting and Bookkeeping L.L.C in Deira, Dubai to discuss your bookkeeping, VAT, corporate tax, or payroll needs.",
      cta: "Request a Consultation",
    },
    footer: {
      description:
        "BOKURA Accounting and Bookkeeping L.L.C — Accounting, bookkeeping, VAT compliance, corporate tax, WPS payroll, and financial reporting services in Deira, Dubai, UAE.",
      accepting: "Accepting business inquiries in English & Arabic",
      contact: "Contact & Location",
      servicesHeading: "Core Services",
      companyHeading: "Explore",
      contactNote: "Use our verified inquiry form to schedule a consultation in Deira or remotely.",
      locationLabel: "Deira, Dubai, United Arab Emirates",
      copyright: "BOKURA Accounting and Bookkeeping L.L.C. All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms & Conditions",
      deiraOffice: "Deira, Dubai Office",
      requestQuote: "Contact Us",
    },
    floatingCta: "Consultation",
    modal: {
      title: "Request an Accounting Consultation",
      subtitle:
        "Share your business details below. Your inquiry is validated and delivered directly to our team.",
      nameLabel: "Full Name",
      namePlaceholder: "Your full name",
      phoneLabel: "Phone / WhatsApp Number",
      phonePlaceholder: "+971 5X XXX XXXX",
      emailLabel: "Business Email",
      emailPlaceholder: "name@company.ae",
      businessTypeLabel: "Business Structure",
      businessTypePlaceholder: "Select business structure",
      transactionsLabel: "Monthly Transactions",
      transactionsPlaceholder: "Select estimated volume",
      painPointLabel: "Services Needed / Message",
      painPointPlaceholder: "e.g., Monthly bookkeeping, VAT filing, corporate tax registration, WPS payroll...",
      privacyNotice:
        "By submitting, you agree to our Privacy Policy. We use your details solely to respond to your business inquiry.",
      submit: "Submit Inquiry",
      submitting: "Submitting Inquiry...",
      successTitle: "Inquiry Received",
      successMsg: "Thank you. Your inquiry has been recorded and delivered to our team. We will respond within one business day.",
      errorTitle: "Unable to Submit Automatically",
      notConfiguredMsg:
        "Direct server delivery is currently pending backend configuration. Please review our contact options below.",
      whatsappFallback: "Continue via WhatsApp",
      retryButton: "Try Again",
    },
  },

  ar: {
    nav: {
      services: "الخدمات",
      industries: "القطاعات",
      resources: "المصادر",
      about: "من نحن",
      contact: "تواصل معنا",
      faq: "الأسئلة الشائعة",
      inquire: "استفسر الآن",
      inquireFree: "اطلب استشارة محاسبية",
      skipToContent: "انتقل إلى المحتوى الرئيسي",
      menuLabel: "فتح أو إغلاق قائمة التنقل",
    },
    hero: {
      badge: "شريكك المحاسبي في ديرة، دبي",
      title1: "أوكِل محاسبة شركتك",
      title2: "في دبي.",
      titleGradient: "وركّز على النمو.",
      subtitle:
        "تقدم بوكورا للمحاسبة ومسك الدفاتر ذ.م.م خدمات مسك الدفاتر اليومية، وإعداد إقرارات ضريبة القيمة المضافة، وضريبة الشركات، ودعم رواتب نظام حماية الأجور، والتقارير المالية للشركات في الإمارات.",
      ctaPrimary: "اطلب استشارة محاسبية",
      ctaSecondary: "استعرض خدماتنا",
      badges: [
        "مقرنا في ديرة، دبي",
        "دعم ضريبة القيمة المضافة والشركات",
        "إعداد رواتب نظام حماية الأجور",
        "خدمة باللغتين العربية والإنجليزية",
      ],
    },
    services: {
      label: "خدماتنا",
      title: "خدمات مالية",
      titleGradient: "متكاملة",
      subtitle:
        "مسك دفاتر منظم، وامتثال ضريبي، وإدارة رواتب، وتقارير مالية مصممة لشركات البر الرئيسي والمناطق الحرة في دولة الإمارات.",
      learnMore: "تفاصيل الخدمة",
      viewAll: "عرض جميع خدمات المحاسبة",
      items: [
        {
          slug: "accounting-bookkeeping",
          title: "المحاسبة اليومية ومسك الدفاتر",
          description:
            "تسجيل دقيق للمعاملات المالية وإجراء التسويات البنكية وتنظيم دفتر الأستاذ العام للحفاظ على جاهزية حساباتك.",
        },
        {
          slug: "vat-filing-compliance",
          title: "إعداد ضريبة القيمة المضافة والامتثال",
          description:
            "إعداد ومراجعة إقرارات ضريبة القيمة المضافة وتجهيزها وفق متطلبات الهيئة الاتحادية للضرائب مع مطابقة السجلات.",
        },
        {
          slug: "corporate-tax",
          title: "استشارات وإقرارات ضريبة الشركات",
          description:
            "دعم شامل لتسجيل ضريبة الشركات واحتساب الدخل الخاضع للضريبة وإعداد الإقرارات وفق المرسوم بقانون اتحادي رقم 47 لسنة 2022.",
        },
        {
          slug: "financial-reporting",
          title: "التقارير والقوائم المالية",
          description:
            "إعداد قوائم الأرباح والخسائر والميزانية العمومية والتدفقات النقدية وتقارير الإدارة والبنوك بوضوح ودقة.",
          highlights: ["الأرباح والخسائر", "الميزانية العمومية", "التدفق النقدي", "تقارير الإدارة"],
        },
        {
          slug: "payroll-wps",
          title: "إدارة الرواتب ونظام حماية الأجور",
          description:
            "احتساب الرواتب الشهرية وإعداد ملفات نظام حماية الأجور ومتابعة مستحقات الإجازات ومكافأة نهاية الخدمة.",
        },
        {
          slug: "inventory-cost-management",
          title: "مراقبة المخزون وإدارة التكاليف",
          description:
            "متابعة حركة المخزون وتكلفة البضاعة المباعة وتطبيق ضوابط رقابية داخلية لحماية هوامش الربح في شركات التجارة والتجزئة.",
        },
        {
          slug: "business-consultation",
          title: "الاستشارات المالية للأعمال",
          description:
            "توجيه عملي في التخطيط المالي وإعداد الميزانيات التقديرية وإدارة السيولة وتنظيم الدورة المحاسبية للشركات الناشئة والصغيرة.",
        },
        {
          slug: "corporate-tax-registration",
          title: "التسجيل في ضريبة الشركات",
          description:
            "إعداد ملفات التسجيل في ضريبة الشركات وتنظيم المستندات المطلوبة عبر بوابة إمارات تاكس لشركات البر الرئيسي والمناطق الحرة.",
          highlights: ["بوابة إمارات تاكس", "مراجعة الكيان", "متابعة المواعيد"],
        },
        {
          slug: "corporate-tax-filing",
          title: "تقديم إقرارات ضريبة الشركات",
          description:
            "إعداد التسويات الضريبية السنوية وتقييم أهلية تسهيلات الأعمال الصغيرة وتجهيز إقرار ضريبة الشركات السنوي.",
          highlights: ["الجداول الضريبية", "تقييم الإعفاءات", "الإقرار السنوي"],
        },
      ],
    },
    problem: {
      label: "تحديات الإدارة المالية",
      title1: "هل تفقد شركتك",
      titleRed: "الوضوح المالي",
      title2: "في العمليات اليومية؟",
      subtitle:
        "مع التزامات ضريبة القيمة المضافة وضريبة الشركات ونظام حماية الأجور في الإمارات، يؤدي غياب التنظيم المحاسبي إلى تراكم الأخطاء وتأخير التقارير وزيادة مخاطر الغرامات الإدارية.",
      items: [
        "تشتت فواتير ضريبة القيمة المضافة وضغط مواعيد الإقرارات",
        "عدم وضوح متطلبات التسجيل والإقرار لضريبة الشركات",
        "حسابات بنكية غير مسواة وقيود محاسبية متراكمة",
        "أخطاء يدوية في جداول الرواتب أو ملفات حماية الأجور",
        "تأخر الإغلاق الشهري وصعوبة متابعة التدفق النقدي",
        "غياب قوائم مالية واضحة للبنوك أو الشركاء",
      ],
    },
    whyUs: {
      label: "لماذا بوكورا",
      title: "دعم محاسبي",
      titleGradient: "منظم",
      title2: "في الإمارات.",
      subtitle:
        "نجمع بين الدقة في مسك الدفاتر اليومية والمعرفة العملية بمتطلبات الامتثال المالي في دولة الإمارات.",
      items: [
        {
          title: "خبرة في شركات البر الرئيسي والمناطق الحرة",
          desc: "دعم عملي لمتطلبات الدفاتر والتقارير للشركات ذات المسؤولية المحدودة وشركات المناطق الحرة في دبي والإمارات.",
        },
        {
          title: "تنظيم محاسبي متوافق مع الضرائب",
          desc: "تصنيف واضح للحسابات يسهل إعداد إقرارات ضريبة القيمة المضافة وضريبة الشركات السنوية.",
        },
        {
          title: "تنظيم رواتب نظام حماية الأجور",
          desc: "إعداد كشوف الرواتب الشهرية ومتابعة مستحقات نهاية الخدمة بما يتماشى مع لوائح العمل الإماراتية.",
        },
        {
          title: "متابعة مباشرة ومستمرة",
          desc: "تواصل منتظم مع فريق يتابع دليل حساباتك ومورديك وجدول تقاريرك الدورية.",
        },
        {
          title: "مقر في ديرة، دبي وخدمة عن بُعد",
          desc: "وجودنا في ديرة، دبي مع أنظمة محاسبية سحابية تتيح خدمة الشركات في جميع إمارات الدولة.",
        },
        {
          title: "خدمة باللغتين العربية والإنجليزية",
          desc: "تواصل واستشارات وتقارير مفهومة باللغتين العربية والإنجليزية لخدمة أصحاب الأعمال وفِرقهم.",
        },
      ],
    },
    about: {
      label: "عن بوكورا",
      title: "مكتبك للمحاسبة ومسك الدفاتر",
      titleGradient: "في ديرة، دبي",
      desc1:
        "بوكورا للمحاسبة ومسك الدفاتر ذ.م.م شركة متخصصة في خدمات المحاسبة ومسك الدفاتر في ديرة، دبي، تدعم الشركات الصغيرة والمتوسطة والشركات الناشئة وشركات البر الرئيسي والمناطق الحرة في الإمارات.",
      desc2:
        "يتولى فريقنا تسجيل المعاملات اليومية والتسويات البنكية وإعداد إقرارات ضريبة القيمة المضافة وضريبة الشركات ودعم رواتب نظام حماية الأجور والتقارير المالية لتبقى أرقامك منظمة وواضحة.",
      learnMore: "تعرّف على بوكورا",
      stats: [
        { value: "ديرة", label: "المقر في دبي" },
        { value: "الإمارات", label: "تغطية عن بُعد" },
        { value: "عربي / EN", label: "خدمة ثنائية اللغة" },
        { value: "مرن", label: "حضوري أو عن بُعد" },
      ],
      highlights: [
        {
          title: "موقع في ديرة، دبي",
          desc: "مقرنا في ديرة بدبي لسهولة الوصول واللقاءات المباشرة لأصحاب الأعمال في دبي والمناطق المجاورة.",
        },
        {
          title: "اجتماعات حضورية وعن بُعد",
          desc: "إمكانية جدولة الاستشارات حضورياً في ديرة أو عبر الإنترنت بما يتناسب مع جدول عملك.",
        },
        {
          title: "دعم البر الرئيسي والمناطق الحرة",
          desc: "خدمات مصممة لقطاعات التجارة والتجزئة والتجارة الإلكترونية والخدمات والشركات الناشئة.",
        },
      ],
    },
    faq: {
      label: "الأسئلة الشائعة",
      title: "الأسئلة",
      titleGradient: "المتكررة",
      viewAll: "عرض صفحة الأسئلة الكاملة",
      items: [
        {
          q: "ما خدمات المحاسبة ومسك الدفاتر التي تقدمها بوكورا في دبي؟",
          a: "تقدم بوكورا خدمات مسك الدفاتر اليومية، والتسويات البنكية، ومتابعة الذمم المدينة والدائنة، وإعداد إقرارات ضريبة القيمة المضافة، ودعم التسجيل والإقرار لضريبة الشركات، وإعداد القوائم والتقارير المالية، وإدارة رواتب نظام حماية الأجور، ومراقبة المخزون، والاستشارات المالية للأعمال.",
        },
        {
          q: "هل تساعدون في تسجيل ضريبة الشركات وتقديم الإقرارات في الإمارات؟",
          a: "نعم. ندعم شركات البر الرئيسي والمناطق الحرة في تجهيز طلبات التسجيل في ضريبة الشركات، وتنظيم القوائم المالية، واحتساب الدخل الخاضع للضريبة وفق المرسوم بقانون اتحادي رقم 47 لسنة 2022، وتقييم أهلية تسهيلات الأعمال الصغيرة عند انطباقها.",
        },
        {
          q: "كيف تتعاملون مع ضريبة القيمة المضافة والامتثال لهيئة الضرائب؟",
          a: "نراجع فواتير المبيعات والمشتريات الضريبية، ونطابق ضريبة المخرجات والمدخلات، ونُعد ملخص الإقرار الدوري وفق لوائح الهيئة الاتحادية للضرائب مع حفظ السجلات بشكل منظم.",
        },
        {
          q: "هل تعملون مع شركات المناطق الحرة وشركات البر الرئيسي؟",
          a: "نعم. نخدم الشركات ذات المسؤولية المحدودة في البر الرئيسي وكذلك شركات المناطق الحرة في الإمارات مع تكييف التقارير ومتطلبات التوثيق لكل كيان.",
        },
        {
          q: "ما التقارير المالية التي تعدّونها للإدارة أو البنوك؟",
          a: "نُعد قوائم الأرباح والخسائر، والميزانية العمومية، وملخصات التدفق النقدي، وتقارير أعمار الذمم، وحزم التقارير المالية المنظمة لمراجعة الإدارة أو طلبات التمويل البنكي.",
        },
        {
          q: "أين يقع مقر بوكورا وهل تخدمون شركات خارج دبي؟",
          a: "يقع مقرنا في ديرة، دبي في دولة الإمارات العربية المتحدة. وإلى جانب خدمة العملاء حضورياً في دبي، نقدم خدمات محاسبية سحابية وعن بُعد للشركات في أبوظبي والشارقة وعجمان وبقية إمارات الدولة.",
        },
        {
          q: "كيف يتم تحديد تكلفة خدمات المحاسبة الشهرية؟",
          a: "تعتمد الباقة الشهرية على هيكل الشركة القانوني، وحجم المعاملات الشهرية، والتزامات ضريبة القيمة المضافة وضريبة الشركات، وعدد الموظفين في كشف الرواتب. تواصل معنا للحصول على عرض واضح ومخصص.",
        },
        {
          q: "هل تتوفر الخدمة باللغتين العربية والإنجليزية؟",
          a: "نعم. يقدم فريقنا الاستشارات والتواصل ودعم التقارير المالية باللغتين العربية والإنجليزية.",
        },
      ],
    },
    finalCta: {
      label: "ابدأ الآن",
      title: "هل تبحث عن نظام محاسبي منظم وموثوق لشركتك؟",
      subtitle:
        "تواصل مع بوكورا للمحاسبة ومسك الدفاتر ذ.م.م في ديرة، دبي لمناقشة احتياجات شركتك في مسك الدفاتر والضرائب والرواتب.",
      cta: "اطلب استشارة محاسبية",
    },
    footer: {
      description:
        "بوكورا للمحاسبة ومسك الدفاتر ذ.م.م — خدمات المحاسبة ومسك الدفاتر، وضريبة القيمة المضافة، وضريبة الشركات، ونظام حماية الأجور، والتقارير المالية في ديرة، دبي.",
      accepting: "نستقبل استفسارات الأعمال باللغتين العربية والإنجليزية",
      contact: "التواصل والموقع",
      servicesHeading: "الخدمات الأساسية",
      companyHeading: "روابط مهمة",
      contactNote: "استخدم نموذج التواصل الموثق لحجز استشارة في ديرة أو عن بُعد.",
      locationLabel: "ديرة، دبي، الإمارات العربية المتحدة",
      copyright: "بوكورا للمحاسبة ومسك الدفاتر ذ.م.م. جميع الحقوق محفوظة.",
      privacy: "سياسة الخصوصية",
      terms: "الشروط والأحكام",
      deiraOffice: "مكتب ديرة، دبي",
      requestQuote: "تواصل معنا",
    },
    floatingCta: "طلب استشارة",
    modal: {
      title: "اطلب استشارة محاسبية",
      subtitle: "أدخل بيانات شركتك وسيتم التحقق من الطلب وإرساله مباشرةً إلى فريقنا.",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "اسمك الكامل",
      phoneLabel: "رقم الهاتف / واتساب",
      phonePlaceholder: "+971 5X XXX XXXX",
      emailLabel: "البريد الإلكتروني للعمل",
      emailPlaceholder: "name@company.ae",
      businessTypeLabel: "الكيان القانوني للشركة",
      businessTypePlaceholder: "اختر نوع الشركة",
      transactionsLabel: "المعاملات الشهرية التقديرية",
      transactionsPlaceholder: "اختر الحجم التقديري",
      painPointLabel: "الخدمات المطلوبة / رسالتك",
      painPointPlaceholder: "مثال: مسك الدفاتر الشهري، ضريبة القيمة المضافة، ضريبة الشركات، الرواتب...",
      privacyNotice:
        "بإرسال هذا النموذج، فإنك توافق على سياسة الخصوصية. تُستخدم بياناتك للرد على استفسارك التجاري فقط.",
      submit: "إرسال الطلب",
      submitting: "جاري إرسال الطلب...",
      successTitle: "تم استلام طلبك بنجاح",
      successMsg: "شكراً لتواصلك مع بوكورا. تم تسجيل طلبك وإرساله لفريقنا، وسنتواصل معك خلال يوم عمل واحد.",
      errorTitle: "تعذّر الإرسال التلقائي",
      notConfiguredMsg:
        "جهة استلام الطلبات على الخادم غير مفعّلة في هذه البيئة حالياً. يرجى استخدام خيارات التواصل البديلة أدناه.",
      whatsappFallback: "المتابعة عبر واتساب",
      retryButton: "إعادة المحاولة",
    },
  },
};
