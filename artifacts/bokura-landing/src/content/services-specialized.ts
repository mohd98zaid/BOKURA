import type { ServiceDefinition } from "./types";

export const specializedServices: ServiceDefinition[] = [
  {
    slug: "financial-reporting",
    lastmod: "2026-12-11",
    status: "published",
    iconKey: "reporting",
    relatedServices: ["accounting-bookkeeping", "business-consultation", "corporate-tax-filing"],
    relatedResources: ["monthly-bookkeeping-checklist"],
    relatedIndustries: ["small-businesses", "startups", "trading-companies"],
    content: {
      en: {
        name: "Financial Reporting & Statements",
        shortDesc:
          "Profit & Loss, Balance Sheet, Cash Flow, and management reporting packages formatted for owners, banks, and investors.",
        metaTitle: "Financial Reporting Services in Dubai | BOKURA",
        metaDescription:
          "Structured Profit & Loss, Balance Sheet, Cash Flow, and management reporting services in Dubai for SMEs, mainland LLCs, and free zone companies.",
        h1: "Financial Reporting Services in Dubai, UAE",
        directAnswerQuestion: "What financial statements do UAE businesses need regularly?",
        directAnswer:
          "UAE businesses rely on three core financial statements—the Income Statement (Profit & Loss), Balance Sheet (Statement of Financial Position), and Cash Flow Statement—alongside aged receivables/payables schedules to monitor profitability, manage liquidity, support bank financing, and meet Corporate Tax reporting needs.",
        overview:
          "Raw transaction logs rarely tell business owners whether margins are holding up or why cash feels tight. BOKURA compiles accurate, IFRS-aligned management accounts and structured financial packages from our Deira, Dubai office and remotely across the UAE.",
        whoItIsFor: [
          "Business owners needing monthly visibility into margins, overheads, and net cash flow",
          "Companies preparing management financial packs for UAE bank credit facilities or trade finance",
          "Startups and growing SMEs presenting historical performance and budgets to partners or investors",
          "Entities preparing organized trial balances and schedules ahead of independent statutory audits",
        ],
        problemsAddressed: [
          "Making pricing or hiring decisions from bank balance alone without accrual accounting",
          "Discovering profit-vs-cash gaps too late in the quarter",
          "Lack of structured statements when banks, free zone authorities, or investors request financials",
        ],
        included: [
          "Monthly or quarterly Income Statement (Profit & Loss) with departmental/product breakdown",
          "Balance Sheet with reconciled cash, receivables, inventory, payables, and equity",
          "Cash Flow Statement highlighting operating, investing, and financing cash movements",
          "Aged accounts receivable and accounts payable summaries",
          "Variance commentary comparing actuals against prior periods or budgets",
          "Organized closing binder preparation for independent external auditors (note: BOKURA provides bookkeeping and audit preparation support, not licensed statutory audit sign-off)",
        ],
        documentsRequired: [
          "Monthly reconciled trial balance and general ledger (or source bank/invoice records if BOKURA handles bookkeeping)",
          "Inventory valuation schedules and payroll summaries",
          "Debt facility schedules, lease agreements, and capital expenditure invoices",
        ],
        processSteps: [
          { title: "1. Close Checklist & Cutoffs", detail: "We confirm bank, invoice, payroll, and inventory cutoffs at period end." },
          { title: "2. Accruals & Reconciliations", detail: "We record prepayments, accruals, depreciation, and balance sheet tie-outs." },
          { title: "3. Statement Compilation", detail: "We generate P&L, Balance Sheet, Cash Flow, and KPI schedules." },
          { title: "4. Management Walkthrough", detail: "We review key variances, cash drivers, and working capital trends with your team." },
        ],
        deliverables: [
          "Profit & Loss Statement (monthly / YTD)",
          "Balance Sheet & Trial Balance",
          "Cash Flow Statement & Working Capital Summary",
          "Management variance notes and audit-readiness index",
        ],
        complianceConsiderations:
          "UAE Corporate Tax rules generally expect financial statements to follow accepted accounting standards (IFRS or IFRS for SMEs where eligible). Where statutory audited financial statements are required by a free zone authority, bank, or tax threshold, an independent licensed auditor must perform the statutory audit.",
        pricingFactors: [
          "Monthly vs. quarterly reporting cadence",
          "Number of entities, cost centers, or currencies requiring consolidation",
          "Whether BOKURA also handles underlying monthly bookkeeping",
        ],
        faqs: [
          {
            q: "Does BOKURA sign off statutory audit reports?",
            a: "No. BOKURA Accounting and Bookkeeping L.L.C provides bookkeeping, financial statement compilation, and audit-readiness preparation. When a statutory audit sign-off is required by a free zone, bank, or threshold, we prepare your books cleanly to work alongside an independent licensed audit firm.",
          },
          {
            q: "How often should a growing UAE business review its financial statements?",
            a: "Monthly reporting is strongly recommended so cash flow gaps, overdue customer invoices, and margin shifts are addressed promptly rather than months later.",
          },
        ],
        regulatoryRefs: [
          { label: "UAE Ministry of Finance — Accounting Standards Context", url: "https://mof.gov.ae/" },
          { label: "UAE Federal Tax Authority", url: "https://tax.gov.ae/" },
        ],
      },
      ar: {
        name: "التقارير والقوائم المالية",
        shortDesc:
          "إعداد قوائم الأرباح والخسائر والميزانية العمومية والتدفقات النقدية وتقارير الإدارة والبنوك.",
        metaTitle: "خدمات التقارير والقوائم المالية في دبي | بوكورا",
        metaDescription:
          "إعداد قوائم الأرباح والخسائر والميزانية العمومية وتقارير التدفق النقدي والإدارة في دبي للشركات الصغيرة والمتوسطة وشركات المناطق الحرة.",
        h1: "خدمات التقارير والقوائم المالية في دبي والإمارات",
        directAnswerQuestion: "ما القوائم المالية الأساسية التي تحتاجها الشركات في الإمارات؟",
        directAnswer:
          "تحتاج الشركات في الإمارات إلى ثلاث قوائم مالية رئيسية — قائمة الدخل (الأرباح والخسائر)، والميزانية العمومية، وقائمة التدفقات النقدية — إلى جانب تقارير أعمار الذمم لمتابعة الربحية والسيولة ودعم التسهيلات البنكية وتلبية متطلبات ضريبة الشركات.",
        overview:
          "لا تكفي حركة البنك وحدها لقياس الربحية الحقيقية أو معرفة أسباب ضغط السيولة. تُعد بوكورا تقارير إدارية وقوائم مالية منظمة من مكتبها في ديرة، دبي وعن بُعد للشركات في أنحاء الإمارات.",
        whoItIsFor: [
          "أصحاب الأعمال الراغبين في متابعة شهرية لهوامش الربح والمصاريف والتدفق النقدي",
          "الشركات التي تجهز تقارير مالية لتقديمها للبنوك أو الشركاء",
          "الشركات الناشئة التي تعرض أداءها المالي وتوقعاتها أمام المستثمرين",
          "الشركات التي تجهز دفاترها ومستنداتها قبل المراجعة من مدقق حسابات خارجي مستقل",
        ],
        problemsAddressed: [
          "اتخاذ قرارات التسعير أو التوظيف بناءً على رصيد البنك فقط دون محاسبة استحقاق",
          "اكتشاف الفجوة بين الربح الدفتري والسيولة النقدية في وقت متأخر",
          "عدم جاهزية القوائم المالية عند طلبها من البنوك أو سلطات المناطق الحرة",
        ],
        included: [
          "قائمة الأرباح والخسائر الشهرية أو ربع السنوية حسب الأقسام أو المنتجات",
          "الميزانية العمومية مع مطابقة النقد والذمم والمخزون والالتزامات",
          "قائمة التدفقات النقدية التشغيلية والاستثمارية والتمويلية",
          "ملخصات أعمار الذمم المدينة والدائنة",
          "ملاحظات مقارنة الأداء الفعلي مع الفترات السابقة أو الموازنات",
          "تنظيم ملفات الإغلاق للجاهزية أمام المدقق الخارجي المستقل (ملاحظة: تقدم بوكورا خدمات مسك الدفاتر وتجهيز الحسابات للتدقيق ولا تصدر تقارير تدقيق قانوني)",
        ],
        documentsRequired: [
          "ميزان المراجعة والأستاذ العام المطابق (أو الكشوف والفواتير إذا تولت بوكورا مسك الدفاتر)",
          "جداول تقييم المخزون وملخصات الرواتب",
          "جداول القروض وعقود الإيجار وفواتير الأصول الثابتة",
        ],
        processSteps: [
          { title: "1. قائمة إغلاق الفترة", detail: "نراجع مواعيد القطع للحسابات البنكية والفواتير والرواتب والمخزون." },
          { title: "2. قيود الاستحقاق والمطابقات", detail: "نسجل المقدمات والمستحقات والإهلاك ومطابقة بنود الميزانية." },
          { title: "3. إعداد القوائم", detail: "نستخرج قوائم الدخل والميزانية والتدفق النقدي ومؤشرات الأداء." },
          { title: "4. مراجعة النتائج مع الإدارة", detail: "نستعرض الفروقات الرئيسية ومحركات السيولة ورأس المال العامل." },
        ],
        deliverables: [
          "قائمة الأرباح والخسائر الشهرية والتراكمية",
          "الميزانية العمومية وميزان المراجعة",
          "قائمة التدفقات النقدية وملخص رأس المال العامل",
          "ملاحظات إدارية وفهرس جاهزية ملفات المراجعة",
        ],
        complianceConsiderations:
          "تعتمد لوائح ضريبة الشركات الإماراتية عموماً على القوائم المعدة وفق معايير المحاسبة المعتمدة (IFRS أو IFRS للمنشآت الصغيرة عند التأهل)، وعند طلب قوائم مدققة قانونياً يجب اعتمادها من مدقق حسابات خارجي مرخص ومستقل.",
        pricingFactors: [
          "دورية التقارير (شهرية أم ربع سنوية)",
          "عدد الكيانات أو مراكز التكلفة أو العملات",
          "تولي بوكورا لمسك الدفاتر الشهري إلى جانب إعداد التقارير",
        ],
        faqs: [
          {
            q: "هل تصدر بوكورا تقارير تدقيق قانوني معتمدة؟",
            a: "لا. تقدم بوكورا للمحاسبة ومسك الدفاتر ذ.م.م خدمات مسك الدفاتر وإعداد القوائم المالية وتجهيز الملفات للمراجعة، وعند الحاجة لتقرير تدقيق قانوني نُجهّز دفاترك لتسليمها بسلاسة لمدقق خارجي مرخص ومستقل.",
          },
          {
            q: "ما وتيرة إعداد التقارير المالية الموصى بها؟",
            a: "نوصي بالمراجعة الشهرية لمتابعة السيولة والذمم المتأخرة وهوامش الربح أولاً بأول.",
          },
        ],
        regulatoryRefs: [
          { label: "وزارة المالية الإماراتية", url: "https://mof.gov.ae/" },
          { label: "الهيئة الاتحادية للضرائب", url: "https://tax.gov.ae/" },
        ],
      },
    },
  },
  {
    slug: "payroll-wps",
    lastmod: "2026-12-11",
    status: "published",
    iconKey: "payroll",
    relatedServices: ["accounting-bookkeeping", "financial-reporting", "business-consultation"],
    relatedResources: ["uae-wps-payroll-guide"],
    relatedIndustries: ["small-businesses", "retail", "mainland-companies"],
    content: {
      en: {
        name: "Payroll Management & WPS Support",
        shortDesc:
          "Monthly salary calculation, WPS SIF file preparation, payslips, leave accruals, and end-of-service gratuity tracking.",
        metaTitle: "WPS Payroll Services in Dubai & UAE | BOKURA",
        metaDescription:
          "Outsourced payroll processing and WPS SIF preparation in Dubai. Accurate monthly salary schedules, payslips, leave tracking, and gratuity calculations.",
        h1: "Payroll Management & UAE WPS Support in Dubai",
        directAnswerQuestion: "What is WPS payroll support in the UAE?",
        directAnswer:
          "UAE Wages Protection System (WPS) payroll support involves calculating monthly employee salaries, allowances, deductions, and overtime, generating compliant Salary Information Files (SIF) for CBUAE-authorized banks or exchange houses, issuing payslips, and maintaining accurate leave and end-of-service gratuity accruals.",
        overview:
          "Timely, accurate payroll under the Ministry of Human Resources & Emiratisation (MoHRE) Wages Protection System helps mainland employers avoid salary delays and administrative restrictions while keeping payroll expenses properly posted in the accounting ledger.",
        whoItIsFor: [
          "Mainland LLCs required to pay staff salaries through the MoHRE Wages Protection System",
          "Free zone companies needing structured monthly payroll sheets, payslips, and gratuity tracking",
          "SMEs seeking confidential, accurate payroll administration without dedicated HR-payroll staff",
        ],
        problemsAddressed: [
          "SIF file formatting errors or mismatched Labour Card / MOL IDs causing bank rejections",
          "Inconsistent tracking of unpaid leave, commissions, and deductions",
          "Unrecorded end-of-service gratuity liabilities distorting the Balance Sheet",
        ],
        included: [
          "Monthly gross-to-net salary, allowance, overtime, and deduction calculations",
          "Preparation of WPS Salary Information File (SIF) schedules for bank/exchange upload",
          "Employee payslip generation and monthly payroll register summary",
          "Annual leave balance and UAE Labour Law end-of-service gratuity accrual schedules",
          "Accounting journal entries booking payroll and gratuity provisions into your ledger",
        ],
        documentsRequired: [
          "Employee master list (MOL/MoHRE IDs, IBANs, employment contracts, salary breakdowns)",
          "Monthly attendance, overtime, leave, commission, and deduction inputs",
          "Employer Establishment ID and bank/exchange WPS format template",
        ],
        processSteps: [
          { title: "1. Employee Master Setup", detail: "We verify employee contracts, IBANs, MOL IDs, and salary components." },
          { title: "2. Monthly Variable Cutoff", detail: "You share monthly attendance, leave, overtime, or bonus adjustments." },
          { title: "3. Payroll & SIF Preparation", detail: "We calculate salaries, generate the SIF upload file, and share the payroll summary for approval." },
          { title: "4. Payslips & Ledger Posting", detail: "Payslips are prepared and payroll journal entries are recorded in your accounts." },
        ],
        deliverables: [
          "Monthly payroll register and department cost breakdown",
          "WPS-ready SIF file for employer upload to bank/exchange",
          "Individual employee payslips",
          "Monthly leave and end-of-service gratuity accrual schedule",
        ],
        complianceConsiderations:
          "Under MoHRE WPS regulations, registered employers must transfer employee wages electronically through approved banks or exchange houses on schedule. Employers should confirm exact MoHRE / free-zone authority rules applicable to their license jurisdiction.",
        pricingFactors: [
          "Active employee headcount per month",
          "Complexity of commissions, shifts, or multi-branch allocations",
          "Bundling with monthly bookkeeping services",
        ],
        faqs: [
          {
            q: "Does BOKURA transfer the salary funds directly from our bank?",
            a: "No—for security and authorization control, your company executes the actual bank transfer or exchange payment. BOKURA prepares the verified payroll register and WPS SIF schedule for your authorized upload.",
          },
          {
            q: "Do you calculate UAE end-of-service gratuity accruals?",
            a: "Yes. We maintain monthly end-of-service benefit accrual schedules based on UAE Labour Law basic-salary rules so your financial statements reflect true liabilities.",
          },
        ],
        regulatoryRefs: [
          { label: "MoHRE — Wages Protection System (WPS)", url: "https://www.mohre.gov.ae/" },
          { label: "Official UAE Portal — Wages Protection System", url: "https://u.ae/en/information-and-services/jobs/employment-in-the-private-sector/wages-protection-system-wps" },
        ],
      },
      ar: {
        name: "إدارة الرواتب ونظام حماية الأجور",
        shortDesc:
          "احتساب الرواتب الشهرية، وتجهيز ملفات نظام حماية الأجور (SIF)، وقسائم الرواتب، ومخصصات نهاية الخدمة.",
        metaTitle: "خدمات إدارة الرواتب ونظام حماية الأجور في دبي | بوكورا",
        metaDescription:
          "خدمات إعداد الرواتب الشهرية وملفات نظام حماية الأجور (WPS) في دبي والإمارات مع حساب الإجازات ومخصصات نهاية الخدمة بدقة.",
        h1: "خدمات إدارة الرواتب ونظام حماية الأجور (WPS) في دبي",
        directAnswerQuestion: "ما الذي يشمله دعم رواتب نظام حماية الأجور في الإمارات؟",
        directAnswer:
          "يشمل دعم رواتب نظام حماية الأجور (WPS) احتساب الرواتب الشهرية والبدلات والعمل الإضافي والاستقطاعات، وإعداد ملف معلومات الأجور (SIF) لرفعه عبر البنوك أو شركات الصرافة المعتمدة من المصرف المركزي، وإصدار قسائم الرواتب، ومتابعة مخصصات الإجازات ومكافأة نهاية الخدمة.",
        overview:
          "يساعد الالتزام بسداد الرواتب عبر نظام حماية الأجور التابع لوزارة الموارد البشرية والتوطين شركات البر الرئيسي على تفادي تأخر الرواتب والقيود الإدارية، مع ترحيل قيود الرواتب والمخصصات بدقة في الدفاتر المحاسبية.",
        whoItIsFor: [
          "شركات البر الرئيسي ذات المسؤولية المحدودة الملزمة بسداد الأجور عبر نظام حماية الأجور",
          "شركات المناطق الحرة التي تحتاج لكشوف رواتب شهرية منظمة وحساب مخصصات نهاية الخدمة",
          "الشركات الصغيرة والمتوسطة الباحثة عن إدارة سرية ودقيقة للرواتب دون فريق موارد بشرية متفرغ",
        ],
        problemsAddressed: [
          "أخطاء تنسيق ملف SIF أو عدم تطابق أرقام بطاقات العمل مع سجلات البنك",
          "تراكم الأخطاء في حساب الإجازات غير المدفوعة أو العمولات أو السلف",
          "إغفال تسجيل مخصصات مكافأة نهاية الخدمة في الميزانية العمومية",
        ],
        included: [
          "احتساب الرواتب الإجمالية والصافية والبدلات والإضافي والاستقطاعات شهرياً",
          "إعداد جدول وملف SIF المتوافق مع متطلبات البنوك وشركات الصرافة",
          "إعداد قسائم الرواتب الفردية للموظفين وكشف الرواتب الشهري",
          "حساب أرصدة الإجازات السنوية ومخصصات مكافأة نهاية الخدمة وفق قانون العمل الإماراتي",
          "ترحيل قيود الرواتب والمخصصات في النظام المحاسبي",
        ],
        documentsRequired: [
          "قاعدة بيانات الموظفين (أرقام بطاقات العمل، أرقام الآيبان، عقود العمل، هيكل الراتب)",
          "بيانات الحضور والغياب والإضافي والعمولات والاستقطاعات الشهرية",
          "رقم المنشأة وقالب نظام حماية الأجور الخاص بالبنك أو الصرافة",
        ],
        processSteps: [
          { title: "1. تأسيس بيانات الموظفين", detail: "نراجع عقود العمل وأرقام الآيبان وبيانات بطاقات العمل ومكونات الراتب." },
          { title: "2. استلام المتغيرات الشهرية", detail: "ترسل لنا متغيرات الشهر من إجازات وإضافي وعمولات وخصومات." },
          { title: "3. إعداد الكشف وملف SIF", detail: "نحتسب الرواتب ونجهز ملف SIF وكشف الاعتماد الشهري." },
          { title: "4. القسائم والقيود المحاسبية", detail: "تُصدر قسائم الرواتب وتُسجَّل القيود والمخصصات في دفاتر الشركة." },
        ],
        deliverables: [
          "كشف الرواتب الشهري وتوزيع التكلفة",
          "ملف SIF جاهز للرفع عبر البنك أو شركة الصرافة",
          "قسائم رواتب الموظفين",
          "جدول مخصصات الإجازات ومكافأة نهاية الخدمة",
        ],
        complianceConsiderations:
          "بموجب لوائح نظام حماية الأجور في وزارة الموارد البشرية والتوطين، تلتزم المنشآت المسجلة بتحويل الأجور إلكترونياً في مواعيدها عبر الجهات المعتمدة.",
        pricingFactors: [
          "عدد الموظفين المشمولين شهرياً",
          "تعقيد العمولات أو الورديات أو تعدد الفروع",
          "تضمين الخدمة ضمن باقة مسك الدفاتر الشهرية",
        ],
        faqs: [
          {
            q: "هل تقوم بوكورا بتحويل الأموال مباشرة من حسابنا البنكي؟",
            a: "لا، لضمان أمان الصلاحيات المالية تقوم شركتك بتنفيذ التحويل البنكي الفعلي، بينما تجهز بوكورا كشف الرواتب المدقق وملف SIF الجاهز للرفع.",
          },
          {
            q: "هل تحسبون مخصصات مكافأة نهاية الخدمة شهرياً؟",
            a: "نعم، نُحدِّث جدول مخصصات نهاية الخدمة شهرياً وفق قواعد الراتب الأساسي في قانون العمل الإماراتي لتعكس قوائمك المالية الالتزامات الفعلية.",
          },
        ],
        regulatoryRefs: [
          { label: "وزارة الموارد البشرية والتوطين", url: "https://www.mohre.gov.ae/" },
          { label: "البوابة الرسمية — نظام حماية الأجور", url: "https://u.ae/ar-ae/information-and-services/jobs/employment-in-the-private-sector/wages-protection-system-wps" },
        ],
      },
    },
  },
  {
    slug: "inventory-cost-management",
    lastmod: "2026-12-11",
    status: "published",
    iconKey: "inventory",
    relatedServices: ["accounting-bookkeeping", "financial-reporting", "business-consultation"],
    relatedResources: ["monthly-bookkeeping-checklist"],
    relatedIndustries: ["trading-companies", "retail", "ecommerce"],
    content: {
      en: {
        name: "Inventory Control & Cost Management",
        shortDesc:
          "Stock movement reconciliation, COGS tracking, valuation accuracy, and margin controls for Dubai trading and retail companies.",
        metaTitle: "Inventory Accounting & Cost Management Dubai | BOKURA",
        metaDescription:
          "Inventory control, COGS accounting, and stock reconciliation services in Dubai for trading, wholesale, retail, and ecommerce businesses.",
        h1: "Inventory Control & Cost Management Services in Dubai",
        directAnswerQuestion: "Why is inventory accounting critical for UAE trading and retail businesses?",
        directAnswer:
          "Accurate inventory accounting tracks landed costs (purchase price, freight, customs duties), matches Cost of Goods Sold (COGS) to actual sales, reconciles physical counts against system stock, and establishes reliable closing inventory values—directly impacting gross margins, cash flow, and UAE Corporate Tax accuracy.",
        overview:
          "In trading, wholesale, and retail hubs like Deira and across Dubai, unmonitored inventory ties up working capital and distorts profit margins. BOKURA helps companies align stock movements with their general ledger.",
        whoItIsFor: [
          "Import/export and wholesale trading companies in Deira, Dubai, and JAFZA",
          "Retail stores and multi-SKU ecommerce sellers tracking landed unit costs",
          "Light assembly or distribution businesses managing shrinkage and slow-moving stock",
        ],
        problemsAddressed: [
          "Gross profit margins fluctuating wildly because purchases are expensed immediately instead of tracked via COGS",
          "Customs duties, freight, and clearing charges omitted from landed unit costs",
          "Discrepancies between warehouse stock counts and accounting system balances",
        ],
        included: [
          "Inventory valuation method alignment (Weighted Average or FIFO where applicable)",
          "Landed cost allocation (purchase cost, freight, insurance, customs duty)",
          "Monthly COGS reconciliation and SKU margin review",
          "Stock count variance analysis and slow-moving / obsolete stock reporting",
          "Internal control workflows for purchase orders, goods receipt notes, and stock adjustments",
        ],
        documentsRequired: [
          "SKU / item master list and warehouse stock movement reports",
          "Supplier purchase invoices, shipping bills, and customs declarations",
          "Periodic physical stock count sheets and POS / ecommerce sales summaries",
        ],
        processSteps: [
          { title: "1. Stock & System Review", detail: "We audit how purchases, sales, and stock movements are currently captured." },
          { title: "2. Landed Cost & Valuation Setup", detail: "We configure consistent cost allocation and inventory valuation rules." },
          { title: "3. Monthly COGS & Variance Tie-Out", detail: "We reconcile POS/sales outflows with inventory ledgers and count variances." },
          { title: "4. Margin & Turnover Reporting", detail: "You receive SKU/category margin insights and slow-stock alerts." },
        ],
        deliverables: [
          "Monthly inventory valuation and COGS reconciliation schedule",
          "Gross margin analysis by product line or category",
          "Physical-to-book variance summary",
        ],
        complianceConsiderations:
          "Accurate closing inventory valuation directly determines Cost of Goods Sold and taxable profit for UAE Corporate Tax and ensures proper VAT treatment on stock write-offs or deemed supplies where applicable.",
        pricingFactors: [
          "Number of active SKUs, warehouses, and sales channels",
          "Frequency of stock counts and import shipments",
        ],
        faqs: [
          {
            q: "Should freight and customs duties be included in inventory cost?",
            a: "Yes. Under IFRS inventory standards (IAS 2), costs directly attributable to bringing inventory to its present location and condition—such as freight and non-recoverable import duties—are included in inventory cost.",
          },
          {
            q: "How does inventory tracking affect Corporate Tax?",
            a: "Overstating or understating closing inventory directly changes Cost of Goods Sold and net accounting profit, which forms the starting point for UAE Corporate Tax computations.",
          },
        ],
        regulatoryRefs: [
          { label: "UAE Federal Tax Authority", url: "https://tax.gov.ae/" },
          { label: "UAE Ministry of Finance", url: "https://mof.gov.ae/" },
        ],
      },
      ar: {
        name: "مراقبة المخزون وإدارة التكاليف",
        shortDesc:
          "مطابقة حركة المخزون، وتتبع تكلفة البضاعة المباعة، وضبط التكاليف المحملة وهوامش الربح لشركات التجارة والتجزئة.",
        metaTitle: "خدمات محاسبة المخزون وإدارة التكاليف في دبي | بوكورا",
        metaDescription:
          "تتبع حركة المخزون وتكلفة البضاعة المباعة ومطابقة الجرد في دبي لشركات التجارة والجملة والتجزئة والتجارة الإلكترونية.",
        h1: "خدمات مراقبة المخزون وإدارة التكاليف في دبي",
        directAnswerQuestion: "لماذا تعد محاسبة المخزون ضرورية لشركات التجارة والتجزئة في الإمارات؟",
        directAnswer:
          "تضمن محاسبة المخزون الدقيقة احتساب التكلفة الفعلية للوحدة (سعر الشراء والشحن والجمارك)، ومطابقة تكلفة البضاعة المباعة مع المبيعات، وتسوية فروقات الجرد الفعلي مع الدفاتر، مما ينعكس مباشرةً على دقة هوامش الربح والتدفق النقدي وضريبة الشركات.",
        overview:
          "في القطاعات التجارية والتجزئة بديرة ودبي، يؤدي غياب الرقابة على المخزون إلى تجميد رأس المال وتشويه أرقام الأرباح. تساعد بوكورا الشركات على ربط حركة المخزون بدفتر الأستاذ بدقة.",
        whoItIsFor: [
          "شركات التجارة العامة والاستيراد والتصدير والجملة في ديرة ودبي والمناطق الحرة",
          "متاجر التجزئة والتجارة الإلكترونية التي تدير عدداً كبيراً من الأصناف",
          "شركات التوزيع التي تراقب الفاقد والمخزون بطيء الحركة",
        ],
        problemsAddressed: [
          "تذبذب هوامش الربح بسبب تسجيل المشتريات كمصروف فوري دون تتبع تكلفة البضاعة المباعة",
          "إغفال رسوم الشحن والجمارك والتخليص من تكلفة المخزون",
          "فروقات بين الجرد الفعلي في المستودع وأرصدة النظام المحاسبي",
        ],
        included: [
          "توحيد سياسة تقييم المخزون (المتوسط المرجح أو الوارد أولاً صادر أولاً حسب طبيعة النشاط)",
          "توزيع تكاليف الشحن والجمارك والتأمين على تكلفة البضاعة",
          "مطابقة شهرية لتكلفة البضاعة المباعة ومراجعة هوامش الربح",
          "تحليل فروقات الجرد وتقارير الأصناف بطيئة الحركة",
          "ضوابط رقابية لأوامر الشراء وإذون الاستلام وتسويات المخزون",
        ],
        documentsRequired: [
          "قائمة الأصناف وتقارير حركة المستودعات",
          "فواتير المشتريات وبوالص الشحن والبيانات الجمركية",
          "محاضر الجرد الفعلي وتقارير المبيعات من نقاط البيع أو المتاجر الإلكترونية",
        ],
        processSteps: [
          { title: "1. مراجعة النظام والمستودعات", detail: "نفحص طريقة تسجيل المشتريات والمبيعات وحركة المخزون الحالية." },
          { title: "2. ضبط سياسة التكلفة والتقييم", detail: "نحدد آلية تحميل تكاليف الشحن والجمارك وطريقة التقييم." },
          { title: "3. المطابقة الشهرية", detail: "نطابق تكلفة المبيعات مع قيود المخزون وفروقات الجرد." },
          { title: "4. تقارير الهوامش والدوران", detail: "تستلم تحليلاً لهوامش الربح حسب الفئات وتنبيهات المخزون الراكد." },
        ],
        deliverables: [
          "جدول تقييم المخزون ومطابقة تكلفة البضاعة المباعة شهرياً",
          "تحليل هامش الربح الإجمالي حسب خط المنتجات",
          "تقرير فروقات الجرد الفعلي مقابل الدفتري",
        ],
        complianceConsiderations:
          "يؤثر تقييم مخزون آخر المدة مباشرةً على تكلفة البضاعة المباعة وصافي الربح الخاضع لضريبة الشركات، كما يتطلب معالجة دقيقة عند شطب المخزون التالف لأغراض ضريبة القيمة المضافة.",
        pricingFactors: [
          "عدد الأصناف والمستودعات وقنوات البيع",
          "تكرار الجرد وعدد شحنات الاستيراد",
        ],
        faqs: [
          {
            q: "هل تدخل تكاليف الشحن والجمارك ضمن تكلفة المخزون؟",
            a: "نعم، وفق معيار المحاسبة الدولي للمخزون (IAS 2)، تُضمَّن التكاليف المباشرة اللازمة لإيصال المخزون إلى موقعه وحالته الحالية مثل الشحن والرسوم الجمركية غير المستردة في تكلفته.",
          },
          {
            q: "كيف يؤثر المخزون على ضريبة الشركات؟",
            a: "أي خطأ في تقييم مخزون نهاية المدة يغير تكلفة البضاعة المباعة وصافي الربح المحاسبي الذي يبدأ منه احتساب ضريبة الشركات.",
          },
        ],
        regulatoryRefs: [
          { label: "الهيئة الاتحادية للضرائب", url: "https://tax.gov.ae/" },
          { label: "وزارة المالية الإماراتية", url: "https://mof.gov.ae/" },
        ],
      },
    },
  },
  {
    slug: "business-consultation",
    lastmod: "2026-12-11",
    status: "published",
    iconKey: "consultation",
    relatedServices: ["accounting-bookkeeping", "financial-reporting", "corporate-tax"],
    relatedResources: ["monthly-bookkeeping-checklist", "uae-corporate-tax-overview"],
    relatedIndustries: ["startups", "small-businesses", "ecommerce"],
    content: {
      en: {
        name: "Business & Financial Consultation",
        shortDesc:
          "Practical budgeting, cash flow forecasting, accounting workflow setup, and financial advisory for UAE startups and SMEs.",
        metaTitle: "Business & Financial Consultation Dubai | BOKURA",
        metaDescription:
          "Financial planning, budgeting, cash flow forecasting, and accounting system setup consultations in Deira, Dubai for startups and SMEs.",
        h1: "Business & Financial Consultation Services in Dubai",
        directAnswerQuestion: "What does a financial business consultation with BOKURA cover?",
        directAnswer:
          "A financial consultation with BOKURA covers designing your accounting workflow, building 12-month operating budgets and cash flow forecasts, reviewing pricing and break-even metrics, and mapping out UAE VAT, Corporate Tax, and payroll compliance milestones for new or expanding companies.",
        overview:
          "Whether launching a new mainland or free zone venture or restructuring an established SME, early financial structure prevents costly missteps. Our Deira, Dubai team offers structured in-person and remote advisory sessions.",
        whoItIsFor: [
          "Founders setting up accounting workflows for a new Dubai mainland or free zone business",
          "SMEs seeking better cash flow forecasting, working capital management, and break-even clarity",
          "Companies transitioning from spreadsheets to cloud accounting software",
        ],
        problemsAddressed: [
          "Profitable sales paired with recurring cash shortfalls",
          "Unclear break-even point or unit economics across product/service lines",
          "No structured timeline for VAT, Corporate Tax, and payroll registrations after incorporation",
        ],
        included: [
          "Accounting workflow and chart of accounts architecture",
          "12-month cash flow forecasting and operating budget templates",
          "Break-even, pricing, and working capital review",
          "UAE financial compliance calendar setup (VAT, Corporate Tax, WPS milestones)",
          "Accounting software onboarding guidance and internal control recommendations",
        ],
        documentsRequired: [
          "Business plan or current activity description and trade license details",
          "Recent bank statements or financial summaries (for existing businesses)",
          "Key cost structure assumptions (rent, payroll, supplier terms)",
        ],
        processSteps: [
          { title: "1. Discovery Consultation", detail: "We review your business model, jurisdiction, and immediate financial goals." },
          { title: "2. Diagnostic Review", detail: "We analyze existing numbers, cost drivers, and compliance timelines." },
          { title: "3. Budget & Workflow Blueprint", detail: "We deliver a practical budget, cash flow model, and accounting roadmap." },
          { title: "4. Implementation Support", detail: "Optional ongoing monthly bookkeeping and tax execution." },
        ],
        deliverables: [
          "Tailored 12-month budget and cash flow projection model",
          "Recommended accounting workflow and internal controls checklist",
          "UAE tax & compliance milestone calendar",
        ],
        complianceConsiderations:
          "Financial consultations focus on accounting workflow design, budgeting, and business financial operations. Where formal legal drafting or regulatory licensing decisions are required, we coordinate alongside your legal or corporate services advisor.",
        pricingFactors: [
          "Single advisory session vs. multi-week financial model and workflow implementation",
          "Size and complexity of business operations",
        ],
        faqs: [
          {
            q: "Can we meet in person in Deira or online?",
            a: "Yes. Consultations can be scheduled in person at our Deira, Dubai location or remotely via video call.",
          },
          {
            q: "When should a new UAE startup set up its accounting workflow?",
            a: "From day one of licensing—capturing share capital deposits, pre-incorporation expenses, contracts, and invoices early prevents backlog before VAT or Corporate Tax thresholds and deadlines arrive.",
          },
        ],
        regulatoryRefs: [
          { label: "Official Portal of the UAE Government — Business", url: "https://u.ae/en/information-and-services/business" },
          { label: "UAE Federal Tax Authority", url: "https://tax.gov.ae/" },
        ],
      },
      ar: {
        name: "الاستشارات المالية للأعمال",
        shortDesc:
          "إعداد الموازنات التقديرية، وتوقعات التدفق النقدي، وتأسيس الدورة المحاسبية، والتخطيط المالي للشركات في دبي.",
        metaTitle: "استشارات مالية للأعمال في دبي | بوكورا",
        metaDescription:
          "استشارات التخطيط المالي والموازنات وتوقعات السيولة وتأسيس الأنظمة المحاسبية في ديرة، دبي للشركات الناشئة والصغيرة.",
        h1: "خدمات الاستشارات المالية للأعمال في دبي والإمارات",
        directAnswerQuestion: "ماذا تغطي الاستشارة المالية للأعمال مع بوكورا؟",
        directAnswer:
          "تغطي الاستشارة المالية مع بوكورا تصميم الدورة المحاسبية، وبناء موازنة تشغيلية وتوقعات تدفق نقدي لـ 12 شهراً، ومراجعة التسعير ونقطة التعادل، ووضع جدول زمني واضح لمتطلبات ضريبة القيمة المضافة وضريبة الشركات والرواتب للشركات الجديدة أو النامية.",
        overview:
          "سواء كنت تؤسس شركة جديدة في البر الرئيسي أو منطقة حرة أو تعيد هيكلة أعمال قائمة، يساعدك التخطيط المالي المبكر على تجنب أخطاء مكلفة. نقدم جلسات استشارية حضورية في ديرة، دبي وعن بُعد.",
        whoItIsFor: [
          "المؤسسون الراغبون في تأسيس نظام محاسبي سليم منذ تأسيس الشركة في دبي",
          "الشركات الصغيرة والمتوسطة الباحثة عن تحسين إدارة السيولة ورأس المال العامل",
          "الشركات المنتقلة من الجداول اليدوية إلى برامج المحاسبة السحابية",
        ],
        problemsAddressed: [
          "تحقيق مبيعات جيدة مع استمرار أزمات السيولة النقدية",
          "عدم وضوح نقطة التعادل أو هيكل التكاليف حسب الخدمات والمنتجات",
          "غياب خطة زمنية للتسجيلات الضريبية ومتطلبات الرواتب بعد التأسيس",
        ],
        included: [
          "تصميم الدورة المحاسبية ودليل الحسابات",
          "إعداد نموذج موازنة تشغيلية وتوقعات تدفق نقدي لـ 12 شهراً",
          "مراجعة نقطة التعادل والتسعير وإدارة رأس المال العامل",
          "إعداد تقويم التزامات الامتثال المالي والضريبي في الإمارات",
          "توجيه اختيار وتفعيل البرنامج المحاسبي وضوابط الرقابة الداخلية",
        ],
        documentsRequired: [
          "نبذة عن نموذج العمل وبيانات الرخصة التجارية",
          "كشوف بنكية أو ملخصات مالية حديثة (للشركات القائمة)",
          "تقديرات التكاليف الثابتة والتشغيلية (الإيجار، الرواتب، شروط الموردين)",
        ],
        processSteps: [
          { title: "1. جلسة الفهم الأولي", detail: "نناقش نموذج العمل والكيان القانوني والأهداف المالية المباشرة." },
          { title: "2. التشخيص المالي", detail: "نحلل الأرقام الحالية ومحركات التكلفة ومواعيد الامتثال." },
          { title: "3. خطة الموازنة والنظام", detail: "نسلمك نموذج موازنة وتدفق نقدي وخريطة طريق محاسبية عملية." },
          { title: "4. دعم التنفيذ", detail: "إمكانية الانتقال لخدمات مسك الدفاتر والضرائب الشهرية." },
        ],
        deliverables: [
          "نموذج موازنة وتدفق نقدي تقديري لـ 12 شهراً",
          "قائمة توصيات الدورة المحاسبية والرقابة الداخلية",
          "تقويم الالتزامات الضريبية والمالية في الإمارات",
        ],
        complianceConsiderations:
          "تركز الاستشارات المالية على تصميم العمليات المحاسبية والموازنات والتخطيط المالي، وعند الحاجة إلى صياغة قانونية أو تراخيص متخصصة يتم التنسيق مع مستشارك القانوني.",
        pricingFactors: [
          "جلسة استشارية منفردة مقابل مشروع إعداد نموذج مالي وتنفيذ نظام",
          "حجم العمليات وتعقيد الهيكل المالي",
        ],
        faqs: [
          {
            q: "هل تتوفر الاستشارات حضورياً في ديرة أم عن بُعد؟",
            a: "نعم، يمكن حجز الاجتماع حضورياً في ديرة بدبي أو عبر مكالمة فيديو وفق ما يناسب جدولك.",
          },
          {
            q: "متى يُنصح بتأسيس النظام المحاسبي للشركة الناشئة في الإمارات؟",
            a: "منذ اليوم الأول لإصدار الرخصة؛ لتوثيق رأس المال ومصاريف التأسيس والفواتير قبل الوصول لحدود التسجيل الضريبي ومواعيد الإقرارات.",
          },
        ],
        regulatoryRefs: [
          { label: "البوابة الرسمية لحكومة الإمارات — الأعمال", url: "https://u.ae/ar-ae/information-and-services/business" },
          { label: "الهيئة الاتحادية للضرائب", url: "https://tax.gov.ae/" },
        ],
      },
    },
  },
];
