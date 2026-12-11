import type { ServiceDefinition } from "./types";

export const coreServices: ServiceDefinition[] = [
  {
    slug: "accounting-bookkeeping",
    lastmod: "2026-12-11",
    status: "published",
    iconKey: "bookkeeping",
    relatedServices: ["vat-filing-compliance", "financial-reporting", "corporate-tax"],
    relatedResources: ["monthly-bookkeeping-checklist", "uae-vat-registration-guide"],
    relatedIndustries: ["small-businesses", "mainland-companies", "free-zone-companies"],
    content: {
      en: {
        name: "Accounting & Bookkeeping",
        shortDesc:
          "Daily transaction recording, bank reconciliations, payables/receivables tracking, and monthly closes for UAE businesses.",
        metaTitle: "Daily Bookkeeping & Accounting Services in Dubai | BOKURA",
        metaDescription:
          "Outsourced accounting and monthly bookkeeping services in Deira, Dubai and across the UAE. Bank reconciliations, ledger maintenance, and VAT-ready books.",
        h1: "Accounting & Bookkeeping Services in Dubai, UAE",
        directAnswerQuestion: "What is included in outsourced accounting and bookkeeping in Dubai?",
        directAnswer:
          "Outsourced accounting and bookkeeping in Dubai covers recording daily sales, expenses, and journal entries, reconciling bank and card statements, tracking customer invoices and supplier bills, and closing monthly ledgers so your business maintains accurate records ready for UAE VAT and Corporate Tax compliance.",
        overview:
          "BOKURA Accounting and Bookkeeping L.L.C maintains structured, double-entry books for mainland LLCs, free zone entities, and growing SMEs from our office in Deira, Dubai and remotely across the UAE. Clean monthly ledgers prevent year-end backlogs and provide reliable figures for operational decisions.",
        whoItIsFor: [
          "Mainland LLCs and sole establishments needing consistent monthly ledger maintenance",
          "UAE free zone companies (such as DMCC, JAFZA, IFZA, RAKEZ, and Sharjah free zones) requiring organized financial records",
          "Startups and growing SMEs looking to outsource bookkeeping rather than hiring a full-time in-house team",
          "Businesses with historical backlog that need ledger cleanup and reconciliation",
        ],
        problemsAddressed: [
          "Unreconciled bank accounts and unexplained balance discrepancies",
          "Missing supplier tax invoices that delay VAT input recovery",
          "Mixing personal and corporate expenses in company accounts",
          "Rushing at tax deadlines because monthly books were never closed",
        ],
        included: [
          "Chart of accounts setup and cleanup tailored to UAE VAT and Corporate Tax categories",
          "Recording of sales invoices, credit notes, supplier bills, and petty cash expenses",
          "Monthly bank, credit card, and payment-gateway reconciliations",
          "Accounts receivable (customer aging) and accounts payable (vendor aging) tracking",
          "Fixed asset register updates and monthly depreciation schedules",
          "Monthly trial balance review and accrual/prepayment adjustments",
        ],
        documentsRequired: [
          "Trade license copy and entity registration details",
          "Monthly bank statements (PDF and CSV/Excel where available)",
          "Sales invoices, POS summaries, or marketplace settlement reports",
          "Supplier tax invoices, receipts, and expense claims",
          "Loan agreements, tenancy (Ejari) contracts, and fixed asset purchase records",
        ],
        processSteps: [
          {
            title: "1. Scope & Records Review",
            detail: "We review your business structure, accounting software (or spreadsheets), and transaction volume.",
          },
          {
            title: "2. Chart of Accounts & Cutoff Alignment",
            detail: "We organize your chart of accounts and reconcile opening balances so prior periods tie out cleanly.",
          },
          {
            title: "3. Recurring Bookkeeping & Reconciliation",
            detail: "Transactions are posted and reconciled against bank statements on a weekly or monthly schedule.",
          },
          {
            title: "4. Monthly Review & Reports",
            detail: "You receive reconciled ledgers, receivables/payables summaries, and management-ready financials.",
          },
        ],
        deliverables: [
          "Reconciled general ledger and trial balance",
          "Monthly bank reconciliation statements",
          "Customer receivables and vendor payables aging reports",
          "Monthly Profit & Loss and Balance Sheet summaries",
        ],
        complianceConsiderations:
          "Under UAE Federal Tax Procedures Law and Commercial Companies rules, businesses must maintain accurate accounting books and underlying supporting records—typically for at least 5 years for VAT records and 7 years for Corporate Tax purposes (subject to statutory extensions).",
        pricingFactors: [
          "Monthly transaction volume (sales invoices, supplier bills, and bank lines)",
          "Number of bank accounts, currencies, and payment gateways",
          "Whether historical backlog cleanup is required",
          "Scope of add-on services (VAT filing, WPS payroll, or inventory tracking)",
        ],
        comparison: {
          title: "In-House Bookkeeper vs. Outsourced Accounting with BOKURA",
          headers: ["Factor", "In-House Hire", "Outsourced with BOKURA"],
          rows: [
            {
              criterion: "Fixed Overhead",
              optionA: "Monthly salary, visa, insurance, leave & end-of-service accrual",
              optionB: "Predictable monthly service scope without recruitment or visa overhead",
            },
            {
              criterion: "Continuity",
              optionA: "Disrupted during annual leave or staff turnover",
              optionB: "Team-based workflow continuity across monthly closes",
            },
            {
              criterion: "UAE Compliance Alignment",
              optionA: "Depends on single employee training and updates",
              optionB: "Books structured directly for UAE VAT, Corporate Tax, and reporting workflows",
            },
          ],
        },
        faqs: [
          {
            q: "What is the difference between bookkeeping and accounting?",
            a: "Bookkeeping focuses on accurately recording daily financial transactions, categorizing receipts, and reconciling bank statements. Accounting builds on those books to review accruals, prepare financial statements, analyze performance, and support tax filings.",
          },
          {
            q: "Do UAE small businesses legally need to keep accounting records?",
            a: "Yes. UAE Commercial Companies legislation, VAT rules, and Corporate Tax Law require businesses to maintain proper accounting records and supporting documents for statutory retention periods.",
          },
          {
            q: "Can BOKURA clean up several months of unrecorded bookkeeping?",
            a: "Yes. We handle catch-up and backlog bookkeeping by gathering bank statements and invoices, reconstructing ledgers, and bringing accounts up to date before upcoming tax deadlines.",
          },
        ],
        regulatoryRefs: [
          { label: "UAE Federal Tax Authority (FTA)", url: "https://tax.gov.ae/" },
          { label: "UAE Ministry of Finance — Corporate Tax", url: "https://mof.gov.ae/" },
        ],
      },
      ar: {
        name: "المحاسبة ومسك الدفاتر",
        shortDesc:
          "تسجيل المعاملات اليومية، التسويات البنكية، متابعة الذمم، والإغلاق الشهري للشركات في دبي والإمارات.",
        metaTitle: "خدمات مسك الدفاتر والمحاسبة اليومية في دبي | بوكورا",
        metaDescription:
          "خدمات محاسبة ومسك دفاتر شهرية في ديرة، دبي والإمارات. تسويات بنكية، تنظيم دفتر الأستاذ، وسجلات مالية جاهزة لضريبة القيمة المضافة وضريبة الشركات.",
        h1: "خدمات المحاسبة ومسك الدفاتر في دبي والإمارات",
        directAnswerQuestion: "ما الذي تشمله خدمات المحاسبة ومسك الدفاتر في دبي؟",
        directAnswer:
          "تشمل خدمات المحاسبة ومسك الدفاتر في دبي تسجيل المبيعات والمصروفات اليومية، ومطابقة كشوف الحسابات البنكية، ومتابعة فواتير العملاء والموردين، وإغلاق الدفاتر الشهرية لضمان جاهزية السجلات المالية لمتطلبات ضريبة القيمة المضافة وضريبة الشركات في الإمارات.",
        overview:
          "تُدير بوكورا للمحاسبة ومسك الدفاتر ذ.م.م السجلات المحاسبية وفق القيد المزدوج لشركات البر الرئيسي والمناطق الحرة والشركات الصغيرة والمتوسطة من مقرها في ديرة، دبي وعن بُعد في جميع أنحاء الإمارات.",
        whoItIsFor: [
          "شركات البر الرئيسي ذات المسؤولية المحدودة والمؤسسات الفردية التي تحتاج لمتابعة شهرية منتظمة",
          "شركات المناطق الحرة في الإمارات (مثل DMCC وجافزا وإفزا وراكز ومناطق الشارقة) التي تحتاج لتنظيم دفاترها",
          "الشركات الناشئة والصغيرة التي تفضل الاستعانة بمكتب محاسبة بدلاً من توظيف محاسب متفرغ",
          "الشركات التي لديها قيود متراكمة وتحتاج إلى ترتيب وتصفية حساباتها السابقة",
        ],
        problemsAddressed: [
          "عدم مطابقة الحسابات البنكية ووجود فروقات غير مفسرة في الأرصدة",
          "فقدان الفواتير الضريبية للموردين مما يعطل استرداد ضريبة المدخلات",
          "تداخل المصروفات الشخصية مع حسابات الشركة",
          "الضغط عند مواعيد الإقرارات الضريبية بسبب غياب الإغلاق الشهري",
        ],
        included: [
          "إعداد وتنظيم دليل الحسابات بما يتوافق مع تصنيفات ضريبة القيمة المضافة وضريبة الشركات",
          "تسجيل فواتير المبيعات وإشعارات الدائن وفواتير الموردين والمصروفات النثرية",
          "التسويات البنكية الشهرية ومطابقة البطاقات وبوابات الدفع الإلكتروني",
          "متابعة الذمم المدينة (تقادم أرصدة العملاء) والذمم الدائنة (مستحقات الموردين)",
          "تحديث سجل الأصول الثابتة وجداول الإهلاك الشهرية",
          "مراجعة ميزان المراجعة الشهري وقيود الاستحقاق والمقدمات",
        ],
        documentsRequired: [
          "نسخة من الرخصة التجارية وبيانات تسجيل الشركة",
          "كشوف الحسابات البنكية الشهرية (PDF وملف Excel/CSV إن توفر)",
          "فواتير المبيعات أو تقارير نقاط البيع والمنصات الإلكترونية",
          "فواتير الموردين الضريبية وإيصالات المصروفات",
          "عقود الإيجار (إيجاري) والتمويل وسجلات شراء الأصول الثابتة",
        ],
        processSteps: [
          {
            title: "1. تقييم النطاق ومراجعة السجلات",
            detail: "نراجع هيكل الشركة والبرنامج المحاسبي المستخدم وحجم المعاملات الشهرية.",
          },
          {
            title: "2. تنظيم دليل الحسابات والأرصدة الافتتاحية",
            detail: "نُعد دليل الحسابات ونطابق الأرصدة الافتتاحية لضمان اتساق الفترات.",
          },
          {
            title: "3. التسجيل والمطابقة الدورية",
            detail: "تُسجَّل القيود وتُطابَق مع كشوف البنك أسبوعياً أو شهرياً.",
          },
          {
            title: "4. المراجعة الشهرية وتسليم التقارير",
            detail: "تستلم ميزان مراجعة مطابقاً وتقارير الذمم وملخص الأرباح والخسائر والميزانية.",
          },
        ],
        deliverables: [
          "دفتر أستاذ عام وميزان مراجعة مطابق",
          "كشوف التسوية البنكية الشهرية",
          "تقارير أعمار الذمم المدينة والدائنة",
          "ملخصات قائمة الدخل والميزانية العمومية الشهرية",
        ],
        complianceConsiderations:
          "وفق قوانين الإجراءات الضريبية والشركات التجارية في الإمارات، تلتزم الأعمال بالاحتفاظ بسجلات محاسبية منتظمة ومستندات مؤيدة لمدد قانونية تبدأ عادةً من 5 سنوات لسجلات ضريبة القيمة المضافة و7 سنوات لأغراض ضريبة الشركات.",
        pricingFactors: [
          "عدد المعاملات الشهرية (فواتير المبيعات والمشتريات وحركات البنك)",
          "عدد الحسابات البنكية والعملات وبوابات الدفع",
          "وجود قيود متراكمة من فترات سابقة تحتاج لتسوية",
          "الخدمات الإضافية المطلوبة مثل الإقرارات الضريبية أو الرواتب أو المخزون",
        ],
        comparison: {
          title: "مقارنة بين التوظيف الداخلي والاستعانة ببوكورا",
          headers: ["المعيار", "توظيف محاسب داخلي", "التعاقد مع بوكورا"],
          rows: [
            {
              criterion: "التكلفة الثابتة",
              optionA: "راتب شهري، تأشيرة إقامة، تأمين صحي، إجازات ومكافأة نهاية خدمة",
              optionB: "باقة شهرية محددة النطاق دون أعباء توظيف أو إقامات",
            },
            {
              criterion: "استمرارية العمل",
              optionA: "يتأثر العمل أثناء الإجازات السنوية أو تغيير الموظف",
              optionB: "استمرارية عبر فريق عمل متابع لإغلاق الحسابات شهرياً",
            },
            {
              criterion: "التوافق الضريبي",
              optionA: "يعتمد على خبرة فرد واحد وتحديث معلوماته",
              optionB: "دفاتر منظمة مباشرة لدعم ضريبة القيمة المضافة وضريبة الشركات",
            },
          ],
        },
        faqs: [
          {
            q: "ما الفرق بين مسك الدفاتر والمحاسبة؟",
            a: "يركز مسك الدفاتر على التسجيل اليومي الدقيق للمعاملات ومطابقة الحسابات البنكية، بينما تشمل المحاسبة مراجعة الاستحقاقات وإعداد القوائم المالية وتحليل الأداء ودعم الإقرارات الضريبية.",
          },
          {
            q: "هل يُلزم القانون الشركات الصغيرة في الإمارات بالاحتفاظ بسجلات محاسبية؟",
            a: "نعم، تشترط قوانين الشركات والضرائب في الإمارات الاحتفاظ بسجلات محاسبية ومستندات مؤيدة خلال الفترات القانونية المحددة.",
          },
          {
            q: "هل يمكن لبوكورا ترتيب حسابات متراكمة لعدة أشهر سابقة؟",
            a: "نعم، نقدم خدمة تسوية الحسابات المتراكمة عبر جمع الكشوف البنكية والفواتير وإعادة بناء الدفاتر وتحديثها قبل مواعيد الإقرارات.",
          },
        ],
        regulatoryRefs: [
          { label: "الهيئة الاتحادية للضرائب في الإمارات", url: "https://tax.gov.ae/" },
          { label: "وزارة المالية الإماراتية", url: "https://mof.gov.ae/" },
        ],
      },
    },
  },
  {
    slug: "vat-filing-compliance",
    lastmod: "2026-12-11",
    status: "published",
    iconKey: "vat",
    relatedServices: ["accounting-bookkeeping", "corporate-tax", "financial-reporting"],
    relatedResources: ["uae-vat-registration-guide", "uae-vat-calculator"],
    relatedIndustries: ["retail", "ecommerce", "trading-companies"],
    content: {
      en: {
        name: "VAT Filing & Compliance",
        shortDesc:
          "Accurate UAE VAT return preparation, input/output VAT reconciliation, and FTA EmaraTax filing support.",
        metaTitle: "VAT Filing & Compliance Services in Dubai | BOKURA",
        metaDescription:
          "Reliable UAE VAT return preparation, tax invoice checks, and compliance support in Dubai. Work with BOKURA to keep your VAT records aligned with FTA guidelines.",
        h1: "VAT Filing & Compliance Services in Dubai, UAE",
        directAnswerQuestion: "How does VAT filing work for businesses in the UAE?",
        directAnswer:
          "VAT-registered businesses in the UAE must submit periodic VAT returns (typically quarterly or monthly) via the Federal Tax Authority (FTA) EmaraTax portal within 28 days after the end of each tax period, reporting taxable supplies, output VAT, recoverable input VAT, and net tax payable or refundable.",
        overview:
          "UAE VAT (standard rate 5%, with specific zero-rated and exempt categories) requires accurate tax invoicing, reverse-charge accounting for imports, and timely return reconciliation. BOKURA helps Dubai and UAE businesses organize VAT documentation and prepare accurate periodic returns.",
        whoItIsFor: [
          "UAE businesses exceeding the mandatory AED 375,000 taxable turnover threshold",
          "Startups and SMEs opting for voluntary VAT registration above AED 187,500",
          "Ecommerce, retail, and trading businesses handling mixed standard-rated, zero-rated, or imported goods",
          "Companies needing VAT reconciliation reviews or voluntary disclosure support",
        ],
        problemsAddressed: [
          "Incorrect TRN formatting or missing mandatory fields on tax invoices",
          "Misclassified exempt vs. zero-rated supplies or blocked input VAT (e.g., certain entertainment or vehicle expenses)",
          "Mismatch between accounting revenue and VAT return boxes",
          "Missing the 28-day post-period FTA submission and payment window",
        ],
        included: [
          "Quarterly or monthly review of sales and purchase tax registers",
          "Verification of valid UAE Tax Invoices and supplier TRNs",
          "Reconciliation of output VAT, recoverable input VAT, and reverse-charge mechanism entries",
          "Preparation of Form VAT 201 return schedules for review and approval",
          "Coordination for timely submission via EmaraTax and payment tracking",
          "Support with VAT registration, amendments, deregistration preparation, and record archiving",
        ],
        documentsRequired: [
          "FTA VAT Registration Certificate (TRN) and EmaraTax filing period calendar",
          "All sales tax invoices, credit notes, and export shipping proofs (for zero-rated exports)",
          "Supplier tax invoices, customs import declarations (if applicable), and expense receipts",
          "Monthly bank statements and accounting trial balance for reconciliation",
        ],
        processSteps: [
          {
            title: "1. Invoice & Ledger Collection",
            detail: "We gather sales, purchase, and customs data shortly after your VAT tax period closes.",
          },
          {
            title: "2. Tax Invoice & Eligibility Check",
            detail: "We verify supplier TRNs, reverse-charge items, and blocked input VAT exclusions.",
          },
          {
            title: "3. VAT 201 Reconciliation",
            detail: "We reconcile VAT totals against your accounting ledger and share a clear summary for your sign-off.",
          },
          {
            title: "4. Filing & Archive",
            detail: "The return is submitted ahead of the 28-day deadline and supporting records are archived.",
          },
        ],
        deliverables: [
          "Detailed VAT output and input transaction schedules",
          "Reconciled VAT 201 draft summary prior to submission",
          "Submitted VAT return confirmation and payment reference tracking",
          "Actionable notes on invoice compliance gaps",
        ],
        complianceConsiderations:
          "Under UAE Federal Decree-Law No. 8 of 2017 on Value Added Tax and its Executive Regulations, VAT returns and tax payment are due by the 28th day following the end of the tax period (or next business day if a weekend/official holiday applies where specified). Supporting tax records must generally be retained for 5 years (longer for real estate).",
        pricingFactors: [
          "Quarterly vs. monthly filing frequency",
          "Volume of sales and supplier tax invoices",
          "Presence of cross-border imports/exports, designated zones, or partial exemption",
          "Whether VAT support is bundled with monthly bookkeeping",
        ],
        faqs: [
          {
            q: "What is the VAT registration threshold in the UAE?",
            a: "Per the Federal Tax Authority (FTA), mandatory VAT registration applies when taxable supplies and imports exceed AED 375,000 over the past 12 months or are expected to exceed AED 375,000 in the next 30 days. Voluntary registration is available above AED 187,500.",
          },
          {
            q: "When is the UAE VAT return due?",
            a: "VAT returns and any net VAT due must generally be filed and paid within 28 days after the end of each assigned tax period through the FTA EmaraTax portal.",
          },
          {
            q: "Can BOKURA file VAT returns without monthly bookkeeping?",
            a: "We can review and prepare VAT returns from well-organized records, though bundling VAT filing with monthly bookkeeping ensures your ledgers and tax boxes remain reconciled throughout the quarter.",
          },
        ],
        regulatoryRefs: [
          { label: "FTA — Value Added Tax (VAT)", url: "https://tax.gov.ae/en/taxes/Vat.aspx" },
          { label: "UAE Government Portal — VAT Overview", url: "https://u.ae/en/information-and-services/finance-and-investment/taxation/value-added-tax-vat" },
        ],
      },
      ar: {
        name: "إعداد ضريبة القيمة المضافة والامتثال",
        shortDesc:
          "إعداد إقرارات ضريبة القيمة المضافة بدقة، ومطابقة ضريبة المخرجات والمدخلات، والدعم عبر بوابة إمارات تاكس.",
        metaTitle: "خدمات ضريبة القيمة المضافة في دبي | بوكورا",
        metaDescription:
          "خدمات إعداد إقرارات ضريبة القيمة المضافة ومراجعة الفواتير الضريبية في دبي والإمارات بما يتماشى مع لوائح الهيئة الاتحادية للضرائب.",
        h1: "خدمات ضريبة القيمة المضافة والامتثال في دبي والإمارات",
        directAnswerQuestion: "كيف يتم تقديم إقرار ضريبة القيمة المضافة في الإمارات؟",
        directAnswer:
          "تلتزم الشركات المسجلة في ضريبة القيمة المضافة بالإمارات بتقديم إقرار ضريبي دوري (ربع سنوي أو شهري) عبر بوابة إمارات تاكس التابعة للهيئة الاتحادية للضرائب خلال 28 يوماً من نهاية كل فترة ضريبية، متضمناً التوريدات الخاضعة للضريبة وضريبة المخرجات والمدخلات القابلة للاسترداد.",
        overview:
          "تتطلب ضريبة القيمة المضافة في الإمارات (بالنسبة الأساسية 5% مع فئات خاضعة لنسبة الصفر أو معفاة) دقة في الفواتير الضريبية، ومعالجة الواردات وفق آلية الاحتساب العكسي، ومطابقة الإقرارات مع الدفاتر المحاسبية. تساعد بوكورا الشركات في دبي والإمارات على تنظيم ملفاتها وإعداد إقراراتها في مواعيدها.",
        whoItIsFor: [
          "الشركات التي تتجاوز توريداتها الخاضعة للضريبة الحد الإلزامي البالغ 375,000 درهم إماراتي",
          "الشركات الناشئة والصغيرة المؤهلة للتسجيل الاختياري فوق 187,500 درهم إماراتي",
          "شركات التجارة الإلكترونية والتجزئة والاستيراد والتصدير",
          "الشركات التي تحتاج لمراجعة إقرارات سابقة أو تجهيز إفصاح طوعي",
        ],
        problemsAddressed: [
          "أخطاء تنسيق الفاتورة الضريبية أو غياب رقم التسجيل الضريبي (TRN)",
          "الخلط بين التوريدات المعفاة والخاضعة لنسبة الصفر أو خصم مدخلات غير قابلة للاسترداد",
          "عدم تطابق الإيرادات المسجلة في الدفاتر مع أرقام الإقرار الضريبي",
          "التأخر عن مهلة الـ 28 يوماً لتقديم الإقرار وسداد الضريبة المستحقة",
        ],
        included: [
          "مراجعة دورية لسجلات فواتير المبيعات والمشتريات الضريبية",
          "التحقق من استيفاء الفواتير الضريبية لشروط الهيئة وصحة الأرقام الضريبية للموردين",
          "مطابقة ضريبة المخرجات والمدخلات القابلة للاسترداد وقيود الاحتساب العكسي",
          "إعداد مسودة نموذج الإقرار الضريبي (VAT 201) للمراجعة والاعتماد",
          "التنسيق لتقديم الإقرار عبر إمارات تاكس ومتابعة السداد",
          "دعم التسجيل الضريبي والتعديلات وإلغاء التسجيل وأرشفة المستندات",
        ],
        documentsRequired: [
          "شهادة التسجيل الضريبي (TRN) وجدول الفترات الضريبية في إمارات تاكس",
          "جميع فواتير المبيعات الضريبية وإشعارات الدائن ومستندات التصدير (إن وجدت)",
          "فواتير الموردين الضريبية والبيانات الجمركية للاستيراد وإيصالات المصروفات",
          "كشوف الحسابات البنكية وميزان المراجعة للفترة الضريبية",
        ],
        processSteps: [
          {
            title: "1. استلام الفواتير والبيانات",
            detail: "نستلم سجلات المبيعات والمشتريات والجمارك فور انتهاء الفترة الضريبية.",
          },
          {
            title: "2. تدقيق الفواتير والأهلية",
            detail: "نتحقق من الأرقام الضريبية للموردين وبنود الاحتساب العكسي والمدخلات المستبعدة.",
          },
          {
            title: "3. مطابقة الإقرار مع الدفاتر",
            detail: "نطابق أرقام الإقرار مع ميزان المراجعة ونشاركك ملخصاً واضحاً للاعتماد.",
          },
          {
            title: "4. التقديم والأرشفة",
            detail: "يُقدَّم الإقرار قبل انتهاء المهلة القانونية وتُحفَظ السجلات المؤيدة.",
          },
        ],
        deliverables: [
          "جداول تفصيلية لضريبة المخرجات والمدخلات",
          "مسودة إقرار VAT 201 مطابقة للدفاتر قبل التقديم",
          "تأكيد تقديم الإقرار ومتابعة مرجع السداد",
          "ملاحظات تصحيحية حول جودة الفواتير الضريبية",
        ],
        complianceConsiderations:
          "وفق المرسوم بقانون اتحادي رقم 8 لسنة 2017 بشأن ضريبة القيمة المضافة ولائحته التنفيذية، تُقدَّم الإقرارات وتُسدد الضريبة المستحقة خلال 28 يوماً من انتهاء الفترة الضريبية، مع الالتزام بحفظ السجلات لمدة 5 سنوات في الحالات الاعتيادية.",
        pricingFactors: [
          "دورية تقديم الإقرار (ربع سنوي أم شهري)",
          "حجم فواتير المبيعات والمشتريات الشهرية",
          "وجود استيراد وتصدير أو مناطق محددة أو توريدات معفاة جزئياً",
          "دمج الخدمة مع باقة مسك الدفاتر الشهرية أو طلبها بشكل مستقل",
        ],
        faqs: [
          {
            q: "ما هو حد التسجيل في ضريبة القيمة المضافة في الإمارات؟",
            a: "وفق الهيئة الاتحادية للضرائب، يصبح التسجيل إلزامياً عندما تتجاوز التوريدات والواردات الخاضعة للضريبة 375,000 درهم خلال الـ 12 شهراً الماضية أو يُتوقع تجاوزها خلال الـ 30 يوماً القادمة، بينما يتاح التسجيل الاختياري فوق 187,500 درهم.",
          },
          {
            q: "ما الموعد النهائي لتقديم إقرار ضريبة القيمة المضافة؟",
            a: "يُقدَّم الإقرار وتُسدد الضريبة المستحقة عادةً خلال 28 يوماً بعد انتهاء كل فترة ضريبية عبر بوابة إمارات تاكس.",
          },
          {
            q: "هل تقدمون خدمة إقرار ضريبة القيمة المضافة دون مسك دفاتر شهري؟",
            a: "يمكننا إعداد الإقرارات بناءً على سجلات منظمة، لكن الجمع بين مسك الدفاتر الشهري وإعداد الضريبة يضمن مطابقة مستمرة ويقلل المفاجآت عند الإغلاق.",
          },
        ],
        regulatoryRefs: [
          { label: "الهيئة الاتحادية للضرائب — ضريبة القيمة المضافة", url: "https://tax.gov.ae/ar/taxes/Vat.aspx" },
          { label: "البوابة الرسمية لحكومة الإمارات — ضريبة القيمة المضافة", url: "https://u.ae/ar-ae/information-and-services/finance-and-investment/taxation/value-added-tax-vat" },
        ],
      },
    },
  },
  {
    slug: "corporate-tax",
    lastmod: "2026-12-11",
    status: "published",
    iconKey: "corporateTax",
    relatedServices: ["corporate-tax-registration", "corporate-tax-filing", "financial-reporting"],
    relatedResources: ["uae-corporate-tax-overview", "monthly-bookkeeping-checklist"],
    relatedIndustries: ["mainland-companies", "free-zone-companies", "small-businesses"],
    content: {
      en: {
        name: "UAE Corporate Tax Advisory & Compliance",
        shortDesc:
          "Corporate Tax registration, taxable income computation, Small Business Relief assessment, and return preparation in Dubai and the UAE.",
        metaTitle: "UAE Corporate Tax Services in Dubai | BOKURA",
        metaDescription:
          "UAE Corporate Tax advisory, registration, taxable income schedules, and return preparation in Dubai for mainland LLCs and free zone companies.",
        h1: "UAE Corporate Tax Services in Dubai",
        directAnswerQuestion: "How does UAE Corporate Tax apply to Dubai businesses?",
        directAnswer:
          "Under UAE Federal Decree-Law No. 47 of 2022, Corporate Tax applies to financial years starting on or after 1 June 2023 at 0% on taxable income up to AED 375,000 and 9% on taxable income above AED 375,000. Taxable persons must register with the FTA and file annual returns within 9 months of their financial year-end.",
        overview:
          "BOKURA supports mainland companies and free zone entities in aligning their accounting records with UAE Corporate Tax rules—covering registration readiness, accounting-to-taxable-income adjustments, Small Business Relief assessment, and annual return preparation.",
        whoItIsFor: [
          "Mainland LLCs and branches subject to annual UAE Corporate Tax registration and filing",
          "Free zone companies evaluating Qualifying Free Zone Person conditions and maintaining separate financial records",
          "SMEs and startups assessing eligibility for Small Business Relief (revenue threshold up to AED 3,000,000 for relevant periods up to 31 Dec 2026 per Ministerial Decision No. 73 of 2023)",
          "Business owners needing clean IFRS-aligned financial statements for tax computation",
        ],
        problemsAddressed: [
          "Missing FTA registration deadlines linked to trade license issuance dates",
          "Confusing accounting net profit with taxable income (missing non-deductible expenses or caps)",
          "Assuming free zone status automatically removes registration and return-filing obligations",
          "Unorganized expense documentation that fails to substantiate deductible business costs",
        ],
        included: [
          "Corporate Tax registration readiness and EmaraTax submission support",
          "Review of financial year-end, trial balance, and accounting-to-tax adjustments",
          "Assessment of Small Business Relief eligibility and related elections",
          "Preparation of Corporate Tax computation schedules and annual return drafts",
          "Documentation checklist for 7-year statutory record retention",
        ],
        documentsRequired: [
          "Trade license, Memorandum of Association (MOA), and corporate ownership documents",
          "Full-year financial statements or reconciled trial balance",
          "Fixed asset register, related-party transaction records, and entertainment/fine expense breakdowns",
          "Prior VAT returns and EmaraTax account access details",
        ],
        processSteps: [
          {
            title: "1. Entity & Registration Assessment",
            detail: "We confirm your license details, financial year-end, and registration status on EmaraTax.",
          },
          {
            title: "2. Financial Statement Preparation",
            detail: "We ensure your full-year bookkeeping and trial balance are reconciled and complete.",
          },
          {
            title: "3. Taxable Income Computation",
            detail: "We calculate tax adjustments, applicable reliefs, and the 0% / 9% tax bands.",
          },
          {
            title: "4. Return Review & Filing Support",
            detail: "You review the full tax computation before the return is filed within the 9-month deadline.",
          },
        ],
        deliverables: [
          "Corporate Tax registration confirmation tracking",
          "Taxable income reconciliation and adjustment schedule",
          "Prepared annual Corporate Tax return package",
          "Record-keeping index aligned with FTA retention rules",
        ],
        complianceConsiderations:
          "Free zone entities are generally still required to register and file annual Corporate Tax returns even when benefiting from the 0% Qualifying Income regime. All taxable persons must retain Corporate Tax records for 7 years following the end of the relevant tax period.",
        pricingFactors: [
          "Annual revenue scale and entity structure (mainland vs. free zone)",
          "State of underlying accounting books (already maintained vs. backlog cleanup needed)",
          "Presence of related-party transactions or multi-entity operations",
        ],
        faqs: [
          {
            q: "Do free zone companies have to register for UAE Corporate Tax?",
            a: "Yes. Free zone companies are required to register for UAE Corporate Tax with the FTA and file annual tax returns, even if they qualify for a 0% rate on Qualifying Income.",
          },
          {
            q: "What is Small Business Relief under UAE Corporate Tax?",
            a: "Under Ministerial Decision No. 73 of 2023, eligible resident taxable persons with revenue not exceeding AED 3,000,000 in the relevant and previous tax periods (for tax periods ending on or before 31 December 2026) may elect to be treated as having no taxable income, while still registering and filing returns.",
          },
          {
            q: "When is the UAE Corporate Tax return due?",
            a: "The Corporate Tax return and any tax payable are due within 9 months from the end of the relevant tax period.",
          },
        ],
        regulatoryRefs: [
          { label: "FTA — Corporate Tax Guide & Portal", url: "https://tax.gov.ae/en/taxes/corporate.tax.aspx" },
          { label: "Ministry of Finance — UAE Corporate Tax", url: "https://mof.gov.ae/corporate-tax/" },
        ],
      },
      ar: {
        name: "استشارات والامتثال لضريبة الشركات في الإمارات",
        shortDesc:
          "تسجيل ضريبة الشركات، واحتساب الدخل الخاضع للضريبة، وتقييم تسهيلات الأعمال الصغيرة، وإعداد الإقرار السنوي في دبي.",
        metaTitle: "خدمات ضريبة الشركات في دبي والإمارات | بوكورا",
        metaDescription:
          "دعم تسجيل ضريبة الشركات واحتساب الدخل الخاضع للضريبة وإعداد الإقرارات السنوية في دبي لشركات البر الرئيسي والمناطق الحرة.",
        h1: "خدمات ضريبة الشركات في دبي والإمارات",
        directAnswerQuestion: "كيف تُطبَّق ضريبة الشركات في دولة الإمارات؟",
        directAnswer:
          "بموجب المرسوم بقانون اتحادي رقم 47 لسنة 2022، تُطبَّق ضريبة الشركات على السنوات المالية التي تبدأ في أو بعد 1 يونيو 2023 بنسبة 0% على الدخل الخاضع للضريبة حتى 375,000 درهم، وبنسبة 9% على ما يتجاوز 375,000 درهم، مع إلزامية التسجيل وتقديم الإقرار خلال 9 أشهر من نهاية السنة المالية.",
        overview:
          "تساعد بوكورا شركات البر الرئيسي وشركات المناطق الحرة على مواءمة سجلاتها المحاسبية مع متطلبات ضريبة الشركات الإماراتية، بدءاً من الجاهزية للتسجيل وحتى احتساب التعديلات الضريبية وتقييم التسهيلات المتاحة وإعداد الإقرار السنوي.",
        whoItIsFor: [
          "شركات البر الرئيسي ذات المسؤولية المحدودة والفروع الملزمة بالتسجيل وتقديم الإقرار السنوي",
          "شركات المناطق الحرة التي تراجع شروط الشخص المؤهل في المنطقة الحرة وتحتاج لقوائم مالية منتظمة",
          "الشركات الصغيرة والناشئة التي تقيّم أهليتها لتسهيلات الأعمال الصغيرة (حد الإيرادات حتى 3,000,000 درهم وفق القرار الوزاري رقم 73 لسنة 2023)",
          "أصحاب الأعمال الراغبين في إعداد قوائم مالية منظمة كأساس للاحتساب الضريبي",
        ],
        problemsAddressed: [
          "تأخر التسجيل في ضريبة الشركات عن المواعيد المرتبطة بتاريخ إصدار الرخصة التجارية",
          "الخلط بين صافي الربح المحاسبي والدخل الخاضع للضريبة وبنود المصروفات غير القابلة للخصم",
          "الاعتقاد الخاطئ بأن العمل في منطقة حرة يعفي الشركة من التسجيل أو تقديم الإقرار",
          "نقص المستندات المؤيدة للمصروفات القابلة للخصم",
        ],
        included: [
          "مراجعة جاهزية التسجيل وتجهيز طلب التسجيل عبر إمارات تاكس",
          "مراجعة السنة المالية وميزان المراجعة والتسويات بين الربح المحاسبي والضريبي",
          "تقييم أهلية تسهيلات الأعمال الصغيرة وتوثيق الخيارات المتاحة",
          "إعداد جداول احتساب الضريبة ومسودة الإقرار الضريبي السنوي",
          "تنظيم ملف السجلات المطلوبة للحفظ لمدة 7 سنوات",
        ],
        documentsRequired: [
          "الرخصة التجارية وعقد التأسيس وبيانات الملاك",
          "القوائم المالية السنوية أو ميزان المراجعة المطابق للسنة المالية",
          "سجل الأصول الثابتة وتفاصيل معاملات الأطراف ذات العلاقة ومصروفات الضيافة والغرامات",
          "إقرارات ضريبة القيمة المضافة السابقة وبيانات حساب إمارات تاكس",
        ],
        processSteps: [
          {
            title: "1. تقييم الكيان وحالة التسجيل",
            detail: "نتحقق من بيانات الرخصة ونهاية السنة المالية وحالة التسجيل في إمارات تاكس.",
          },
          {
            title: "2. إعداد القوائم المالية",
            detail: "نستكمل مطابقة الدفاتر وميزان المراجعة لكامل السنة المالية.",
          },
          {
            title: "3. احتساب الدخل الخاضع للضريبة",
            detail: "نحتسب التعديلات الضريبية والتسهيلات المؤهلة وشريحتي 0% و9%.",
          },
          {
            title: "4. مراجعة الإقرار وتقديمه",
            detail: "تراجع الاحتساب الكامل قبل تقديم الإقرار خلال مهلة الـ 9 أشهر.",
          },
        ],
        deliverables: [
          "متابعة تأكيد التسجيل في ضريبة الشركات",
          "جدول مطابقة الربح المحاسبي مع الدخل الخاضع للضريبة",
          "ملف الإقرار السنوي لضريبة الشركات جاهزاً للاعتماد",
          "فهرس حفظ المستندات المتوافق مع مهلة الـ 7 سنوات",
        ],
        complianceConsiderations:
          "تُلزم شركات المناطق الحرة عموماً بالتسجيل وتقديم الإقرار الضريبي السنوي حتى عند الاستفادة من نسبة 0% على الدخل المؤهل، كما يجب الاحتفاظ بسجلات ضريبة الشركات لمدة 7 سنوات بعد نهاية الفترة الضريبية.",
        pricingFactors: [
          "حجم الإيرادات السنوية وهيكل الشركة (بر رئيسي أم منطقة حرة)",
          "جاهزية الدفاتر المحاسبية أو الحاجة لتسوية قيود سابقة",
          "وجود معاملات أطراف ذات علاقة أو تعدد الكيانات",
        ],
        faqs: [
          {
            q: "هل يجب على شركات المناطق الحرة التسجيل في ضريبة الشركات؟",
            a: "نعم، تلتزم شركات المناطق الحرة بالتسجيل لدى الهيئة الاتحادية للضرائب وتقديم إقرار سنوي حتى لو كانت مؤهلة لنسبة 0% على الدخل المؤهل.",
          },
          {
            q: "ما هي تسهيلات الأعمال الصغيرة في ضريبة الشركات الإماراتية؟",
            a: "وفق القرار الوزاري رقم 73 لسنة 2023، يحق للأشخاص المقيمين الخاضعين للضريبة الذين لا تتجاوز إيراداتهم 3,000,000 درهم في الفترة الضريبية المعنية والفترات السابقة (للفترة المنتهية في أو قبل 31 ديسمبر 2026) اختيار معاملتهم كمن ليس لديهم دخل خاضع للضريبة، مع بقاء التزام التسجيل وتقديم الإقرار.",
          },
          {
            q: "متى يستحق تقديم إقرار ضريبة الشركات؟",
            a: "يستحق تقديم الإقرار وسداد الضريبة خلال 9 أشهر من نهاية الفترة الضريبية المعنية.",
          },
        ],
        regulatoryRefs: [
          { label: "الهيئة الاتحادية للضرائب — ضريبة الشركات", url: "https://tax.gov.ae/ar/taxes/corporate.tax.aspx" },
          { label: "وزارة المالية الإماراتية — ضريبة الشركات", url: "https://mof.gov.ae/corporate-tax/" },
        ],
      },
    },
  },
  {
    slug: "corporate-tax-registration",
    lastmod: "2026-12-11",
    status: "published",
    iconKey: "ctRegistration",
    relatedServices: ["corporate-tax", "corporate-tax-filing", "accounting-bookkeeping"],
    relatedResources: ["uae-corporate-tax-overview"],
    relatedIndustries: ["startups", "free-zone-companies", "mainland-companies"],
    content: {
      en: {
        name: "Corporate Tax Registration",
        shortDesc:
          "Guided preparation and document verification for UAE Corporate Tax registration via FTA EmaraTax.",
        metaTitle: "UAE Corporate Tax Registration Services in Dubai | BOKURA",
        metaDescription:
          "Need to register your Dubai mainland or free zone company for UAE Corporate Tax? BOKURA helps organize documents and complete EmaraTax registration.",
        h1: "UAE Corporate Tax Registration Support in Dubai",
        directAnswerQuestion: "Who must register for Corporate Tax in the UAE?",
        directAnswer:
          "Every taxable person in the UAE—including mainland LLCs, free zone companies (including Qualifying Free Zone Persons), and applicable sole establishments or branches—must register for Corporate Tax on the FTA EmaraTax portal within the deadline specified by FTA Decision No. 3 of 2024 based on trade license issuance month.",
        overview:
          "Late Corporate Tax registration carries an administrative penalty of AED 10,000 under UAE Cabinet decisions (subject to official FTA waiver initiatives where applicable). BOKURA helps business owners verify their deadline, gather corporate documents, and complete registration accurately.",
        whoItIsFor: [
          "Newly formed Dubai mainland LLCs and free zone entities needing registration within 3 months of incorporation",
          "Existing companies verifying registration timelines under FTA Decision No. 3 of 2024",
          "Businesses unsure whether an existing VAT EmaraTax profile already covers Corporate Tax (it requires a separate Corporate Tax registration)",
        ],
        problemsAddressed: [
          "Mistaking VAT TRN registration for Corporate Tax registration",
          "Inconsistent trade license, Emirates ID, or MOA owner percentages causing EmaraTax rejection",
          "Missing financial year-end configuration during registration",
        ],
        included: [
          "Deadline verification against trade license issuance date and entity type",
          "Document completeness check (Trade License, MOA, passport/Emirates ID, POA if applicable)",
          "Alignment of financial year-end dates with constitutional documents",
          "Drafting and preparation of the EmaraTax Corporate Tax registration application",
        ],
        documentsRequired: [
          "Valid UAE Trade License",
          "Certificate of Incorporation / MOA / Articles of Association",
          "Passport and Emirates ID copies of owners/partners and authorized signatory",
          "EmaraTax login credentials (or email to establish a profile)",
        ],
        processSteps: [
          { title: "1. License & Entity Check", detail: "We verify your incorporation date, license month, and entity classification." },
          { title: "2. Document Verification", detail: "We review ownership shares, signatory authority, and financial year-end dates." },
          { title: "3. Application Preparation", detail: "We complete the Corporate Tax registration profile in EmaraTax for review." },
          { title: "4. TRN Confirmation", detail: "You receive your Corporate Tax TRN and filing deadline schedule." },
        ],
        deliverables: [
          "Completed Corporate Tax registration submission",
          "Corporate Tax Registration Certificate (TRN) tracking",
          "First tax period and filing deadline summary",
        ],
        complianceConsiderations:
          "Possessing a VAT Tax Registration Number does not mean a business is registered for Corporate Tax. Separate registration under Corporate Tax is mandatory, and newly incorporated juridical persons generally have 3 months from incorporation to apply.",
        pricingFactors: [
          "Single-entity registration vs. multi-license or tax-group evaluation",
          "Complexity of corporate ownership layers",
        ],
        faqs: [
          {
            q: "If I already have a VAT TRN, do I still need Corporate Tax registration?",
            a: "Yes. VAT and Corporate Tax are separate tax regimes in the UAE and require separate registrations inside your EmaraTax account.",
          },
          {
            q: "How long does a newly formed UAE company have to register for Corporate Tax?",
            a: "Under FTA Decision No. 3 of 2024, newly incorporated resident juridical persons must generally submit their Corporate Tax registration application within 3 months from the date of incorporation, establishment, or recognition.",
          },
        ],
        regulatoryRefs: [
          { label: "FTA — Corporate Tax Registration Timelines", url: "https://tax.gov.ae/en/taxes/corporate.tax.aspx" },
          { label: "UAE Ministry of Finance", url: "https://mof.gov.ae/corporate-tax/" },
        ],
      },
      ar: {
        name: "التسجيل في ضريبة الشركات",
        shortDesc:
          "إعداد ومراجعة المستندات والتسجيل في ضريبة الشركات الإماراتية عبر بوابة إمارات تاكس.",
        metaTitle: "خدمة التسجيل في ضريبة الشركات في دبي | بوكورا",
        metaDescription:
          "هل تحتاج لتسجيل شركتك في ضريبة الشركات بالإمارات؟ تدعم بوكورا شركات البر الرئيسي والمناطق الحرة في تجهيز المستندات وإتمام التسجيل.",
        h1: "دعم التسجيل في ضريبة الشركات في دبي والإمارات",
        directAnswerQuestion: "من الملزم بالتسجيل في ضريبة الشركات في الإمارات؟",
        directAnswer:
          "تلتزم جميع الكيانات الخاضعة لضريبة الشركات في الإمارات — بما في ذلك شركات البر الرئيسي وشركات المناطق الحرة والمؤسسات الفردية المنطبقة — بالتسجيل عبر بوابة إمارات تاكس وفق المواعيد المحددة بقرار الهيئة رقم 3 لسنة 2024 حسب شهر إصدار الرخصة التجارية.",
        overview:
          "يؤدي التأخر في التسجيل لضريبة الشركات إلى غرامة إدارية قدرها 10,000 درهم وفق قرارات مجلس الوزراء المعمول بها (مع مراعاة مبادرات الإعفاء الرسمية عند انطباق شروطها). تساعد بوكورا أصحاب الأعمال في التحقق من الموعد النهائي وتجهيز الملف بدقة.",
        whoItIsFor: [
          "الشركات حديثة التأسيس في البر الرئيسي أو المناطق الحرة الملزمة بالتسجيل خلال 3 أشهر من التأسيس",
          "الشركات القائمة التي تراجع مواعيدها وفق قرار الهيئة رقم 3 لسنة 2024",
          "الشركات التي لديها حساب ضريبة قيمة مضافة وتحتاج لإضافة تسجيل ضريبة الشركات المنفصل",
        ],
        problemsAddressed: [
          "الاعتقاد بأن رقم ضريبة القيمة المضافة يغني عن تسجيل ضريبة الشركات",
          "عدم تطابق بيانات الرخصة أو الهوية الإماراتية أو حصص عقد التأسيس",
          "إدخال تاريخ نهاية السنة المالية بشكل غير متوافق مع عقد التأسيس",
        ],
        included: [
          "التحقق من الموعد النظامي للتسجيل بناءً على تاريخ الرخصة ونوع الكيان",
          "مراجعة اكتمال المستندات (الرخصة، عقد التأسيس، جوازات السفر والهوية الإماراتية)",
          "مطابقة تواريخ السنة المالية مع المستندات التأسيسية",
          "إعداد وتجهيز طلب التسجيل عبر إمارات تاكس",
        ],
        documentsRequired: [
          "الرخصة التجارية السارية",
          "شهادة التأسيس وعقد التأسيس والنظام الأساسي",
          "صور جوازات السفر والهوية الإماراتية للملاك والمفوض بالتوقيع",
          "بيانات الدخول لحساب إمارات تاكس",
        ],
        processSteps: [
          { title: "1. فحص الرخصة والكيان", detail: "نتحقق من تاريخ التأسيس وشهر الرخصة وتصنيف الكيان." },
          { title: "2. تدقيق المستندات", detail: "نراجع نسب الملكية وصلاحيات التوقيع وتاريخ نهاية السنة المالية." },
          { title: "3. إعداد الطلب", detail: "نجهز ملف التسجيل في ضريبة الشركات على إمارات تاكس." },
          { title: "4. استلام الرقم الضريبي", detail: "تحصل على تأكيد التسجيل وجدول موعد أول إقرار." },
        ],
        deliverables: [
          "طلب تسجيل مكتمل لضريبة الشركات",
          "متابعة شهادة التسجيل الضريبي لضريبة الشركات",
          "ملخص الفترة الضريبية الأولى وموعد الإقرار",
        ],
        complianceConsiderations:
          "امتلاك رقم تسجيل لضريبة القيمة المضافة لا يعني التسجيل في ضريبة الشركات؛ إذ يتطلب النظام تسجيلاً منفصلاً، وللشركات الاعتبارية المؤسسة حديثاً مهلة 3 أشهر عادةً من تاريخ التأسيس للتقديم.",
        pricingFactors: [
          "تسجيل شركة منفردة مقابل تقييم مجموعة ضريبية أو عدة رخص",
          "تعدد طبقات الملكية في عقد التأسيس",
        ],
        faqs: [
          {
            q: "إذا كان لدي رقم تسجيل لضريبة القيمة المضافة، هل يلزم تسجيل جديد لضريبة الشركات؟",
            a: "نعم، ضريبة القيمة المضافة وضريبة الشركات نظامان ضريبيان منفصلان ولكل منهما تسجيل مستقل داخل حساب إمارات تاكس.",
          },
          {
            q: "ما المدة المتاحة للشركة الجديدة للتسجيل في ضريبة الشركات؟",
            a: "وفق قرار الهيئة الاتحادية للضرائب رقم 3 لسنة 2024، يتعين على الشخص الاعتباري المقيم المؤسس حديثاً تقديم طلب التسجيل خلال 3 أشهر من تاريخ التأسيس أو الاعتراف به.",
          },
        ],
        regulatoryRefs: [
          { label: "الهيئة الاتحادية للضرائب — ضريبة الشركات", url: "https://tax.gov.ae/ar/taxes/corporate.tax.aspx" },
          { label: "وزارة المالية الإماراتية", url: "https://mof.gov.ae/corporate-tax/" },
        ],
      },
    },
  },
  {
    slug: "corporate-tax-filing",
    lastmod: "2026-12-11",
    status: "published",
    iconKey: "ctFiling",
    relatedServices: ["corporate-tax", "financial-reporting", "accounting-bookkeeping"],
    relatedResources: ["uae-corporate-tax-overview", "monthly-bookkeeping-checklist"],
    relatedIndustries: ["mainland-companies", "free-zone-companies", "trading-companies"],
    content: {
      en: {
        name: "Corporate Tax Return Filing",
        shortDesc:
          "Year-end financial finalization, taxable income schedules, Small Business Relief assessment, and annual Corporate Tax return preparation.",
        metaTitle: "Corporate Tax Filing Services in Dubai | BOKURA",
        metaDescription:
          "Prepare and file annual UAE Corporate Tax returns in Dubai. Taxable income schedules, non-deductible adjustments, and Small Business Relief evaluation.",
        h1: "UAE Corporate Tax Return Filing Services in Dubai",
        directAnswerQuestion: "How do UAE businesses prepare and file Corporate Tax returns?",
        directAnswer:
          "To file a UAE Corporate Tax return, a business finalizes its annual financial statements, adjusts accounting profit for non-deductible expenses and exempt income under Decree-Law No. 47 of 2022 (or applies Small Business Relief if eligible), computes the 0% and 9% tax bands, and submits the return on EmaraTax within 9 months of year-end.",
        overview:
          "Accurate Corporate Tax filing starts with reconciled annual books. BOKURA bridges monthly bookkeeping with year-end tax computation—documenting every adjustment clearly so business owners understand their tax position ahead of the 9-month filing window.",
        whoItIsFor: [
          "Mainland LLCs preparing their annual Corporate Tax return after financial year-end",
          "Free zone companies submitting annual returns and documenting Qualifying Income vs. non-qualifying activities",
          "Small businesses electing Small Business Relief while maintaining proper financial records",
        ],
        problemsAddressed: [
          "Last-minute scrambling because annual bookkeeping was left unclosed",
          "Uncertainty over deductibility of client entertainment (50% cap), fines, or owner drawings",
          "Missing financial statement readiness required for return schedules",
        ],
        included: [
          "Year-end trial balance cleanup and accrual/depreciation review",
          "Schedule of accounting profit to taxable income adjustments",
          "Review of Small Business Relief eligibility and threshold verification",
          "Preparation of Corporate Tax return draft and supporting schedules",
          "Filing coordination before the 9-month statutory deadline",
        ],
        documentsRequired: [
          "Corporate Tax Registration Certificate and EmaraTax access",
          "Full-year bank statements, trial balance, and general ledger",
          "Breakdown of entertainment, donations, penalties, and related-party payments",
          "Payroll summary and fixed asset additions/disposals",
        ],
        processSteps: [
          { title: "1. Year-End Close Review", detail: "We verify that all 12 months of revenue, expenses, and bank balances are reconciled." },
          { title: "2. Tax Adjustment Schedule", detail: "We prepare line-by-line adjustments separating deductible and non-deductible items." },
          { title: "3. Relief & Band Computation", detail: "We assess Small Business Relief eligibility or compute the 0% / 9% Corporate Tax liability." },
          { title: "4. Return Preparation & Submission", detail: "We finalize the return draft for your approval and submit via EmaraTax." },
        ],
        deliverables: [
          "Year-end Profit & Loss and Balance Sheet statements",
          "Corporate Tax computation and adjustment workpapers",
          "Prepared annual Corporate Tax return and filing confirmation",
        ],
        complianceConsiderations:
          "Taxable persons with revenue exceeding AED 50,000,000 (or Qualifying Free Zone Persons regardless of revenue under applicable Ministerial Decisions) are subject to mandatory audited financial statements for Corporate Tax purposes—BOKURA organizes your books and coordinates cleanly with your external statutory auditor where required.",
        pricingFactors: [
          "Annual revenue and transaction count",
          "Whether books are already reconciled monthly or need full-year cleanup",
          "Mainland vs. Free Zone Qualifying Income documentation scope",
        ],
        faqs: [
          {
            q: "Do I have to file a Corporate Tax return if my profit is below AED 375,000?",
            a: "Yes. Every registered taxable person must file an annual Corporate Tax return even if taxable income falls within the 0% band (up to AED 375,000) or if the business elects Small Business Relief.",
          },
          {
            q: "What is the deadline for filing a Corporate Tax return in the UAE?",
            a: "Nine months from the end of the company's tax period (e.g., for a financial year ending 31 December, the deadline is 30 September of the following year).",
          },
        ],
        regulatoryRefs: [
          { label: "FTA — Corporate Tax Returns", url: "https://tax.gov.ae/en/taxes/corporate.tax.aspx" },
          { label: "Ministry of Finance — Decree-Law No. 47", url: "https://mof.gov.ae/corporate-tax/" },
        ],
      },
      ar: {
        name: "تقديم إقرارات ضريبة الشركات",
        shortDesc:
          "إغلاق الحسابات السنوية، وإعداد جداول الدخل الخاضع للضريبة، وتقييم تسهيلات الأعمال الصغيرة، وتجهيز الإقرار السنوي.",
        metaTitle: "خدمة تقديم إقرارات ضريبة الشركات في دبي | بوكورا",
        metaDescription:
          "إعداد وتقديم الإقرار الضريبي السنوي لضريبة الشركات في دبي والإمارات مع جداول التسوية الضريبية وتقييم تسهيلات الأعمال الصغيرة.",
        h1: "خدمات تقديم إقرارات ضريبة الشركات في دبي والإمارات",
        directAnswerQuestion: "كيف تستعد الشركات لتقديم إقرار ضريبة الشركات في الإمارات؟",
        directAnswer:
          "لتقديم إقرار ضريبة الشركات، تُغلق الشركة قوائمها المالية السنوية، وتُعدِّل الربح المحاسبي بالمصروفات غير القابلة للخصم أو الإعفاءات وفق المرسوم بقانون رقم 47 لسنة 2022 (أو تطبّق تسهيلات الأعمال الصغيرة عند استيفاء شروطها)، ثم تحتسب شريحتي 0% و9% وتقدم الإقرار خلال 9 أشهر من نهاية السنة المالية.",
        overview:
          "يبدأ الإقرار الضريبي الدقيق من دفاتر سنوية مطابقة. تربط بوكورا بين مسك الدفاتر الشهري وإعداد الاحتساب الضريبي السنوي مع توثيق كل تعديل بوضوح قبل موعد التقديم.",
        whoItIsFor: [
          "شركات البر الرئيسي ذات المسؤولية المحدودة التي تعد إقرارها السنوي بعد إغلاق السنة المالية",
          "شركات المناطق الحرة التي تقدم الإقرار السنوي وتوثّق الدخل المؤهل",
          "الشركات الصغيرة المؤهلة لاختيار تسهيلات الأعمال الصغيرة مع حفظ السجلات النظامية",
        ],
        problemsAddressed: [
          "تراكم القيود المحاسبية غير المغلقة حتى اقتراب موعد الإقرار",
          "صعوبة تحديد قابلية خصم مصروفات الضيافة (سقف 50%) أو الغرامات أو مسحوبات الملاك",
          "عدم جاهزية القوائم المالية المطلوبة لإعداد الإقرار",
        ],
        included: [
          "مراجعة إغلاق ميزان المراجعة السنوي وقيود الاستحقاق والإهلاك",
          "إعداد جدول الانتقال من الربح المحاسبي إلى الدخل الخاضع للضريبة",
          "مراجعة أهلية تسهيلات الأعمال الصغيرة والتحقق من حد الإيرادات",
          "إعداد مسودة إقرار ضريبة الشركات ومستندات العمل المساندة",
          "التنسيق لتقديم الإقرار قبل انتهاء مهلة الـ 9 أشهر",
        ],
        documentsRequired: [
          "شهادة تسجيل ضريبة الشركات وبيانات إمارات تاكس",
          "كشوف الحسابات البنكية وميزان المراجعة والأستاذ العام لكامل السنة",
          "تفصيل مصروفات الضيافة والتبرعات والغرامات ومعاملات الأطراف ذات العلاقة",
          "ملخص الرواتب وحركة الأصول الثابتة خلال السنة",
        ],
        processSteps: [
          { title: "1. مراجعة الإغلاق السنوي", detail: "نتأكد من مطابقة الإيرادات والمصروفات والأرصدة البنكية لـ 12 شهراً." },
          { title: "2. جدول التعديلات الضريبية", detail: "نعد تعديلات واضحة تفصل البنود القابلة للخصم عن غير القابلة للخصم." },
          { title: "3. احتساب الضريبة والتسهيلات", detail: "نقيّم تسهيلات الأعمال الصغيرة أو نحتسب الضريبة وفق شريحتي 0% و9%." },
          { title: "4. تجهيز الإقرار وتقديمه", detail: "تعتمد المسودة النهائية قبل تقديم الإقرار عبر إمارات تاكس." },
        ],
        deliverables: [
          "قائمة الأرباح والخسائر والميزانية العمومية السنوية",
          "أوراق عمل احتساب ضريبة الشركات والتعديلات",
          "نسخة الإقرار السنوي المقدم وتأكيد التقديم",
        ],
        complianceConsiderations:
          "تخضع الكيانات التي تتجاوز إيراداتها 50 مليون درهم (أو الأشخاص المؤهلون في المناطق الحرة وفق القرارات الوزارية المعمول بها) لشرط القوائم المالية المدققة، وتقوم بوكورا بتجهيز الدفاتر والتنسيق بسلاسة مع المدقق الخارجي المعتمد عند اللزوم.",
        pricingFactors: [
          "حجم الإيرادات السنوية وعدد المعاملات",
          "جاهزية الدفاتر الشهرية مقابل الحاجة لتسوية سنة كاملة",
          "متطلبات توثيق الدخل المؤهل لشركات المناطق الحرة",
        ],
        faqs: [
          {
            q: "هل يجب تقديم إقرار ضريبة الشركات إذا كان صافي الربح أقل من 375,000 درهم؟",
            a: "نعم، يجب على كل شخص مسجل خاضع للضريبة تقديم إقرار سنوي حتى لو كان دخله ضمن شريحة 0% أو اختار تسهيلات الأعمال الصغيرة.",
          },
          {
            q: "ما هو آخر موعد لتقديم إقرار ضريبة الشركات؟",
            a: "خلال 9 أشهر من نهاية الفترة الضريبية للشركة (مثلاً للسنة المنتهية في 31 ديسمبر يكون الموعد النهائي 30 سبتمبر من العام التالي).",
          },
        ],
        regulatoryRefs: [
          { label: "الهيئة الاتحادية للضرائب — ضريبة الشركات", url: "https://tax.gov.ae/ar/taxes/corporate.tax.aspx" },
          { label: "وزارة المالية الإماراتية", url: "https://mof.gov.ae/corporate-tax/" },
        ],
      },
    },
  },
];
