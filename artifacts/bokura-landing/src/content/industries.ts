import type { IndustryDefinition } from "./types";

export const ALL_INDUSTRIES: IndustryDefinition[] = [
  {
    slug: "small-businesses",
    lastmod: "2026-12-11",
    status: "published",
    relatedServiceSlugs: ["accounting-bookkeeping", "vat-filing-compliance", "payroll-wps"],
    relatedResourceSlugs: ["monthly-bookkeeping-checklist", "uae-vat-registration-guide"],
    content: {
      en: {
        name: "Small Businesses & SMEs",
        shortDesc: "Outsourced monthly bookkeeping, VAT filing, Corporate Tax, and payroll support sized for UAE SMEs.",
        metaTitle: "Accounting Services for Small Businesses in Dubai | BOKURA",
        metaDescription:
          "Dedicated accounting, bookkeeping, VAT filing, Corporate Tax, and payroll support for small businesses and SMEs in Dubai and across the UAE.",
        h1: "Accounting Services for Small Businesses in Dubai",
        directAnswerQuestion: "What accounting support do small businesses in Dubai need?",
        directAnswer:
          "Small businesses in Dubai need consistent monthly bookkeeping, bank reconciliations, VAT threshold monitoring and return filing, UAE Corporate Tax registration and annual filing (including Small Business Relief assessment), and WPS payroll management—delivered reliably without the cost of hiring a full-time finance department.",
        accountingChallenges: [
          "Founders spending evenings sorting receipts instead of serving customers",
          "Uncertainty around when taxable revenue crosses the AED 375,000 VAT registration threshold",
          "Mixing owner payments and company cash flow without clear drawings records",
          "Year-end Corporate Tax stress when monthly books were left unclosed",
        ],
        howBokuraHelps: [
          "Monthly transaction categorization and bank reconciliations",
          "VAT registration threshold tracking and quarterly Form VAT 201 preparation",
          "Corporate Tax registration and Small Business Relief evaluation",
          "Simple monthly P&L and cash flow summaries so owners know true net profit",
        ],
        complianceFocus: [
          "VAT threshold monitoring (AED 187,500 voluntary / AED 375,000 mandatory)",
          "Corporate Tax registration within FTA timelines and annual return preparation",
          "5-year VAT and 7-year Corporate Tax record archiving",
        ],
        recommendedServices: ["Monthly Bookkeeping", "VAT Filing & Compliance", "Corporate Tax Support", "WPS Payroll"],
        faqs: [
          {
            q: "Is outsourced accounting better than hiring a full-time accountant for a small UAE business?",
            a: "For most small businesses with low-to-moderate transaction volume, outsourcing eliminates visa, insurance, end-of-service, and recruitment costs while maintaining continuous monthly bookkeeping and tax-ready records.",
          },
          {
            q: "Do small businesses with under AED 375,000 profit still need Corporate Tax compliance?",
            a: "Yes. Registered businesses must file an annual Corporate Tax return even when taxable income is within the 0% threshold or eligible for Small Business Relief.",
          },
        ],
      },
      ar: {
        name: "الشركات الصغيرة والمتوسطة",
        shortDesc: "مسك دفاتر شهري، إقرارات ضريبة القيمة المضافة، ضريبة الشركات، ودعم الرواتب بحجم يناسب الشركات الصغيرة في الإمارات.",
        metaTitle: "خدمات المحاسبة للشركات الصغيرة في دبي | بوكورا",
        metaDescription:
          "خدمات محاسبة ومسك دفاتر وإقرارات ضريبة القيمة المضافة وضريبة الشركات والرواتب للشركات الصغيرة والمتوسطة في دبي والإمارات.",
        h1: "خدمات المحاسبة للشركات الصغيرة والمتوسطة في دبي",
        directAnswerQuestion: "ما الدعم المحاسبي الذي تحتاجه الشركات الصغيرة في دبي؟",
        directAnswer:
          "تحتاج الشركات الصغيرة في دبي إلى مسك دفاتر شهري منتظم، وتسويات بنكية، ومتابعة حد التسجيل في ضريبة القيمة المضافة وتقديم الإقرارات، والتسجيل في ضريبة الشركات وتقييم تسهيلات الأعمال الصغيرة، وإدارة رواتب نظام حماية الأجور دون تكلفة تعيين قسم مالي متفرغ.",
        accountingChallenges: [
          "انشغال أصحاب المشاريع بجمع الفواتير يدوياً بدلاً من متابعة المبيعات والعملاء",
          "عدم متابعة اقتراب الإيرادات من حد التسجيل الإلزامي لضريبة القيمة المضافة (375,000 درهم)",
          "تداخل مسحوبات المالك مع مصروفات الشركة التشغيلية",
          "تراكم الدفاتر غير المغلقة حتى اقتراب موعد إقرار ضريبة الشركات",
        ],
        howBokuraHelps: [
          "تصنيف المعاملات الشهرية ومطابقة الكشوف البنكية بدقة",
          "متابعة حدود ضريبة القيمة المضافة وإعداد إقرار VAT 201 ربع السنوي",
          "تسجيل ضريبة الشركات وتقييم أهلية تسهيلات الأعمال الصغيرة",
          "تقارير شهرية مبسطة للأرباح والخسائر والتدفق النقدي",
        ],
        complianceFocus: [
          "مراقبة حدود ضريبة القيمة المضافة (187,500 درهم اختياري / 375,000 درهم إلزامي)",
          "الالتزام بمواعيد تسجيل وإقرار ضريبة الشركات",
          "حفظ السجلات لمدة 5 سنوات للضريبة المضافة و7 سنوات لضريبة الشركات",
        ],
        recommendedServices: ["مسك الدفاتر الشهري", "ضريبة القيمة المضافة", "ضريبة الشركات", "رواتب نظام حماية الأجور"],
        faqs: [
          {
            q: "هل الاستعانة بمكتب محاسبة أفضل للشركة الصغيرة من تعيين محاسب متفرغ؟",
            a: "في معظم الشركات الصغيرة ذات الحجم المتوسط من المعاملات، يوفر التعاقد الخارجي تكاليف التأشيرة والتأمين ومكافأة نهاية الخدمة مع ضمان استمرارية إغلاق الحسابات شهرياً.",
          },
          {
            q: "هل تحتاج الشركة الصغيرة التي تقل أرباحها عن 375,000 درهم لتقديم إقرار ضريبة الشركات؟",
            a: "نعم، يجب على كل شركة مسجلة تقديم إقرار سنوي لضريبة الشركات حتى لو كانت ضمن شريحة 0% أو مؤهلة لتسهيلات الأعمال الصغيرة.",
          },
        ],
      },
    },
  },
  {
    slug: "startups",
    lastmod: "2026-12-11",
    status: "published",
    relatedServiceSlugs: ["accounting-bookkeeping", "business-consultation", "corporate-tax-registration"],
    relatedResourceSlugs: ["monthly-bookkeeping-checklist", "uae-corporate-tax-overview"],
    content: {
      en: {
        name: "Startups & New Ventures",
        shortDesc: "Day-one chart of accounts, burn-rate tracking, Corporate Tax registration, and investor-ready reporting.",
        metaTitle: "Accounting Services for Startups in Dubai | BOKURA",
        metaDescription:
          "Startup accounting in Dubai: day-one bookkeeping setup, cash burn tracking, Corporate Tax registration within 3 months, and investor financial packs.",
        h1: "Accounting & Financial Setup for Startups in Dubai",
        directAnswerQuestion: "What financial obligations do newly incorporated Dubai startups face?",
        directAnswer:
          "Newly formed Dubai startups must establish proper accounting records from incorporation, track pre-revenue capital and expenses, apply for UAE Corporate Tax registration within 3 months of incorporation (under FTA Decision No. 3 of 2024), monitor VAT thresholds, and prepare structured financial reports for founders and investors.",
        accountingChallenges: [
          "Tracking founder-paid pre-incorporation expenses and initial share capital",
          "Missing the 3-month Corporate Tax registration window after trade license issuance",
          "Lack of clear monthly burn rate and runway visibility",
        ],
        howBokuraHelps: [
          "Day-one accounting setup and cloud workflow design",
          "Corporate Tax registration preparation within statutory timelines",
          "Monthly cash burn, runway, and budget-vs-actual tracking",
          "Clean financial packages formatted for angel or institutional due diligence",
        ],
        complianceFocus: [
          "3-month Corporate Tax registration deadline for new juridical entities",
          "VAT voluntary vs. mandatory threshold planning",
          "Clean equity, founder loan, and contractor documentation",
        ],
        recommendedServices: ["Business Consultation", "Corporate Tax Registration", "Financial Reporting", "Monthly Bookkeeping"],
        faqs: [
          {
            q: "Do pre-revenue startups in Dubai need to register for Corporate Tax?",
            a: "Yes. Newly incorporated UAE companies must register for Corporate Tax with the FTA within 3 months of incorporation regardless of whether they have generated revenue yet.",
          },
        ],
      },
      ar: {
        name: "الشركات الناشئة والمشاريع الجديدة",
        shortDesc: "تأسيس دليل الحسابات منذ اليوم الأول، متابعة معدل الحرق المالي، التسجيل في ضريبة الشركات، وتقارير المستثمرين.",
        metaTitle: "خدمات المحاسبة للشركات الناشئة في دبي | بوكورا",
        metaDescription:
          "محاسبة الشركات الناشئة في دبي: تنظيم الدفاتر منذ التأسيس، متابعة السيولة، التسجيل في ضريبة الشركات خلال 3 أشهر، وتقارير المستثمرين.",
        h1: "خدمات المحاسبة وتأسيس الأنظمة المالية للشركات الناشئة في دبي",
        directAnswerQuestion: "ما الالتزامات المالية التي تواجه الشركات الناشئة حديثة التأسيس في دبي؟",
        directAnswer:
          "تلتزم الشركات الناشئة في دبي بتأسيس سجلات محاسبية منتظمة منذ التأسيس، وتوثيق رأس المال ومصاريف ما قبل الإيرادات، والتسجيل في ضريبة الشركات خلال 3 أشهر من التأسيس وفق قرار الهيئة رقم 3 لسنة 2024، ومتابعة حدود ضريبة القيمة المضافة.",
        accountingChallenges: [
          "توثيق مصاريف التأسيس المدفوعة من المؤسسين ورأس المال المودع",
          "تفويت مهلة الـ 3 أشهر للتسجيل في ضريبة الشركات بعد صدور الرخصة",
          "غياب رؤية واضحة لمعدل استهلاك السيولة الشهري وفترة الكفاية المالية",
        ],
        howBokuraHelps: [
          "إعداد دليل الحسابات والدورة المحاسبية منذ اليوم الأول",
          "تجهيز طلب التسجيل في ضريبة الشركات ضمن المهلة النظامية",
          "متابعة شهرية لمعدل الحرق النقدي ومقارنة الموازنة بالفعلية",
          "تجهيز تقارير مالية واضحة لمراجعات الشركاء والمستثمرين",
        ],
        complianceFocus: [
          "مهلة الـ 3 أشهر لتسجيل الكيانات الاعتبارية الجديدة في ضريبة الشركات",
          "التخطيط للتسجيل الاختياري أو الإلزامي في ضريبة القيمة المضافة",
          "توثيق عقود المستقلين وحسابات جاري الشركاء",
        ],
        recommendedServices: ["الاستشارات المالية", "التسجيل في ضريبة الشركات", "التقارير المالية", "مسك الدفاتر"],
        faqs: [
          {
            q: "هل يجب على الشركة الناشئة التي لم تحقق إيرادات بعد التسجيل في ضريبة الشركات؟",
            a: "نعم، يجب على الشركات الاعتبارية المؤسسة حديثاً في الإمارات التسجيل لدى الهيئة الاتحادية للضرائب خلال 3 أشهر من تاريخ التأسيس بغض النظر عن بدء الإيرادات.",
          },
        ],
      },
    },
  },
  {
    slug: "free-zone-companies",
    lastmod: "2026-12-11",
    status: "published",
    relatedServiceSlugs: ["accounting-bookkeeping", "corporate-tax", "financial-reporting"],
    relatedResourceSlugs: ["uae-corporate-tax-overview", "uae-vat-registration-guide"],
    content: {
      en: {
        name: "UAE Free Zone Companies",
        shortDesc: "Bookkeeping, Qualifying Income record separation, VAT compliance, and Corporate Tax support for UAE free zones.",
        metaTitle: "Accounting for Free Zone Companies in UAE | BOKURA",
        metaDescription:
          "Specialized bookkeeping, Corporate Tax, VAT, and financial reporting support for UAE free zone companies (DMCC, JAFZA, IFZA, DIFC, RAKEZ, Sharjah free zones).",
        h1: "Accounting Services for UAE Free Zone Companies",
        directAnswerQuestion: "Do UAE free zone companies need bookkeeping and Corporate Tax filing?",
        directAnswer:
          "Yes. UAE free zone companies must maintain proper accounting records, register for and file annual Corporate Tax returns, track Qualifying vs. Non-Qualifying Income separately if seeking the 0% Qualifying Free Zone Person rate, and comply with authority financial statement rules and VAT obligations.",
        accountingChallenges: [
          "Separating Qualifying Income from Non-Qualifying Income (de minimis monitoring)",
          "Designated Zone vs. standard free zone VAT rules for goods and services",
          "Preparing clean annual financial statements where required by free zone authorities or Qualifying Free Zone Person conditions",
        ],
        howBokuraHelps: [
          "Segmented revenue and expense tracking for Qualifying vs. Non-Qualifying activities",
          "Designated Zone VAT treatment checks on goods imports and mainland transfers",
          "Annual financial statement compilation ready for independent statutory auditors",
        ],
        complianceFocus: [
          "Mandatory Corporate Tax registration and annual return filing",
          "Qualifying Free Zone Person (QFZP) documentation & audited financial statement readiness",
          "Free zone authority annual license renewal accounting requirements",
        ],
        recommendedServices: ["Corporate Tax Advisory", "Financial Reporting", "VAT Filing & Compliance", "Monthly Bookkeeping"],
        faqs: [
          {
            q: "Are Qualifying Free Zone Persons required to prepare audited financial statements?",
            a: "Under UAE Corporate Tax Ministerial Decisions, Qualifying Free Zone Persons seeking the 0% rate on Qualifying Income are required to prepare and maintain audited financial statements. BOKURA organizes your books and prepares financial statements ready for review by an independent licensed auditor.",
          },
        ],
      },
      ar: {
        name: "شركات المناطق الحرة في الإمارات",
        shortDesc: "مسك الدفاتر، وفصل سجلات الدخل المؤهل، وضريبة القيمة المضافة، وضريبة الشركات لشركات المناطق الحرة.",
        metaTitle: "خدمات المحاسبة لشركات المناطق الحرة في الإمارات | بوكورا",
        metaDescription:
          "خدمات محاسبة ومسك دفاتر وضريبة الشركات وضريبة القيمة المضافة وتقارير مالية لشركات المناطق الحرة في دبي والإمارات.",
        h1: "خدمات المحاسبة لشركات المناطق الحرة في الإمارات",
        directAnswerQuestion: "هل تحتاج شركات المناطق الحرة في الإمارات إلى مسك دفاتر وتقديم إقرار ضريبة الشركات؟",
        directAnswer:
          "نعم، تلتزم شركات المناطق الحرة بالاحتفاظ بسجلات محاسبية منتظمة، والتسجيل وتقديم إقرار ضريبة الشركات السنوي، وفصل سجلات الدخل المؤهل عن غير المؤهل عند الاستفادة من نسبة 0% للشخص المؤهل في المنطقة الحرة، إضافةً إلى الالتزام بمتطلبات ضريبة القيمة المضافة.",
        accountingChallenges: [
          "فصل إيرادات وتكاليف الدخل المؤهل عن الدخل غير المؤهل ومراقبة حد الإعفاء النسبي",
          "اختلاف معالجة ضريبة القيمة المضافة بين المناطق المحددة والمناطق الحرة الأخرى",
          "تجهيز القوائم المالية السنوية المطلوبة لمتطلبات سلطة المنطقة الحرة أو شروط الإعفاء الضريبي",
        ],
        howBokuraHelps: [
          "تتبع منفصل للإيرادات والمصروفات حسب الأنشطة المؤهلة وغير المؤهلة",
          "مراجعة معالجة ضريبة القيمة المضافة لتوريدات المناطق المحددة والبر الرئيسي",
          "إعداد القوائم المالية السنوية جاهزة للمدقق الخارجي المستقل",
        ],
        complianceFocus: [
          "إلزامية التسجيل وتقديم الإقرار السنوي لضريبة الشركات",
          "توثيق شروط الشخص المؤهل في المنطقة الحرة وجاهزية القوائم المالية للتدقيق",
          "متطلبات تجديد الرخصة لدى سلطة المنطقة الحرة",
        ],
        recommendedServices: ["استشارات ضريبة الشركات", "التقارير المالية", "ضريبة القيمة المضافة", "مسك الدفاتر"],
        faqs: [
          {
            q: "هل يُشترط على الشخص المؤهل في المنطقة الحرة إعداد قوائم مالية مدققة؟",
            a: "نعم، بموجب القرارات الوزارية لضريبة الشركات، يُشترط على الشخص المؤهل في المنطقة الحرة الحفاظ على قوائم مالية مدققة، وتُجهّز بوكورا دفاترك وقوائمك المالية لتكون مستوفاة وجاهزة للمدقق القانوني المستقل.",
          },
        ],
      },
    },
  },
  {
    slug: "mainland-companies",
    lastmod: "2026-12-11",
    status: "published",
    relatedServiceSlugs: ["accounting-bookkeeping", "vat-filing-compliance", "payroll-wps", "corporate-tax"],
    relatedResourceSlugs: ["uae-corporate-tax-overview", "uae-wps-payroll-guide"],
    content: {
      en: {
        name: "Mainland LLC Companies",
        shortDesc: "Full-cycle accounting, VAT compliance, Corporate Tax, and MoHRE WPS payroll support for Dubai mainland LLCs.",
        metaTitle: "Accounting for Mainland LLC Companies in Dubai | BOKURA",
        metaDescription:
          "Accounting, VAT filing, Corporate Tax compliance, and MoHRE WPS payroll support tailored for Dubai mainland LLC companies and commercial establishments.",
        h1: "Accounting & Compliance for Mainland LLC Companies in Dubai",
        directAnswerQuestion: "What accounting and compliance workflows do Dubai mainland LLCs need?",
        directAnswer:
          "Dubai mainland LLCs require compliant monthly double-entry bookkeeping, quarterly or monthly FTA VAT returns, annual Corporate Tax registration and filing (0% up to AED 375,000 and 9% above), and timely MoHRE Wages Protection System (WPS) payroll processing.",
        accountingChallenges: [
          "High volume of local supplier invoices, rent (Ejari), utility, and government fee receipts",
          "Monthly WPS payroll deadlines with MoHRE compliance checks",
          "Coordinating VAT, Corporate Tax, and Commercial Companies record retention together",
        ],
        howBokuraHelps: [
          "Organized monthly bookkeeping and supplier/customer ledger reconciliations",
          "End-to-end VAT 201 and Corporate Tax computation schedules",
          "Monthly WPS SIF payroll preparation and leave/gratuity accruals",
        ],
        complianceFocus: [
          "UAE Commercial Companies Law record-keeping",
          "MoHRE WPS monthly payroll timelines",
          "FTA VAT & Corporate Tax filing calendars",
        ],
        recommendedServices: ["Monthly Bookkeeping", "WPS Payroll Support", "VAT Filing", "Corporate Tax"],
        faqs: [
          {
            q: "Do mainland LLCs need WPS payroll support?",
            a: "Yes. Mainland establishments registered with MoHRE must pay employee wages electronically through approved WPS channels on schedule.",
          },
        ],
      },
      ar: {
        name: "شركات البر الرئيسي (ذ.م.م)",
        shortDesc: "دورة محاسبية متكاملة، ضريبة القيمة المضافة، ضريبة الشركات، ورواتب نظام حماية الأجور لشركات البر الرئيسي في دبي.",
        metaTitle: "خدمات المحاسبة لشركات البر الرئيسي في دبي | بوكورا",
        metaDescription:
          "مسك الدفاتر، ضريبة القيمة المضافة، ضريبة الشركات، ودعم رواتب نظام حماية الأجور لشركات المسؤولية المحدودة في البر الرئيسي بدبي.",
        h1: "خدمات المحاسبة والامتثال لشركات البر الرئيسي في دبي",
        directAnswerQuestion: "ما متطلبات المحاسبة والامتثال الأساسية لشركات البر الرئيسي في دبي؟",
        directAnswer:
          "تحتاج شركات البر الرئيسي ذات المسؤولية المحدودة في دبي إلى مسك دفاتر شهري منتظم، وتقديم إقرارات ضريبة القيمة المضافة، والتسجيل وتقديم إقرار ضريبة الشركات السنوي، ومعالجة الرواتب شهرياً عبر نظام حماية الأجور (WPS) التابع لوزارة الموارد البشرية والتوطين.",
        accountingChallenges: [
          "كثرة فواتير الموردين المحليين وعقود الإيجار والرسوم الحكومية الشهرية",
          "التزامات مواعيد نظام حماية الأجور الشهرية ومطابقة بيانات الموظفين",
          "توحيد سجلات ضريبة القيمة المضافة وضريبة الشركات وقانون الشركات التجارية",
        ],
        howBokuraHelps: [
          "مسك دفاتر شهري منظم ومطابقة حسابات العملاء والموردين",
          "إعداد جداول ضريبة القيمة المضافة وضريبة الشركات بدقة",
          "تجهيز ملفات الرواتب الشهرية (SIF) ومخصصات نهاية الخدمة",
        ],
        complianceFocus: [
          "حفظ السجلات وفق قانون الشركات التجارية الإماراتي",
          "مواعيد تحويل الرواتب عبر نظام حماية الأجور",
          "تقويم إقرارات ضريبة القيمة المضافة وضريبة الشركات",
        ],
        recommendedServices: ["مسك الدفاتر الشهري", "رواتب نظام حماية الأجور", "ضريبة القيمة المضافة", "ضريبة الشركات"],
        faqs: [
          {
            q: "هل تخضع شركات البر الرئيسي لنظام حماية الأجور؟",
            a: "نعم، تلتزم منشآت البر الرئيسي المسجلة في وزارة الموارد البشرية والتوطين بتحويل رواتب الموظفين عبر قنوات نظام حماية الأجور المعتمدة في مواعيدها.",
          },
        ],
      },
    },
  },
  {
    slug: "retail",
    lastmod: "2026-12-11",
    status: "published",
    relatedServiceSlugs: ["accounting-bookkeeping", "vat-filing-compliance", "inventory-cost-management", "payroll-wps"],
    relatedResourceSlugs: ["monthly-bookkeeping-checklist", "uae-vat-calculator"],
    content: {
      en: {
        name: "Retail Businesses",
        shortDesc: "POS daily sales reconciliation, card/cash settlement tracking, VAT accuracy, and store inventory controls.",
        metaTitle: "Retail Accounting & Bookkeeping Services Dubai | BOKURA",
        metaDescription:
          "Accounting for Dubai retail shops and multi-branch stores: daily POS sales reconciliation, payment terminal fees, VAT returns, and stock cost tracking.",
        h1: "Accounting & Bookkeeping for Retail Businesses in Dubai",
        directAnswerQuestion: "What makes retail accounting in Dubai unique?",
        directAnswer:
          "Retail businesses process high volumes of daily cash, card, and digital wallet sales across POS terminals, requiring daily Z-report reconciliations, accurate tracking of merchant processing fees, strict simplified vs. full tax invoice VAT compliance, and continuous inventory shrinkage controls.",
        accountingChallenges: [
          "POS gross sales differing from net bank card settlements due to merchant fees and timing lags",
          "Petty cash leakage across store shifts",
          "Multi-SKU stock valuation and seasonal margin tracking",
        ],
        howBokuraHelps: [
          "POS-to-bank settlement reconciliations capturing gross sales, VAT, and merchant fees separately",
          "Structured cash control and store petty cash tracking",
          "Inventory cost monitoring and branch-level Profit & Loss reporting",
        ],
        complianceFocus: [
          "Simplified Tax Invoice vs. Full Tax Invoice VAT rules",
          "Accurate output VAT calculation on VAT-inclusive retail prices",
          "Retail staff WPS payroll and commission tracking",
        ],
        recommendedServices: ["Monthly Bookkeeping", "Inventory & Cost Control", "VAT Filing", "WPS Payroll"],
        faqs: [
          {
            q: "How do you account for card machine fees in retail sales?",
            a: "We record gross sales and output VAT based on POS totals, then reconcile net bank deposits against merchant settlement reports so acquiring fees are recorded accurately as operating expenses—never netted off taxable revenue.",
          },
        ],
      },
      ar: {
        name: "شركات التجزئة والمتاجر",
        shortDesc: "مطابقة مبيعات نقاط البيع اليومية، تسوية مدفوعات البطاقات، دقة ضريبة القيمة المضافة، وضبط المخزون.",
        metaTitle: "خدمات المحاسبة لشركات التجزئة في دبي | بوكورا",
        metaDescription:
          "محاسبة متاجر التجزئة في دبي: مطابقة تقارير نقاط البيع اليومية، تتبع عمولات البطاقات، إقرارات ضريبة القيمة المضافة، ومراقبة المخزون.",
        h1: "خدمات المحاسبة ومسك الدفاتر لشركات التجزئة في دبي",
        directAnswerQuestion: "ما الذي يميز المحاسبة لمتاجر التجزئة في دبي؟",
        directAnswer:
          "تعالج متاجر التجزئة عدداً كبيراً من المبيعات اليومية نقداً وبالبطاقات عبر أجهزة نقاط البيع، مما يتطلب مطابقة يومية لتقارير الإغلاق، وفصل عمولات بوابات الدفع، واستخراج ضريبة القيمة المضافة بدقة من الأسعار الشاملة للضريبة، ومراقبة المخزون.",
        accountingChallenges: [
          "اختلاف إجمالي مبيعات نقاط البيع عن صافي الإيداع البنكي بسبب عمولات البطاقات وفوارق التوقيت",
          "ضبط العهدة النقدية في الفروع وتعدد الورديات",
          "تقييم المخزون متعدد الأصناف ومتابعة هوامش الربح الموسمية",
        ],
        howBokuraHelps: [
          "مطابقة مبيعات نقاط البيع مع تسويات البنك وإثبات المبيعات والضريبة والعمولات بشكل منفصل",
          "تنظيم سجلات النقدية والمصروفات النثرية للفروع",
          "مراقبة تكلفة المخزون وإعداد قوائم أرباح وخسائر لكل فرع",
        ],
        complianceFocus: [
          "ضوابط الفاتورة الضريبية المبسطة مقابل الفاتورة الضريبية الكاملة",
          "استخراج ضريبة المخرجات بدقة من المبيعات الشاملة للضريبة",
          "رواتب موظفي المتاجر والعمولات وفق نظام حماية الأجور",
        ],
        recommendedServices: ["مسك الدفاتر", "مراقبة المخزون", "ضريبة القيمة المضافة", "رواتب نظام حماية الأجور"],
        faqs: [
          {
            q: "كيف تُعالج عمولات أجهزة البطاقات في محاسبة التجزئة؟",
            a: "نسجل إجمالي المبيعات وضريبة القيمة المضافة من تقارير نقاط البيع، ثم نطابق صافي المبالغ المودعة في البنك لإثبات عمولات البطاقات كمصروف تشغيلي دون خصمها من الإيراد الخاضع للضريبة.",
          },
        ],
      },
    },
  },
  {
    slug: "ecommerce",
    lastmod: "2026-12-11",
    status: "published",
    relatedServiceSlugs: ["accounting-bookkeeping", "vat-filing-compliance", "inventory-cost-management"],
    relatedResourceSlugs: ["uae-vat-registration-guide", "uae-vat-calculator"],
    content: {
      en: {
        name: "Ecommerce Businesses",
        shortDesc: "Marketplace settlement reconciliations, COD & gateway fee accounting, and UAE VAT rules for online sellers.",
        metaTitle: "Ecommerce Accounting Services in Dubai | BOKURA",
        metaDescription:
          "Accounting for UAE ecommerce brands and marketplace sellers: payment gateway & COD reconciliations, UAE vs. export VAT tracking, and SKU margin visibility.",
        h1: "Accounting Services for Ecommerce Businesses in Dubai & UAE",
        directAnswerQuestion: "Why do UAE ecommerce sellers need specialized bookkeeping?",
        directAnswer:
          "UAE ecommerce companies sell across websites, marketplaces, payment gateways, and Cash-on-Delivery (COD) couriers, creating complex payout lags, platform commissions, refunds, and domestic vs. zero-rated export VAT rules that require structured settlement reconciliations rather than simple bank-deposit bookkeeping.",
        accountingChallenges: [
          "Recording net gateway/marketplace payouts as revenue instead of gross order values",
          "Reconciling COD courier collections, returns, and shipping fees",
          "Distinguishing 5% UAE domestic online sales from zero-rated direct exports with shipping proof",
        ],
        howBokuraHelps: [
          "Order-to-payout reconciliation across payment gateways, marketplaces, and COD partners",
          "Accurate separation of gross sales, returns, platform commissions, ad spend, and shipping costs",
          "VAT classification and export evidence organization for FTA compliance",
        ],
        complianceFocus: [
          "UAE VAT rules for domestic ecommerce vs. documented GCC/international exports",
          "Marketplace vs. direct-to-consumer gross revenue tracking for VAT & Corporate Tax thresholds",
        ],
        recommendedServices: ["Monthly Bookkeeping", "VAT Filing & Compliance", "Inventory & Cost Management"],
        faqs: [
          {
            q: "Should ecommerce businesses record gross order sales or net bank payouts?",
            a: "Gross order revenue (excluding VAT) must be recorded separately from gateway fees, marketplace commissions, refunds, and COD courier charges—both for accurate margin analysis and correct UAE VAT & Corporate Tax reporting.",
          },
        ],
      },
      ar: {
        name: "شركات التجارة الإلكترونية",
        shortDesc: "مطابقة تسويات المنصات وبوابات الدفع والدفع عند الاستلام، ومعالجة ضريبة القيمة المضافة للمتاجر الإلكترونية.",
        metaTitle: "خدمات المحاسبة للتجارة الإلكترونية في دبي | بوكورا",
        metaDescription:
          "محاسبة المتاجر الإلكترونية والبائعين على المنصات في دبي: مطابقة بوابات الدفع والدفع عند الاستلام، ضريبة القيمة المضافة للتصدير والمبيعات المحلية.",
        h1: "خدمات المحاسبة لشركات التجارة الإلكترونية في دبي والإمارات",
        directAnswerQuestion: "لماذا تحتاج شركات التجارة الإلكترونية في الإمارات إلى مسك دفاتر متخصص؟",
        directAnswer:
          "تبيع شركات التجارة الإلكترونية عبر المواقع والمنصات وبوابات الدفع وشركات التوصيل بنظام الدفع عند الاستلام (COD)، مما يخلق فوارق توقيت في التحصيل وعمولات ومرتجعات واختلافات في ضريبة القيمة المضافة بين المبيعات المحلية (5%) والصادرات (0% بشروط الإثبات).",
        accountingChallenges: [
          "تسجيل صافي التحويل البنكي من المنصة كإيراد بدلاً من إجمالي قيمة الطلبات",
          "مطابقة تحصيلات شركات التوصيل (COD) والمرتجعات ورسوم الشحن",
          "التمييز بين المبيعات المحلية الخاضعة لـ 5% والصادرات الخاضعة لنسبة 0% بمستندات الشحن",
        ],
        howBokuraHelps: [
          "مطابقة الطلبات مع تسويات بوابات الدفع والمنصات وشركات الشحن",
          "فصل إجمالي المبيعات عن المرتجعات وعمولات المنصات ومصاريف الإعلان والشحن",
          "تنظيم تصنيفات ضريبة القيمة المضافة ومستندات التصدير المؤيدة",
        ],
        complianceFocus: [
          "قواعد ضريبة القيمة المضافة للمبيعات الإلكترونية المحلية مقابل الصادرات الموثقة",
          "احتساب الإيرادات الإجمالية بدقة لحدود ضريبة القيمة المضافة وضريبة الشركات",
        ],
        recommendedServices: ["مسك الدفاتر الشهري", "ضريبة القيمة المضافة", "مراقبة المخزون والتكاليف"],
        faqs: [
          {
            q: "هل تسجل شركات التجارة الإلكترونية إجمالي المبيعات أم صافي التحويل من بوابة الدفع؟",
            a: "يجب تسجيل إجمالي المبيعات وإثبات عمولات بوابات الدفع والمنصات والمرتجعات ورسوم الشحن بشكل منفصل لضمان دقة الهوامش والامتثال الضريبي.",
          },
        ],
      },
    },
  },
  {
    slug: "trading-companies",
    lastmod: "2026-12-11",
    status: "published",
    relatedServiceSlugs: ["accounting-bookkeeping", "inventory-cost-management", "vat-filing-compliance", "financial-reporting"],
    relatedResourceSlugs: ["uae-vat-registration-guide", "monthly-bookkeeping-checklist"],
    content: {
      en: {
        name: "Trading & Wholesale Companies",
        shortDesc: "Import/export accounting, customs VAT reverse charge, landed COGS, LC/trade finance reporting, and multi-currency books.",
        metaTitle: "Accounting for Trading Companies in Dubai | BOKURA",
        metaDescription:
          "Accounting and bookkeeping for Dubai general trading, import/export, and wholesale firms: customs VAT reverse charge, multi-currency ledgers, and inventory COGS.",
        h1: "Accounting & Financial Reporting for Trading Companies in Dubai",
        directAnswerQuestion: "What accounting workflows do Dubai trading and import/export companies need?",
        directAnswer:
          "Trading companies in Dubai require multi-currency accounting, landed inventory cost tracking (including freight and customs duties), FTA customs-linked VAT reverse-charge reconciliations, export documentation for zero-rated sales, and reliable Balance Sheet and aging schedules for supplier credit and bank trade finance.",
        accountingChallenges: [
          "Reconciling FTA customs import declarations with VAT 201 Box 6 / Box 7 entries",
          "Tracking multi-currency USD/EUR/AED vendor payments and realized/unrealized FX gains or losses",
          "Managing credit terms across high-value wholesale buyers and overseas suppliers",
        ],
        howBokuraHelps: [
          "Import/export VAT reconciliation tied directly to UAE customs codes and shipping bills",
          "Landed cost and inventory COGS tracking per shipment or batch",
          "Multi-currency receivables/payables aging and bank-ready financial packs",
        ],
        complianceFocus: [
          "Import VAT reverse charge and exit certificates for zero-rated exports",
          "Stock valuation accuracy for Corporate Tax",
          "Clean financial statements for trade credit facilities",
        ],
        recommendedServices: ["Monthly Bookkeeping", "Inventory & Cost Control", "VAT Compliance", "Financial Reporting"],
        faqs: [
          {
            q: "How is import VAT handled for Dubai trading companies?",
            a: "When goods are imported using a UAE TRN linked to customs, import VAT is generally pre-populated in the EmaraTax VAT return under the reverse-charge mechanism—requiring verification against customs declarations and valid recovery eligibility.",
          },
        ],
      },
      ar: {
        name: "شركات التجارة العامة والجملة",
        shortDesc: "محاسبة الاستيراد والتصدير، تسوية ضريبة القيمة المضافة الجمركية، تكلفة البضاعة المحملة، والحسابات متعددة العملات.",
        metaTitle: "خدمات المحاسبة لشركات التجارة في دبي | بوكورا",
        metaDescription:
          "محاسبة شركات التجارة العامة والاستيراد والتصدير في دبي: مطابقة البيانات الجمركية، محاسبة العملات الأجنبية، تكلفة المخزون، وتقارير التسهيلات البنكية.",
        h1: "خدمات المحاسبة والتقارير لشركات التجارة العامة في دبي",
        directAnswerQuestion: "ما متطلبات المحاسبة لشركات التجارة والاستيراد والتصدير في دبي؟",
        directAnswer:
          "تحتاج شركات التجارة في دبي إلى محاسبة متعددة العملات، وتتبع التكلفة المحملة للمخزون (الشحن والجمارك)، ومطابقة البيانات الجمركية مع ضريبة القيمة المضافة بالاحتساب العكسي، وتوثيق شهادات التصدير لنسبة الصفر، وإعداد تقارير ذمم وقوائم مالية واضحة للتسهيلات التجارية البنكية.",
        accountingChallenges: [
          "مطابقة البيانات الجمركية المسجلة في هيئة الضرائب مع بنود إقرار VAT 201",
          "متابعة الدفعات بعملات أجنبية (دولار/يورو) وفروقات أسعار الصرف",
          "إدارة آجال السداد والتحصيل مع الموردين الدوليين وعملاء الجملة",
        ],
        howBokuraHelps: [
          "مطابقة ضريبة الاستيراد وشهادات الخروج للتصدير المعفى بنسبة 0%",
          "احتساب التكلفة المحملة وتكلفة البضاعة المباعة لكل شحنة أو صنف",
          "تقارير تقادم الذمم متعددة العملات وحزم مالية جاهزة للبنوك",
        ],
        complianceFocus: [
          "ضريبة الاستيراد بالاحتساب العكسي ومستندات التصدير",
          "دقة تقييم المخزون لضريبة الشركات",
          "قوائم مالية منظمة لتسهيلات التمويل التجاري",
        ],
        recommendedServices: ["مسك الدفاتر", "مراقبة المخزون", "ضريبة القيمة المضافة", "التقارير المالية"],
        faqs: [
          {
            q: "كيف تُعالج ضريبة القيمة المضافة على الواردات لشركات التجارة في دبي؟",
            a: "عند استيراد البضائع باستخدام الرقم الضريبي للشركة المرتبط بالجمارك، تظهر بيانات ضريبة الاستيراد تلقائياً في إقرار إمارات تاكس وفق آلية الاحتساب العكسي، ويتعين مطابقتها مع البيانات الجمركية والتحقق من قابلية استردادها.",
          },
        ],
      },
    },
  },
];

export const PUBLISHED_INDUSTRIES: IndustryDefinition[] = ALL_INDUSTRIES.filter(
  (i) => i.status === "published",
);

export function getIndustryBySlug(slug: string): IndustryDefinition | undefined {
  return PUBLISHED_INDUSTRIES.find((i) => i.slug === slug);
}
