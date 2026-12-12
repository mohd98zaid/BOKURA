import type { ResourceDefinition } from "./types";

export const ALL_RESOURCES: ResourceDefinition[] = [
  {
    slug: "uae-vat-registration-guide",
    kind: "guide",
    status: "published",
    publishedAt: "2026-10-15",
    updatedAt: "2026-12-11",
    reviewedAt: "2026-12-11",
    relatedServiceSlugs: ["vat-filing-compliance", "accounting-bookkeeping"],
    content: {
      en: {
        title: "UAE VAT Registration & Filing Guide for Dubai Businesses",
        shortSummary:
          "Understand UAE mandatory vs. voluntary VAT thresholds, required EmaraTax documents, invoice rules, and the 28-day filing timeline.",
        metaTitle: "UAE VAT Registration & Filing Guide | BOKURA",
        metaDescription:
          "Practical guide to UAE VAT registration thresholds (AED 375,000 / AED 187,500), required documents, tax invoice fields, and EmaraTax return filing.",
        categoryLabel: "VAT Compliance Guide",
        readingTime: "6 min read",
        authorName: "BOKURA Accounting Editorial Team",
        reviewerName: "BOKURA Tax Compliance Review",
        directAnswerQuestion: "When must a UAE business register for VAT?",
        directAnswer:
          "A UAE resident business must register for VAT when its taxable supplies and imports exceed AED 375,000 over the previous 12 months or are expected to exceed AED 375,000 in the next 30 days. Voluntary registration is permitted once taxable supplies or taxable expenses exceed AED 187,500.",
        sections: [
          {
            heading: "Mandatory vs. Voluntary UAE VAT Thresholds",
            paragraphs: [
              "Tracking rolling 12-month taxable turnover from day one ensures your business applies for a Tax Registration Number (TRN) within the Federal Tax Authority (FTA) statutory window.",
            ],
            table: {
              headers: ["Registration Type", "Threshold (AED)", "When It Applies"],
              rows: [
                ["Mandatory Registration", "AED 375,000", "Taxable supplies + imports exceeded AED 375,000 in past 12 months or expected in next 30 days"],
                ["Voluntary Registration", "AED 187,500", "Taxable supplies, imports, or taxable expenses exceeded AED 187,500 in past 12 months or expected in next 30 days"],
                ["Standard UAE VAT Rate", "5%", "Applies to most domestic goods and commercial services unless specifically zero-rated or exempt"],
              ],
            },
          },
          {
            heading: "Documents Needed for EmaraTax VAT Registration",
            paragraphs: [
              "Preparing verified corporate and banking records avoids EmaraTax review delays:",
            ],
            bullets: [
              "Valid UAE Trade License and Certificate of Incorporation / MOA",
              "Passport and Emirates ID of the business owner(s) and authorized signatory",
              "Monthly turnover declaration signed on company letterhead covering the past 12 months",
              "Company bank account IBAN letter and customs registration code (if importing/exporting)",
              "Tenancy contract (Ejari) and sample customer/supplier contracts or invoices",
            ],
          },
          {
            heading: "How Periodic VAT Returns Work",
            paragraphs: [
              "Once registered, the FTA assigns a monthly or quarterly tax period. Form VAT 201 and any net VAT payable must generally be submitted and paid within 28 days after the tax period closes.",
            ],
            orderedSteps: [
              "Verify every sales and supplier tax invoice displays valid TRNs and correct VAT breakdowns.",
              "Reconcile output VAT, recoverable input VAT, and customs reverse-charge entries against your accounting trial balance.",
              "Exclude blocked input VAT items (such as non-recoverable entertainment or certain motor vehicle costs).",
              "Submit Form VAT 201 via EmaraTax and archive all supporting records for at least 5 years.",
            ],
          },
        ],
        faqs: [
          {
            q: "Can a startup register for VAT before reaching AED 375,000?",
            a: "Yes, if taxable supplies or taxable setup/operating expenses exceed AED 187,500, the business can apply for voluntary VAT registration subject to FTA review.",
          },
          {
            q: "How long must UAE VAT records be retained?",
            a: "Under UAE Tax Procedures and VAT legislation, businesses must generally retain VAT books, tax invoices, and customs records for 5 years (or longer for real estate assets).",
          },
        ],
        regulatoryRefs: [
          { label: "FTA — VAT Registration & Returns", url: "https://tax.gov.ae/en/taxes/Vat.aspx" },
          { label: "Official UAE Portal — Value Added Tax", url: "https://u.ae/en/information-and-services/finance-and-investment/taxation/value-added-tax-vat" },
        ],
        disclaimer:
          "Educational overview based on published UAE Federal Tax Authority guidance. Confirm applicability to your specific transactions with a qualified tax advisor before acting.",
      },
      ar: {
        title: "دليل التسجيل وتقديم إقرارات ضريبة القيمة المضافة في الإمارات",
        shortSummary:
          "تعرّف على حدود التسجيل الإلزامي والاختياري لضريبة القيمة المضافة في الإمارات، والمستندات المطلوبة في إمارات تاكس، ومواعيد التقديم.",
        metaTitle: "دليل ضريبة القيمة المضافة في الإمارات | بوكورا",
        metaDescription:
          "دليل عملي لحدود التسجيل في ضريبة القيمة المضافة في الإمارات (375,000 و187,500 درهم)، والمستندات المطلوبة، وتجهيز إقرار VAT 201.",
        categoryLabel: "دليل ضريبة القيمة المضافة",
        readingTime: "6 دقائق قراءة",
        authorName: "فريق التحرير المحاسبي — بوكورا",
        reviewerName: "مراجعة الامتثال الضريبي — بوكورا",
        directAnswerQuestion: "متى يجب على الشركة في الإمارات التسجيل في ضريبة القيمة المضافة؟",
        directAnswer:
          "يجب على الأعمال المقيمة في الإمارات التسجيل في ضريبة القيمة المضافة عندما تتجاوز توريداتها ووارداتها الخاضعة للضريبة 375,000 درهم خلال الـ 12 شهراً الماضية أو يُتوقع تجاوزها خلال الـ 30 يوماً القادمة، بينما يتاح التسجيل الاختياري عند تجاوز 187,500 درهم.",
        sections: [
          {
            heading: "حدود التسجيل الإلزامي والاختياري في الإمارات",
            paragraphs: [
              "تساعد متابعة الإيرادات التراكمية لآخر 12 شهراً منذ بداية النشاط على التقدم بطلب الرقم الضريبي (TRN) ضمن المهلة النظامية للهيئة الاتحادية للضرائب.",
            ],
            table: {
              headers: ["نوع التسجيل", "الحد بالدرهم الإماراتي", "شروط التطبيق"],
              rows: [
                ["التسجيل الإلزامي", "375,000 درهم", "تجاوز التوريدات والواردات الخاضعة للضريبة هذا الحد خلال 12 شهراً سابقة أو 30 يوماً قادمة"],
                ["التسجيل الاختياري", "187,500 درهم", "تجاوز التوريدات أو المصروفات الخاضعة للضريبة هذا الحد خلال 12 شهراً سابقة أو 30 يوماً قادمة"],
                ["النسبة الأساسية للضريبة", "5%", "تُطبَّق على معظم السلع والخدمات المحلية ما لم تكن خاضعة لنسبة الصفر أو معفاة"],
              ],
            },
          },
          {
            heading: "المستندات المطلوبة للتسجيل في إمارات تاكس",
            paragraphs: ["تجهيز مستندات واضحة يسرّع مراجعة الطلب عبر بوابة إمارات تاكس:"],
            bullets: [
              "الرخصة التجارية السارية وعقد التأسيس / شهادة التسجيل",
              "جواز السفر والهوية الإماراتية للمالكين والمفوض بالتوقيع",
              "بيان الإيرادات الشهرية لآخر 12 شهراً موقعاً ومختوماً على ورق الشركة",
              "خطاب رقم الآيبان البنكي للشركة والرمز الجمركي (في حال الاستيراد والتصدير)",
              "عقد الإيجار (إيجاري) ونماذج من العقود أو الفواتير",
            ],
          },
          {
            heading: "خطوات إعداد الإقرار الدوري (VAT 201)",
            paragraphs: [
              "بعد التسجيل تُحدد الهيئة فترة ضريبية شهرية أو ربع سنوية، ويستحق تقديم الإقرار وسداد صافي الضريبة خلال 28 يوماً من نهاية الفترة.",
            ],
            orderedSteps: [
              "التأكد من تضمن جميع الفواتير الضريبية للأرقام الضريبية وتفصيل الضريبة بشكل صحيح.",
              "مطابقة ضريبة المخرجات والمدخلات القابلة للاسترداد وقيود الاستيراد العكسي مع ميزان المراجعة.",
              "استبعاد ضريبة المدخلات غير القابلة للاسترداد وفق اللوائح المعمول بها.",
              "تقديم إقرار VAT 201 عبر إمارات تاكس وحفظ السجلات لمدة 5 سنوات على الأقل.",
            ],
          },
        ],
        faqs: [
          {
            q: "هل يمكن للشركة الناشئة التسجيل قبل بلوغ إيرادات 375,000 درهم؟",
            a: "نعم، إذا تجاوزت التوريدات أو المصروفات الخاضعة للضريبة 187,500 درهم يمكن التقدم للتسجيل الاختياري وفق ضوابط الهيئة.",
          },
          {
            q: "ما مدة حفظ سجلات ضريبة القيمة المضافة في الإمارات؟",
            a: "تلتزم المنشآت بحفظ الدفاتر والفواتير الضريبية والبيانات الجمركية لمدة 5 سنوات في الحالات الاعتيادية (أو مدد أطول للعقارات).",
          },
        ],
        regulatoryRefs: [
          { label: "الهيئة الاتحادية للضرائب — ضريبة القيمة المضافة", url: "https://tax.gov.ae/ar/taxes/Vat.aspx" },
          { label: "البوابة الرسمية لحكومة الإمارات", url: "https://u.ae/ar-ae/information-and-services/finance-and-investment/taxation/value-added-tax-vat" },
        ],
        disclaimer:
          "محتوى تثقيفي يستند إلى الإرشادات المنشورة من الهيئة الاتحادية للضرائب، ولا يُغني عن مراجعة وضع معاملاتك الخاصة مع مستشار مختص.",
      },
    },
  },
  {
    slug: "uae-corporate-tax-overview",
    kind: "guide",
    status: "published",
    publishedAt: "2026-10-20",
    updatedAt: "2026-12-11",
    reviewedAt: "2026-12-11",
    relatedServiceSlugs: ["corporate-tax", "corporate-tax-registration", "corporate-tax-filing"],
    content: {
      en: {
        title: "UAE Corporate Tax Overview: Rates, Deadlines & Record-Keeping",
        shortSummary:
          "Key rules of Federal Decree-Law No. 47 of 2022: 0% and 9% bands, Small Business Relief, Free Zone rules, and 9-month filing timelines.",
        metaTitle: "UAE Corporate Tax Overview & Checklist | BOKURA",
        metaDescription:
          "Clear summary of UAE Corporate Tax under Decree-Law No. 47 of 2022: 0% vs 9% rates, registration, Small Business Relief, Free Zone requirements, and 9-month filing.",
        categoryLabel: "Corporate Tax Guide",
        readingTime: "7 min read",
        authorName: "BOKURA Accounting Editorial Team",
        reviewerName: "BOKURA Tax Compliance Review",
        directAnswerQuestion: "What are the UAE Corporate Tax rates and filing deadlines?",
        directAnswer:
          "UAE Corporate Tax is charged at 0% on taxable income up to AED 375,000 and 9% on taxable income exceeding AED 375,000. Taxable entities must register via EmaraTax within FTA timelines and file their annual Corporate Tax return within 9 months from the end of each financial year.",
        sections: [
          {
            heading: "UAE Corporate Tax Rates & Key Thresholds",
            paragraphs: [
              "Corporate Tax under Federal Decree-Law No. 47 of 2022 applies across all UAE Emirates for financial years starting on or after 1 June 2023.",
            ],
            table: {
              headers: ["Category", "Rule / Threshold", "Notes"],
              rows: [
                ["Standard 0% Band", "Up to AED 375,000 taxable income", "Applies to resident taxable persons"],
                ["Standard 9% Band", "Taxable income above AED 375,000", "Computed after allowable tax adjustments"],
                ["Small Business Relief", "Revenue <= AED 3,000,000", "Available for eligible periods ending on or before 31 Dec 2026 (requires election & filing)"],
                ["Qualifying Free Zone Person", "0% on Qualifying Income", "Requires meeting qualifying conditions, substance, and audited financial statements"],
              ],
            },
          },
          {
            heading: "Accounting Profit vs. Taxable Income",
            paragraphs: [
              "Your accounting net profit on the Profit & Loss statement is the starting point, not necessarily your final taxable income. Adjustments commonly include:",
            ],
            bullets: [
              "Client entertainment expenses (generally 50% deductible)",
              "Administrative fines and penalties (non-deductible)",
              "Interest deduction limitation rules where applicable",
              "Exempt income (such as qualifying dividends or participation exemptions)",
            ],
          },
          {
            heading: "Record-Keeping Requirements",
            paragraphs: [
              "All taxable persons—including entities applying Small Business Relief—must retain financial statements, ledgers, invoices, and calculation workpapers for 7 years following the end of the relevant tax period.",
            ],
          },
        ],
        faqs: [
          {
            q: "Does Small Business Relief exempt a company from registering?",
            a: "No. Businesses must still register for Corporate Tax and file an annual tax return electing Small Business Relief within the 9-month deadline.",
          },
        ],
        regulatoryRefs: [
          { label: "Ministry of Finance — UAE Corporate Tax", url: "https://mof.gov.ae/corporate-tax/" },
          { label: "FTA — Corporate Tax Guides", url: "https://tax.gov.ae/en/taxes/corporate.tax.aspx" },
        ],
        disclaimer:
          "Summary for general business awareness based on UAE Ministry of Finance and FTA publications. Specific elections and Free Zone eligibility require individual review.",
      },
      ar: {
        title: "نظرة شاملة على ضريبة الشركات في الإمارات: النسب والمواعيد والسجلات",
        shortSummary:
          "ملخص قواعد المرسوم بقانون اتحادي رقم 47 لسنة 2022: شرائح 0% و9%، تسهيلات الأعمال الصغيرة، المناطق الحرة، ومهلة الـ 9 أشهر.",
        metaTitle: "نظرة شاملة على ضريبة الشركات في الإمارات | بوكورا",
        metaDescription:
          "ملخص واضح لضريبة الشركات في الإمارات وفق المرسوم بقانون رقم 47 لسنة 2022: نسب 0% و9%، التسجيل، تسهيلات الأعمال الصغيرة، وحفظ السجلات.",
        categoryLabel: "دليل ضريبة الشركات",
        readingTime: "7 دقائق قراءة",
        authorName: "فريق التحرير المحاسبي — بوكورا",
        reviewerName: "مراجعة الامتثال الضريبي — بوكورا",
        directAnswerQuestion: "ما نسب ضريبة الشركات ومواعيد تقديم الإقرار في الإمارات؟",
        directAnswer:
          "تُفرض ضريبة الشركات في الإمارات بنسبة 0% على الدخل الخاضع للضريبة حتى 375,000 درهم، وبنسبة 9% على ما يتجاوز 375,000 درهم. وتلتزم الكيانات بالتسجيل عبر إمارات تاكس وتقديم الإقرار السنوي خلال 9 أشهر من نهاية السنة المالية.",
        sections: [
          {
            heading: "نسب ضريبة الشركات والحدود الأساسية",
            paragraphs: [
              "تسري ضريبة الشركات بموجب المرسوم بقانون اتحادي رقم 47 لسنة 2022 على السنوات المالية التي تبدأ في أو بعد 1 يونيو 2023 في جميع إمارات الدولة.",
            ],
            table: {
              headers: ["الفئة", "النسبة / الحد", "ملاحظات"],
              rows: [
                ["الشريحة الصفرية", "حتى 375,000 درهم دخل خاضع للضريبة", "تطبق على الشخص المقيم الخاضع للضريبة"],
                ["الشريحة الأساسية", "9% على ما يتجاوز 375,000 درهم", "تُحتسب بعد التعديلات الضريبية النظامية"],
                ["تسهيلات الأعمال الصغيرة", "إيرادات <= 3,000,000 درهم", "للفترات المنتهية حتى 31 ديسمبر 2026 مع استمرار التزام التسجيل والإقرار"],
                ["الشخص المؤهل في المنطقة الحرة", "0% على الدخل المؤهل", "يتطلب استيفاء شروط التأهيل والنشاط الفعلي والقوائم المدققة"],
              ],
            },
          },
          {
            heading: "الربح المحاسبي مقابل الدخل الخاضع للضريبة",
            paragraphs: [
              "يمثل صافي الربح المحاسبي نقطة البداية للاحتساب الضريبي ثم تُجرى تعديلات تشمل عادةً:",
            ],
            bullets: [
              "مصاريف الترفيه والضيافة للعملاء (تخضع عادةً لسقف خصم 50%)",
              "الغرامات والعقوبات الإدارية (غير قابلة للخصم)",
              "قواعد تحديد خصم الفوائد التمويلية عند انطباقها",
              "الدخل المعفى مثل توزيعات الأرباح المؤهلة",
            ],
          },
          {
            heading: "الالتزام بحفظ السجلات",
            paragraphs: [
              "يجب على جميع الأشخاص الخاضعين للضريبة — بمن فيهم المستفيدون من تسهيلات الأعمال الصغيرة — الاحتفاظ بالقوائم المالية والدفاتر والفواتير وأوراق العمل لمدة 7 سنوات بعد نهاية الفترة الضريبية.",
            ],
          },
        ],
        faqs: [
          {
            q: "هل تعفي تسهيلات الأعمال الصغيرة الشركة من التسجيل أو تقديم الإقرار؟",
            a: "لا، يظل التسجيل وتقديم الإقرار السنوي اختيارياً للتسهيلات إلزامياً ضمن مهلة الـ 9 أشهر.",
          },
        ],
        regulatoryRefs: [
          { label: "وزارة المالية الإماراتية — ضريبة الشركات", url: "https://mof.gov.ae/corporate-tax/" },
          { label: "الهيئة الاتحادية للضرائب — ضريبة الشركات", url: "https://tax.gov.ae/ar/taxes/corporate.tax.aspx" },
        ],
        disclaimer:
          "ملخص إرشادي عام مستند إلى منشورات وزارة المالية والهيئة الاتحادية للضرائب، ويتطلب تقييم أهلية الإعفاءات مراجعة حالة كل شركة.",
      },
    },
  },
  {
    slug: "monthly-bookkeeping-checklist",
    kind: "checklist",
    status: "published",
    publishedAt: "2026-10-25",
    updatedAt: "2026-12-11",
    reviewedAt: "2026-12-11",
    relatedServiceSlugs: ["accounting-bookkeeping", "financial-reporting"],
    content: {
      en: {
        title: "Monthly Bookkeeping Checklist for Dubai & UAE Businesses",
        shortSummary:
          "A practical month-end closing checklist covering bank reconciliations, tax invoices, payroll accruals, and management reviews.",
        metaTitle: "Monthly Bookkeeping Checklist (UAE) | BOKURA",
        metaDescription:
          "Follow this monthly bookkeeping checklist for UAE businesses to keep bank accounts reconciled, VAT invoices verified, and financial statements accurate.",
        categoryLabel: "Practical Checklist",
        readingTime: "5 min read",
        authorName: "BOKURA Accounting Editorial Team",
        reviewerName: "BOKURA Bookkeeping Operations",
        directAnswerQuestion: "What steps belong in a monthly bookkeeping close in the UAE?",
        directAnswer:
          "A complete UAE monthly bookkeeping close verifies all sales and supplier tax invoices, reconciles every bank, card, and cash account to zero discrepancy, posts payroll and gratuity accruals, reviews aged receivables/payables, and produces a reviewed Profit & Loss and Balance Sheet by the 10th of the next month.",
        sections: [
          {
            heading: "Why Monthly Closes Prevent Tax & Cash Surprises",
            paragraphs: [
              "Leaving bookkeeping until the end of a VAT quarter or financial year leads to missing receipts, forgotten supplier terms, and inaccurate cash balances. Running a repeatable monthly close keeps your books continuously decision-ready.",
            ],
          },
        ],
        checklistItems: [
          "Collect and upload all bank, corporate card, and payment-gateway statements",
          "Reconcile every bank and petty cash balance to actual closing statement balances",
          "Verify all sales invoices, credit notes, and POS Z-reports are recorded",
          "Confirm supplier tax invoices show valid supplier TRNs and correct VAT amounts",
          "Review aged customer receivables and send follow-up reminders on overdue invoices",
          "Verify aged supplier payables and reconcile key vendor statements",
          "Post monthly WPS payroll register, leave accruals, and gratuity provisions",
          "Record monthly amortization of prepaid rent (Ejari), insurance, and fixed-asset depreciation",
          "Review Profit & Loss, Balance Sheet, and Cash Flow trends for anomalies",
          "Archive digital copies of all supporting invoices in an organized monthly folder",
        ],
        faqs: [
          {
            q: "When should the monthly bookkeeping close be completed?",
            a: "Most UAE SMEs target closing the prior month within 7 to 12 business days once bank statements and supplier bills are collected.",
          },
        ],
        regulatoryRefs: [
          { label: "UAE Federal Tax Authority", url: "https://tax.gov.ae/" },
        ],
        disclaimer:
          "Practical operational checklist designed for SME bookkeeping workflows in the UAE.",
      },
      ar: {
        title: "قائمة التحقق الشهرية لمسك الدفاتر للشركات في دبي والإمارات",
        shortSummary:
          "قائمة عملية لإغلاق الحسابات شهرياً تشمل التسويات البنكية، مراجعة الفواتير الضريبية، مخصصات الرواتب، ومراجعة القوائم المالية.",
        metaTitle: "قائمة التحقق الشهرية لمسك الدفاتر في الإمارات | بوكورا",
        metaDescription:
          "اتبع قائمة الإغلاق المحاسبي الشهري للشركات في الإمارات للحفاظ على مطابقة البنوك وصحة الفواتير الضريبية ودقة القوائم المالية.",
        categoryLabel: "قائمة تحقق عملية",
        readingTime: "5 دقائق قراءة",
        authorName: "فريق التحرير المحاسبي — بوكورا",
        reviewerName: "مراجعة عمليات مسك الدفاتر — بوكورا",
        directAnswerQuestion: "ما الخطوات الأساسية في الإغلاق المحاسبي الشهري في الإمارات؟",
        directAnswer:
          "يشمل الإغلاق المحاسبي الشهري في الإمارات مطابقة جميع فواتير المبيعات والمشتريات، وتسوية كافة الحسابات البنكية والصناديق النقدية، وترحيل قيود الرواتب ومخصصات نهاية الخدمة، ومراجعة أعمار الذمم، وإصدار قوائم الأرباح والخسائر والميزانية العمومية خلال الأيام العشرة الأولى من الشهر التالي.",
        sections: [
          {
            heading: "أهمية الإغلاق الشهري المنتظم",
            paragraphs: [
              "يؤدي تأجيل تسجيل القيود حتى نهاية الربع الضريبي أو السنة المالية إلى ضياع الفواتير وصعوبة تفسير الحركات البنكية، بينما يضمن الإغلاق الشهري المنتظم جاهزية أرقامك في أي وقت.",
            ],
          },
        ],
        checklistItems: [
          "جمع كشوف الحسابات البنكية والبطاقات وبوابات الدفع للشهر المنتهي",
          "إجراء التسوية البنكية ومطابقة العهد النقدية مع الأرصدة الفعلية",
          "التأكد من تسجيل جميع فواتير المبيعات وإشعارات الدائن وتقارير نقاط البيع",
          "التحقق من استيفاء فواتير الموردين للرقم الضريبي وتفصيل ضريبة القيمة المضافة",
          "مراجعة تقادم ذمم العملاء ومتابعة الفواتير المتأخرة",
          "مطابقة كشوف أرصدة الموردين الرئيسيين",
          "ترحيل قيود الرواتب الشهرية ومخصصات الإجازات ومكافأة نهاية الخدمة",
          "تسجيل استهلاك الإيجارات المدفوعة مقدماً والتأمين وإهلاك الأصول الثابتة",
          "مراجعة قائمة الدخل والميزانية العمومية لرصد أي انحرافات غير معتادة",
          "أرشفة النسخ الرقمية للفواتير والمستندات في مجلد شهري منظم",
        ],
        faqs: [
          {
            q: "متى يفضل إتمام الإغلاق المحاسبي الشهري؟",
            a: "تستهدف معظم الشركات إتمام إغلاق الشهر السابق خلال 7 إلى 12 يوم عمل بعد صدور الكشوف البنكية وفواتير الموردين.",
          },
        ],
        regulatoryRefs: [
          { label: "الهيئة الاتحادية للضرائب", url: "https://tax.gov.ae/" },
        ],
        disclaimer: "قائمة إرشادية عملية لتنظيم عمليات مسك الدفاتر للشركات في الإمارات.",
      },
    },
  },
  {
    slug: "uae-wps-payroll-guide",
    kind: "guide",
    status: "published",
    publishedAt: "2026-11-01",
    updatedAt: "2026-12-11",
    reviewedAt: "2026-12-11",
    relatedServiceSlugs: ["payroll-wps", "accounting-bookkeeping"],
    content: {
      en: {
        title: "UAE Wages Protection System (WPS) Payroll Explained",
        shortSummary:
          "How WPS works for UAE employers, SIF file requirements, monthly payroll schedules, and leave & gratuity accounting.",
        metaTitle: "UAE WPS Payroll Guide for Employers | BOKURA",
        metaDescription:
          "Understand the UAE Wages Protection System (WPS), SIF file preparation, payment timelines, and payroll accounting records for Dubai employers.",
        categoryLabel: "Payroll & Compliance Guide",
        readingTime: "5 min read",
        authorName: "BOKURA Accounting Editorial Team",
        reviewerName: "BOKURA Payroll Operations Review",
        directAnswerQuestion: "How does the UAE Wages Protection System (WPS) work?",
        directAnswer:
          "The UAE Wages Protection System (WPS) is an electronic salary transfer system supervised by MoHRE and the Central Bank of the UAE. Registered employers submit a standardized Salary Information File (SIF) to an authorized bank or exchange house so employee wages are paid electronically and verified on record.",
        sections: [
          {
            heading: "Key Elements of WPS Payroll Compliance",
            paragraphs: [
              "Maintaining synchronized HR records and accounting ledgers prevents bank SIF rejections and end-of-service calculation surprises.",
            ],
            bullets: [
              "Accurate 14-digit MoHRE Labour Card / Person IDs and IBANs for each employee",
              "Clear split between Fixed Salary (basic + regular allowances) and Variable Pay (overtime, bonuses, deductions)",
              "Timely monthly transfer in line with MoHRE deadlines",
              "Monthly accounting entries for gross payroll and UAE Labour Law end-of-service gratuity provisions",
            ],
          },
        ],
        faqs: [
          {
            q: "What is a SIF file in UAE payroll?",
            a: "SIF stands for Salary Information File—the standardized structured file employers submit to their UAE bank or exchange house to execute WPS salary transfers.",
          },
        ],
        regulatoryRefs: [
          { label: "MoHRE — Official Portal", url: "https://www.mohre.gov.ae/" },
          { label: "Official UAE Portal — WPS", url: "https://u.ae/en/information-and-services/jobs/employment-in-the-private-sector/wages-protection-system-wps" },
        ],
        disclaimer:
          "General informational summary referencing MoHRE and UAE Government Portal guidance. Verify entity-specific WPS applicability with MoHRE or your licensing authority.",
      },
      ar: {
        title: "شرح نظام حماية الأجور (WPS) وإدارة الرواتب في الإمارات",
        shortSummary:
          "كيف يعمل نظام حماية الأجور لأصحاب العمل في الإمارات، متطلبات ملف SIF، وجداول الرواتب ومخصصات نهاية الخدمة.",
        metaTitle: "دليل نظام حماية الأجور (WPS) في الإمارات | بوكورا",
        metaDescription:
          "تعرّف على آلية نظام حماية الأجور (WPS) في الإمارات، وإعداد ملف معلومات الأجور (SIF)، والقيود المحاسبية للرواتب ومكافأة نهاية الخدمة.",
        categoryLabel: "دليل الرواتب والامتثال",
        readingTime: "5 دقائق قراءة",
        authorName: "فريق التحرير المحاسبي — بوكورا",
        reviewerName: "مراجعة عمليات الرواتب — بوكورا",
        directAnswerQuestion: "كيف يعمل نظام حماية الأجور (WPS) في دولة الإمارات؟",
        directAnswer:
          "نظام حماية الأجور (WPS) هو نظام إلكتروني لتحويل الرواتب تشرف عليه وزارة الموارد البشرية والتوطين والمصرف المركزي، حيث يرفع صاحب العمل ملف معلومات الأجور (SIF) عبر بنك أو صرافة معتمدة لتحويل الرواتب إلكترونياً وتوثيق السداد في المواعيد النظامية.",
        sections: [
          {
            heading: "عناصر رئيسية للالتزام في الرواتب",
            paragraphs: [
              "يسهم توافق سجلات الموارد البشرية مع الدفاتر المحاسبية في تفادي رفض ملفات البنك وضمان دقة مخصصات نهاية الخدمة.",
            ],
            bullets: [
              "صحة أرقام الأشخاص المكونة من 14 خانة وأرقام الآيبان لكل موظف",
              "فصل الراتب الثابت (الأساسي والبدلات الثابتة) عن المتغيرات (الإضافي والمكافآت والخصومات)",
              "التحويل الشهري في المواعيد المعتمدة لدى وزارة الموارد البشرية والتوطين",
              "تسجيل قيود الرواتب ومخصصات الإجازات ومكافأة نهاية الخدمة شهرياً في الدفاتر",
            ],
          },
        ],
        faqs: [
          {
            q: "ما هو ملف SIF في رواتب الإمارات؟",
            a: "هو ملف معلومات الأجور القياسي (Salary Information File) الذي يُرفع للبنك أو شركة الصرافة لتنفيذ تحويلات نظام حماية الأجور.",
          },
        ],
        regulatoryRefs: [
          { label: "وزارة الموارد البشرية والتوطين", url: "https://www.mohre.gov.ae/" },
          { label: "البوابة الرسمية — نظام حماية الأجور", url: "https://u.ae/ar-ae/information-and-services/jobs/employment-in-the-private-sector/wages-protection-system-wps" },
        ],
        disclaimer:
          "ملخص تثقيفي عام يستند إلى إرشادات وزارة الموارد البشرية والتوطين، ويُنصح بالتحقق من القواعد الخاصة بجهة ترخيص شركتك.",
      },
    },
  },
  {
    slug: "uae-vat-calculator",
    kind: "tool",
    status: "published",
    publishedAt: "2026-11-15",
    updatedAt: "2026-12-11",
    reviewedAt: "2026-12-11",
    relatedServiceSlugs: ["vat-filing-compliance", "accounting-bookkeeping"],
    content: {
      en: {
        title: "UAE VAT & Tax Threshold Calculator (Standard 5%, Exempt & 375k Rules)",
        shortSummary:
          "Calculate 5% standard VAT, 0% zero-rated, Exempt, Out-of-Scope, Reverse Charge (RCM), fixed pre-tax discounts, and UAE 375k VAT & Corporate Tax thresholds.",
        metaTitle: "UAE VAT & Exempt Supply Calculator (FTA Rules & 375k Thresholds) | BOKURA",
        metaDescription:
          "Calculate UAE 5% VAT, Exempt, Zero-Rated, Out-of-Scope, Reverse Charge (RCM), fixed discounts, AED 187.5k/375k registration thresholds, and 0%/9% Corporate Tax.",
        categoryLabel: "Interactive Tool",
        readingTime: "Interactive workbench",
        authorName: "BOKURA Accounting Editorial Team",
        reviewerName: "BOKURA Tax Compliance Review",
        directAnswerQuestion: "How do UAE VAT treatments and threshold limits apply?",
        directAnswer:
          "Standard-rated supplies carry 5% VAT (computed after fixed pre-tax discounts). Zero-rated supplies carry 0% VAT with recoverable input VAT, whereas Exempt and Out-of-Scope supplies charge 0% VAT and block input tax recovery. Under UAE VAT rules, voluntary registration starts at AED 187,500 and mandatory registration at AED 375,000; separately, Corporate Tax charges 0% on profits up to AED 375,000 and 9% only on taxable profits above AED 375,000.",
        sections: [
          {
            heading: "UAE VAT Categories & Input Tax Recovery",
            paragraphs: [
              "Choosing the right tax code affects both invoicing format and whether your company can reclaim VAT paid on business expenses.",
            ],
            table: {
              headers: ["Treatment", "Rate", "Input VAT Recovery", "FTA Registration Count"],
              rows: [
                ["Standard Rate", "5%", "Recoverable", "Counts toward 187.5k / 375k"],
                ["Zero-Rated", "0%", "Recoverable", "Counts toward 187.5k / 375k"],
                ["Exempt Supply", "No VAT", "Not Recoverable", "Excluded from threshold"],
                ["Reverse Charge (RCM)", "5% Self-Accounted", "Recoverable (if taxable)", "Full Tax Invoice required (Art. 59)"],
                ["Out of Scope", "No UAE VAT", "N/A", "Excluded from threshold"],
              ],
            },
          },
          {
            heading: "Fixed Thresholds & After-Limit Tax Rules",
            paragraphs: [
              "Once registered for VAT, 5% applies from the first dirham on standard-rated supplies—there is no invoice-level tax-free allowance, though Simplified Tax Invoices are generally permitted up to AED 10,000 except under Reverse Charge (Article 59(5)). By contrast, UAE Corporate Tax charges 0% on the first AED 375,000 of taxable profit and 9% only on profits exceeding AED 375,000.",
            ],
          },
        ],
        faqs: [
          {
            q: "What is the difference between Zero-Rated (0%) and Exempt VAT in the UAE?",
            a: "Both charge 0 AED to the customer on the sales invoice, but Zero-Rated supplies (such as exports outside the GCC) count toward VAT registration thresholds and allow your business to recover Input VAT on related expenses, whereas Exempt supplies (such as residential leases or bare land) bar input VAT recovery.",
          },
          {
            q: "Does UAE tax only apply after AED 375,000?",
            a: "For Corporate Tax, yes: resident businesses pay 0% on the first AED 375,000 of taxable profit and 9% only on taxable profit above AED 375,000 (or 0% if electing Small Business Relief under AED 3M revenue). For VAT, AED 375,000 is the mandatory turnover threshold to register—once VAT-registered, 5% applies to every taxable dirham.",
          },
        ],
        regulatoryRefs: [
          { label: "FTA — UAE VAT Legislation & Rates", url: "https://tax.gov.ae/en/taxes/Vat.aspx" },
          { label: "Ministry of Finance — Corporate Tax", url: "https://mof.gov.ae/corporate-tax/" },
        ],
        disclaimer:
          "Estimation workbench based on published FTA VAT and MoF Corporate Tax thresholds. Consult an advisor to confirm tax classification, QFZP qualification, or partial exemption apportionment for your specific transactions.",
      },
      ar: {
        title: "حاسبة ضريبة القيمة المضافة والإعفاءات وحدود الـ 375 ألف في الإمارات",
        shortSummary:
          "احسب النسبة الأساسية 5%، الصفرية 0%، التوريدات المعفاة، خارج النطاق، الاحتساب العكسي RCM، الخصومات الثابتة، وحدود تسجيل ضريبة القيمة المضافة وضريبة الشركات.",
        metaTitle: "حاسبة ضريبة القيمة المضافة والمعفى وضريبة الشركات | بوكورا",
        metaDescription:
          "حاسبة متكاملة لضريبة 5% والإعفاءات والاحتساب العكسي والخصومات الثابتة وحدود التسجيل 187.5 و375 ألف د.إ وشريحة ضريبة الشركات 0% و9% في الإمارات.",
        categoryLabel: "أداة تفاعلية",
        readingTime: "منصة حسابية",
        authorName: "فريق التحرير المحاسبي — بوكورا",
        reviewerName: "مراجعة الامتثال الضريبي — بوكورا",
        directAnswerQuestion: "كيف تُطبق الإعفاءات والحدود الضريبية في الإمارات؟",
        directAnswer:
          "تُحتسب ضريبة 5% على التوريدات الخاضعة بعد طرح الخصم الثابت قبل الضريبة. التوريدات الصفرية (0%) تُمكنك من استرداد ضريبة المدخلات، بينما التوريدات المعفاة وخارج النطاق لا تُفرض عليها ضريبة ولا يُسترد فيها رصيد المدخلات للمعفى. يبدأ التسجيل الاختياري لضريبة القيمة المضافة عند 187,500 د.إ والإلزامي فوق 375,000 د.إ، بينما تُطبق ضريبة الشركات بنسبة 0% حتى 375,000 د.إ و9% على ما زاد عن ذلك.",
        sections: [
          {
            heading: "الفرق بين الخاضع 5% والصفري 0% والمعفى والاحتساب العكسي",
            paragraphs: [
              "تصنيف التوريد يحدد إمكانية استرداد ضريبة المدخلات على مصروفات شركتك وطريقة إصدار الفاتورة الضريبية وفق نظام الهيئة الاتحادية للضرائب.",
            ],
            table: {
              headers: ["التصنيف الضريبي", "النسبة", "استرداد المدخلات", "الاحتساب في حد التسجيل"],
              rows: [
                ["النسبة الأساسية", "5%", "قابل للاسترداد", "يدخل في حد 187.5 / 375 ألف"],
                ["نسبة الصفر", "0%", "قابل للاسترداد", "يدخل في حد 187.5 / 375 ألف"],
                ["توريد معفى", "لا ضريبة", "غير قابل للاسترداد", "يُستبعد من حد التسجيل"],
                ["الاحتساب العكسي (RCM)", "5% بالإقرار", "قابل للاسترداد للمسجل", "فاتورة ضريبية كاملة إلزامية"],
                ["خارج النطاق", "لا ضريبة", "غير خاضع للنظام", "يُستبعد من حد التسجيل"],
              ],
            },
          },
          {
            heading: "الحدود المالية وتطبيق الضريبة بعد حد الـ 375,000 درهم",
            paragraphs: [
              "بمجرد التسجيل في ضريبة القيمة المضافة، تسري نسبة 5% من أول درهم دون حد إعفاء للفاتورة الواحدة، مع جواز الفاتورة الضريبية المبسطة حتى 10,000 د.إ باستثناء الاحتساب العكسي. أما في ضريبة الشركات، فتُفرض نسبة 0% على أول 375,000 د.إ من صافي الربح الخاضع للضريبة، ونسبة 9% فقط على الأرباح التي تتجاوز 375,000 د.إ.",
            ],
          },
        ],
        faqs: [
          {
            q: "ما الفرق بين التوريد المعفى والتوريد الخاضع لنسبة الصفر؟",
            a: "كلاهما لا يُحمّل العميل ضريبة على الفاتورة، لكن التوريد الخاضع لنسبة الصفر يسمح للشركة باسترداد ضريبة المدخلات على مشترياتها ويدخل في حد التسجيل، بينما التوريد المعفى يمنع استرداد ضريبة المدخلات.",
          },
          {
            q: "هل تُطبق الضريبة فقط بعد تجاوز 375,000 درهم؟",
            a: "في ضريبة الشركات نعم: تُعفى أول 375,000 د.إ من صافي الربح (0%) وتُفرض 9% على ما يتجاوزها فقط (مع خيار إعفاء الأعمال الصغيرة إذا لم تتجاوز الإيرادات 3 ملايين درهم). أما في ضريبة القيمة المضافة فمبلغ 375,000 د.إ هو حد المبيعات السنوية الموجب للتسجيل، وبعد التسجيل تُفرض 5% على جميع التوريدات الخاضعة.",
          },
        ],
        regulatoryRefs: [
          { label: "الهيئة الاتحادية للضرائب — ضريبة القيمة المضافة", url: "https://tax.gov.ae/ar/taxes/Vat.aspx" },
          { label: "وزارة المالية — ضريبة الشركات", url: "https://mof.gov.ae/ar/corporate-tax/" },
        ],
        disclaimer:
          "أداة تقديرية مبنية على الحدود والقواعد المنشورة للهيئة الاتحادية للضرائب ووزارة المالية، ولا تغني عن المراجعة المحاسبية المتخصصة لتصنيف المعاملات وتطبيق الإعفاءات.",
      },
    },
  },
  {
    slug: "uae-accounting-record-retention-draft",
    kind: "guide",
    status: "review",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    reviewedAt: "2026-12-11",
    relatedServiceSlugs: ["accounting-bookkeeping"],
    content: {
      en: {
        title: "UAE Accounting Record Retention Periods (Under Editorial Review)",
        shortSummary: "Internal draft awaiting final regulatory verification before publication.",
        metaTitle: "Draft: Record Retention | BOKURA",
        metaDescription: "Unpublished editorial draft.",
        categoryLabel: "Draft",
        readingTime: "Draft",
        authorName: "BOKURA Accounting Editorial Team",
        reviewerName: "Pending Review",
        directAnswerQuestion: "Draft",
        directAnswer: "Draft",
        sections: [],
        faqs: [],
        regulatoryRefs: [],
        disclaimer: "Draft",
      },
      ar: {
        title: "مسودة: مدد حفظ السجلات المحاسبية",
        shortSummary: "مسودة قيد المراجعة.",
        metaTitle: "مسودة | بوكورا",
        metaDescription: "مسودة غير منشورة.",
        categoryLabel: "مسودة",
        readingTime: "مسودة",
        authorName: "فريق التحرير",
        reviewerName: "قيد المراجعة",
        directAnswerQuestion: "مسودة",
        directAnswer: "مسودة",
        sections: [],
        faqs: [],
        regulatoryRefs: [],
        disclaimer: "مسودة",
      },
    },
  },
];

export const PUBLISHED_RESOURCES: ResourceDefinition[] = ALL_RESOURCES.filter(
  (r) => r.status === "published",
);

export function getResourceBySlug(slug: string): ResourceDefinition | undefined {
  return PUBLISHED_RESOURCES.find((r) => r.slug === slug);
}
