import { useState } from "react";
import {
  Calculator,
  Check,
  Copy,
  FileText,
  Landmark,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  calculateUaeCorporateTax,
  calculateUaeVatExtended,
  UAE_CORPORATE_TAX_THRESHOLD,
  UAE_SMALL_BUSINESS_RELIEF_REVENUE_LIMIT,
  UAE_VAT_MANDATORY_THRESHOLD,
  UAE_VAT_VOLUNTARY_THRESHOLD,
  type VatCalculationMode,
  type VatSupplyTreatment,
} from "@/lib/vatCalculator";

type WorkbenchTab = "vat" | "corporate_tax";

const QUICK_VAT_AMOUNTS = [1000, 10000, 50000, 100000, 375000];
const QUICK_TURNOVER_PRESETS = [120000, 250000, 500000];
const QUICK_PROFIT_PRESETS = [300000, 500000, 1000000, 2500000];

export function VatCalculatorWidget() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const [activeTab, setActiveTab] = useState<WorkbenchTab>("vat");

  const [rawAmount, setRawAmount] = useState("10000");
  const [rawDiscount, setRawDiscount] = useState("0");
  const [rawTurnover, setRawTurnover] = useState("450000");
  const [mode, setMode] = useState<VatCalculationMode>("exclusive");
  const [treatment, setTreatment] = useState<VatSupplyTreatment>("standard");

  const [rawRevenue, setRawRevenue] = useState("2200000");
  const [rawProfit, setRawProfit] = useState("500000");
  const [electRelief, setElectRelief] = useState(false);
  const [isQfzp, setIsQfzp] = useState(false);

  const [copied, setCopied] = useState(false);

  const formatAed = (n: number) =>
    `${n.toLocaleString("en-AE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} AED`;

  const parsedAmount = Number(rawAmount);
  const parsedDiscount = rawDiscount.trim() === "" ? 0 : Number(rawDiscount);
  const parsedTurnover = rawTurnover.trim() === "" ? undefined : Number(rawTurnover);

  const isVatValid =
    rawAmount.trim() !== "" &&
    Number.isFinite(parsedAmount) &&
    parsedAmount >= 0 &&
    Number.isFinite(parsedDiscount) &&
    parsedDiscount >= 0 &&
    (parsedTurnover === undefined || (Number.isFinite(parsedTurnover) && parsedTurnover >= 0));

  const vatResult = isVatValid
    ? calculateUaeVatExtended({
        amount: parsedAmount,
        mode,
        treatment,
        fixedDiscount: parsedDiscount,
        annualTaxableTurnover: parsedTurnover,
      })
    : null;

  const parsedRevenue = Number(rawRevenue);
  const parsedProfit = Number(rawProfit);
  const isCtValid =
    rawRevenue.trim() !== "" &&
    rawProfit.trim() !== "" &&
    Number.isFinite(parsedRevenue) &&
    parsedRevenue >= 0 &&
    Number.isFinite(parsedProfit) &&
    parsedProfit >= 0;

  const ctResult = isCtValid
    ? calculateUaeCorporateTax({
        annualRevenue: parsedRevenue,
        taxableProfit: parsedProfit,
        electSmallBusinessRelief: electRelief,
        isQualifyingFreeZone: isQfzp,
      })
    : null;

  const vatNetPct =
    vatResult && vatResult.grossAmount > 0
      ? Math.max(0, Math.min(100, (vatResult.netAmount / vatResult.grossAmount) * 100))
      : 100;
  const vatTaxPct =
    vatResult && vatResult.grossAmount > 0 ? Math.max(0, 100 - vatNetPct) : 0;

  const ctZeroPct =
    ctResult && ctResult.taxableProfit > 0
      ? Math.max(0, Math.min(100, (ctResult.zeroRateBand / ctResult.taxableProfit) * 100))
      : 100;
  const ctTaxedPct =
    ctResult && ctResult.taxableProfit > 0 ? Math.max(0, 100 - ctZeroPct) : 0;

  const treatments: Array<{
    id: VatSupplyTreatment;
    titleEn: string;
    titleAr: string;
    rateTag: string;
    noteEn: string;
    noteAr: string;
  }> = [
    {
      id: "standard",
      titleEn: "Standard 5%",
      titleAr: "أساسي 5%",
      rateTag: "5%",
      noteEn: "5% VAT on taxable UAE goods/services. Input VAT recoverable; counts toward AED 375k.",
      noteAr: "ضريبة 5% للسلع والخدمات الخاضعة؛ يُسترد رصيد المدخلات وتُحسب ضمن حد الـ 375 ألف.",
    },
    {
      id: "zero_rated",
      titleEn: "Zero-Rated 0%",
      titleAr: "صفري 0%",
      rateTag: "0%",
      noteEn: "0% output VAT on exports, international transit, qualifying healthcare/education. Input VAT recoverable.",
      noteAr: "0% على التصدير والنقل الدولي والتعليم والرعاية الصحية المؤهلة مع استرداد ضريبة المدخلات.",
    },
    {
      id: "exempt",
      titleEn: "Exempt",
      titleAr: "معفى",
      rateTag: "Exempt",
      noteEn: "No VAT on residential rent, bare land, or local transit. Input VAT NOT recoverable; excluded from threshold.",
      noteAr: "لا ضريبة على الإيجار السكني والأراضي الفضاء؛ لا تُسترد ضريبة المدخلات وتُستبعد من حد التسجيل.",
    },
    {
      id: "out_of_scope",
      titleEn: "Out of Scope",
      titleAr: "خارج النطاق",
      rateTag: "N/A",
      noteEn: "Outside UAE VAT law (e.g., supplies outside the UAE). Commercial invoice only.",
      noteAr: "معاملات خارج الدولة وخارج نطاق قانون الضريبة الإماراتي؛ فاتورة تجارية دون رقم ضريبي.",
    },
    {
      id: "reverse_charge",
      titleEn: "Reverse Charge (RCM)",
      titleAr: "احتساب عكسي RCM",
      rateTag: "5% RCM",
      noteEn: "Recipient self-accounts 5% Output = Input VAT on VAT 201. Full Tax Invoice required (Art. 59(5)).",
      noteAr: "يُقر المستلم بضريبة 5% مخرجات = مدخلات في إقرار VAT 201؛ يشترط فاتورة ضريبية كاملة.",
    },
  ];

  const activeTreatmentInfo = treatments.find((t) => t.id === treatment) ?? treatments[0];

  const handleReset = () => {
    if (activeTab === "vat") {
      setRawAmount("10000");
      setRawDiscount("0");
      setRawTurnover("450000");
      setMode("exclusive");
      setTreatment("standard");
    } else {
      setRawRevenue("2200000");
      setRawProfit("500000");
      setElectRelief(false);
      setIsQfzp(false);
    }
  };

  const handleCopy = async () => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    let text = "";
    if (activeTab === "vat" && vatResult) {
      text = isAr
        ? [
            `حاسبة ضريبة القيمة المضافة (${treatment})`,
            `الصافي قبل الضريبة: ${formatAed(vatResult.netAmount)}`,
            `الضريبة: ${formatAed(vatResult.vatAmount)}`,
            `الإجمالي: ${formatAed(vatResult.grossAmount)}`,
          ].join("\n")
        : [
            `UAE VAT Calculation (${treatment})`,
            `Net: ${formatAed(vatResult.netAmount)}`,
            `VAT: ${formatAed(vatResult.vatAmount)}`,
            `Gross: ${formatAed(vatResult.grossAmount)}`,
          ].join("\n");
    } else if (activeTab === "corporate_tax" && ctResult) {
      text = isAr
        ? [
            "ضريبة الشركات في الإمارات (0% حتى 375,000 د.إ / 9% لما زاد)",
            `الربح: ${formatAed(ctResult.taxableProfit)}`,
            `الضريبة التقديرية: ${formatAed(ctResult.taxDue)}`,
          ].join("\n")
        : [
            "UAE Corporate Tax Estimate (0% <= 375k / 9% > 375k)",
            `Taxable Profit: ${formatAed(ctResult.taxableProfit)}`,
            `Estimated Tax: ${formatAed(ctResult.taxDue)}`,
          ].join("\n");
    }
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      aria-labelledby="vat-workbench-heading"
      className="surface-ledger rounded-2xl overflow-hidden border-t-2 border-t-secondary/75 mb-8"
    >
      {/* Compact Header Bar */}
      <div className="px-4 sm:px-5 py-3 border-b border-white/[0.08] bg-white/[0.025] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg border border-secondary/35 bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
            {activeTab === "vat" ? (
              <Calculator className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Landmark className="w-4 h-4" aria-hidden="true" />
            )}
          </div>
          <div>
            <h2 id="vat-workbench-heading" className="text-base sm:text-lg font-display font-semibold text-white leading-tight">
              {isAr ? "حاسبة الضرائب في الإمارات" : "UAE VAT & Corporate Tax Calculator"}
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="tablist"
            aria-label={isAr ? "نوع الضريبة" : "UAE Tax Calculator Mode"}
            className="inline-flex rounded-lg p-0.5 bg-[#060911] border border-white/[0.1]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "vat"}
              onClick={() => setActiveTab("vat")}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors ${
                activeTab === "vat"
                  ? "bg-primary text-slate-950"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {isAr ? "ضريبة القيمة المضافة" : "UAE VAT (All Types)"}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "corporate_tax"}
              onClick={() => setActiveTab("corporate_tax")}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors ${
                activeTab === "corporate_tax"
                  ? "bg-secondary text-slate-950"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {isAr ? "ضريبة الشركات (375 ألف+)" : "Corporate Tax (375k+)"}
            </button>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-primary px-2.5 py-1.5 rounded-lg border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.06] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isAr ? "إعادة ضبط" : "Reset"}</span>
          </button>
        </div>
      </div>

      {activeTab === "vat" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* VAT Controls (7 cols, compact vertical rhythm) */}
          <div className="lg:col-span-7 p-4 sm:p-5 space-y-3.5 border-b lg:border-b-0 lg:border-e border-white/[0.08]">
            {/* Row 1: Amount, Fixed Discount, Annual Turnover inline */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className="sm:col-span-5">
                <label htmlFor="vat-amount" className="block text-[11px] font-semibold text-slate-200 mb-1">
                  {isAr ? "المبلغ (درهم)" : "Supply Amount (AED)"}
                </label>
                <div
                  dir="ltr"
                  className="flex items-center h-10 rounded-lg bg-[#060911] border border-white/[0.14] focus-within:border-primary px-3 gap-2"
                >
                  <input
                    id="vat-amount"
                    type="number"
                    min="0"
                    step="0.01"
                    value={rawAmount}
                    onChange={(e) => setRawAmount(e.target.value)}
                    className="w-full bg-transparent text-white text-base font-semibold tabular-nums outline-none min-w-0"
                  />
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white/[0.06] text-secondary shrink-0">
                    AED
                  </span>
                </div>
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="vat-discount" className="block text-[11px] font-semibold text-slate-200 mb-1">
                  {isAr ? "خصم ثابت (د.إ)" : "Fixed Discount"}
                </label>
                <div
                  dir="ltr"
                  className="flex items-center h-10 rounded-lg bg-[#060911] border border-white/[0.12] focus-within:border-secondary px-2.5"
                >
                  <input
                    id="vat-discount"
                    type="number"
                    min="0"
                    step="0.01"
                    value={rawDiscount}
                    onChange={(e) => setRawDiscount(e.target.value)}
                    className="w-full bg-transparent text-slate-100 text-sm font-medium tabular-nums outline-none min-w-0"
                  />
                </div>
              </div>

              <div className="sm:col-span-4">
                <label htmlFor="vat-turnover" className="block text-[11px] font-semibold text-slate-200 mb-1">
                  {isAr ? "مبيعات 12 شهراً (للحد)" : "12m Turnover (Check)"}
                </label>
                <div
                  dir="ltr"
                  className="flex items-center h-10 rounded-lg bg-[#060911] border border-white/[0.12] focus-within:border-primary px-2.5 gap-1"
                >
                  <input
                    id="vat-turnover"
                    type="number"
                    min="0"
                    step="1000"
                    value={rawTurnover}
                    onChange={(e) => setRawTurnover(e.target.value)}
                    className="w-full bg-transparent text-slate-100 text-sm font-medium tabular-nums outline-none min-w-0"
                  />
                </div>
              </div>
            </div>

            {/* Row 2: Quick Presets + Turnover Presets */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-slate-400">{isAr ? "المبلغ:" : "Presets:"}</span>
                {QUICK_VAT_AMOUNTS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setRawAmount(String(preset))}
                    className={`px-2 py-0.5 rounded tabular-nums transition-colors ${
                      Number(rawAmount) === preset
                        ? "bg-primary/20 text-primary border border-primary/40"
                        : "bg-white/[0.04] text-slate-300 border border-white/[0.08] hover:text-white"
                    }`}
                  >
                    {preset.toLocaleString("en-AE")}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1">
                <span className="text-slate-400">{isAr ? "المبيعات:" : "Turnover:"}</span>
                {QUICK_TURNOVER_PRESETS.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setRawTurnover(String(val))}
                    className="px-1.5 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-primary tabular-nums"
                  >
                    {(val / 1000).toFixed(0)}k
                  </button>
                ))}
              </div>
            </div>

            {/* Row 3: Compact Calculation Method */}
            <div>
              <span id="vat-basis-label" className="block text-[11px] font-semibold text-slate-200 mb-1.5">
                {isAr ? "طريقة التسعير (للنسبة الأساسية 5%)" : "Price Basis (5% Standard)"}
              </span>
              <div
                role="radiogroup"
                aria-labelledby="vat-basis-label"
                className="grid grid-cols-2 gap-2"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={mode === "exclusive"}
                  disabled={treatment !== "standard"}
                  onClick={() => setMode("exclusive")}
                  className={`px-3 py-2 rounded-lg border text-start transition-colors ${
                    treatment !== "standard"
                      ? "opacity-45 cursor-not-allowed bg-[#070B15]/40 border-white/[0.06] text-slate-400"
                      : mode === "exclusive"
                        ? "bg-primary/14 border-primary/50 text-white"
                        : "bg-[#070B15]/70 border-white/[0.09] text-slate-300 hover:border-white/25"
                  }`}
                >
                  <div className="text-xs font-semibold">
                    {isAr ? "إضافة 5% (غير شامل)" : "Add 5% VAT (Exclusive)"}
                  </div>
                </button>

                <button
                  type="button"
                  role="radio"
                  aria-checked={mode === "inclusive"}
                  disabled={treatment !== "standard"}
                  onClick={() => setMode("inclusive")}
                  className={`px-3 py-2 rounded-lg border text-start transition-colors ${
                    treatment !== "standard"
                      ? "opacity-45 cursor-not-allowed bg-[#070B15]/40 border-white/[0.06] text-slate-400"
                      : mode === "inclusive"
                        ? "bg-primary/14 border-primary/50 text-white"
                        : "bg-[#070B15]/70 border-white/[0.09] text-slate-300 hover:border-white/25"
                  }`}
                >
                  <div className="text-xs font-semibold">
                    {isAr ? "استخراج 5% (شامل)" : "Extract 5% VAT (Inclusive)"}
                  </div>
                </button>
              </div>
            </div>

            {/* Row 4: Compact 5-Treatment Selector + Active Contextual Rule */}
            <div>
              <span id="vat-treatment-label" className="block text-[11px] font-semibold text-slate-200 mb-1.5">
                {isAr ? "التصنيف الضريبي للتوريد (الهيئة الاتحادية)" : "UAE FTA Supply Classification"}
              </span>
              <div
                role="radiogroup"
                aria-labelledby="vat-treatment-label"
                className="grid grid-cols-2 sm:grid-cols-3 gap-2"
              >
                {treatments.map((item) => {
                  const selected = treatment === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      data-testid={`vat-treatment-${item.id}`}
                      onClick={() => setTreatment(item.id)}
                      className={`px-3 py-2 rounded-lg border text-start transition-colors flex items-center justify-between gap-2 ${
                        item.id === "reverse_charge" ? "col-span-2 sm:col-span-2" : ""
                      } ${
                        selected
                          ? "bg-secondary/15 border-secondary/60 text-white"
                          : "bg-[#070B15]/70 border-white/[0.09] text-slate-300 hover:border-white/25"
                      }`}
                    >
                      <span className="text-xs font-semibold truncate">
                        {isAr ? item.titleAr : item.titleEn}
                      </span>
                      <span
                        className={`text-[10px] font-medium px-1.5 py-0.5 rounded shrink-0 ${
                          selected
                            ? "bg-secondary/20 text-secondary"
                            : "bg-white/[0.05] text-slate-400"
                        }`}
                      >
                        {item.rateTag}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-2.5 text-xs text-slate-300 bg-white/[0.03] border border-white/[0.07] rounded-lg px-3 py-2 leading-relaxed">
                {isAr ? activeTreatmentInfo.noteAr : activeTreatmentInfo.noteEn}
              </p>
            </div>
          </div>

          {/* VAT Right Statement Panel (5 cols) */}
          <div className="lg:col-span-5 p-4 sm:p-5 bg-[#070B14]/75 flex flex-col justify-between gap-3">
            {vatResult ? (
              <>
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-semibold text-secondary">
                        {treatment === "reverse_charge"
                          ? isAr
                            ? "صافي المورد (مع احتساب عكسي 5%)"
                            : "Payable + 5% RCM Self-Accounted"
                          : mode === "exclusive" && treatment === "standard"
                            ? isAr
                              ? "الإجمالي شامل الضريبة"
                              : "Total Invoice (Incl. VAT)"
                            : isAr
                              ? "صافي قيمة التوريد"
                              : "Net Supply Value"}
                      </div>
                      <div
                        dir="ltr"
                        className="text-2xl sm:text-[1.75rem] font-display font-semibold text-white tabular-nums tracking-tight leading-tight mt-0.5"
                      >
                        {formatAed(
                          treatment === "standard" && mode === "exclusive"
                            ? vatResult.grossAmount
                            : vatResult.netAmount,
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-primary px-2.5 py-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] transition-colors shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                          <span className="text-emerald-400">{isAr ? "نسخ" : "Copied"}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{isAr ? "نسخ" : "Copy"}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Proportion Bar */}
                  <div>
                    <div className="flex justify-between text-[10px] text-slate-400 mb-1 tabular-nums">
                      <span>{isAr ? "الصافي" : "Net"} ({vatNetPct.toFixed(1)}%)</span>
                      <span>{isAr ? "الضريبة" : "VAT"} ({vatTaxPct.toFixed(1)}%)</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full overflow-hidden bg-white/[0.06] flex">
                      <div className="h-full bg-primary transition-all duration-300" style={{ width: `${vatNetPct}%` }} />
                      <div className="h-full bg-secondary transition-all duration-300" style={{ width: `${vatTaxPct}%` }} />
                    </div>
                  </div>

                  {/* Compact Ledger Rows */}
                  <div
                    role="region"
                    aria-live="polite"
                    className="divide-y divide-white/[0.08] border border-white/[0.09] rounded-xl bg-[#0B111E]/90"
                  >
                    {vatResult.discountApplied > 0 && (
                      <div className="px-3.5 py-2 flex items-center justify-between gap-2 text-xs text-emerald-300">
                        <span>{isAr ? "خصم ثابت مطبق" : "Fixed Discount"}</span>
                        <span dir="ltr" className="tabular-nums whitespace-nowrap">
                          -{formatAed(vatResult.discountApplied)}
                        </span>
                      </div>
                    )}

                    <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                      <span className="text-xs text-slate-300">
                        {isAr ? "المبلغ الصافي (قبل الضريبة)" : "Net Amount (Excl. VAT)"}
                      </span>
                      <span
                        dir="ltr"
                        data-testid="vat-net"
                        className="text-sm font-semibold text-white tabular-nums whitespace-nowrap shrink-0"
                      >
                        {formatAed(vatResult.netAmount)}
                      </span>
                    </div>

                    <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                      <span className="text-xs text-slate-300">
                        {treatment === "exempt"
                          ? isAr ? "الضريبة (معفى)" : "VAT (Exempt)"
                          : treatment === "out_of_scope"
                            ? isAr ? "الضريبة (خارج النطاق)" : "VAT (Out of Scope)"
                            : treatment === "reverse_charge"
                              ? isAr ? "الضريبة للمورد" : "Cash VAT to Supplier"
                              : isAr ? `الضريبة (${vatResult.effectiveRate}%)` : `VAT Amount (${vatResult.effectiveRate}%)`}
                      </span>
                      <span
                        dir="ltr"
                        data-testid="vat-tax"
                        className="text-sm font-semibold text-primary tabular-nums whitespace-nowrap shrink-0"
                      >
                        {formatAed(vatResult.vatAmount)}
                      </span>
                    </div>

                    {treatment === "reverse_charge" && (
                      <div className="px-3.5 py-2 flex items-center justify-between gap-2 bg-secondary/[0.06]">
                        <span className="text-xs text-secondary">
                          {isAr ? "احتساب عكسي 5% (VAT 201)" : "RCM 5% (VAT 201 Box 3/6)"}
                        </span>
                        <span dir="ltr" className="text-sm font-semibold text-secondary tabular-nums whitespace-nowrap shrink-0">
                          {formatAed(vatResult.reverseChargeVat)}
                        </span>
                      </div>
                    )}

                    <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 bg-white/[0.025]">
                      <span className="text-xs font-semibold text-white">
                        {isAr ? "الإجمالي" : "Gross Total"}
                      </span>
                      <span
                        dir="ltr"
                        data-testid="vat-gross"
                        className="text-sm sm:text-base font-semibold text-secondary tabular-nums whitespace-nowrap shrink-0"
                      >
                        {formatAed(vatResult.grossAmount)}
                      </span>
                    </div>
                  </div>

                  {/* Compact Compliance Badges */}
                  <div className="grid grid-cols-1 gap-1.5 text-[11px]">
                    <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.07]">
                      <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                      <span className="text-slate-400">{isAr ? "المدخلات:" : "Input VAT:"}</span>
                      <strong className={vatResult.inputVatRecoverable === "yes" ? "text-emerald-300" : vatResult.inputVatRecoverable === "no" ? "text-amber-300" : "text-slate-200"}>
                        {vatResult.inputVatRecoverable === "yes"
                          ? isAr ? "قابل للاسترداد" : "Recoverable"
                          : vatResult.inputVatRecoverable === "no"
                            ? isAr ? "غير قابل للاسترداد" : "Not Recoverable"
                            : isAr ? "خارج النظام" : "Out of Scope"}
                      </strong>
                    </div>

                    <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.07]">
                      <FileText className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
                      <span className="text-slate-400">{isAr ? "الفاتورة:" : "Invoice:"}</span>
                      <strong className="text-slate-100 truncate">
                        {vatResult.invoiceRequirement === "simplified_or_full"
                          ? isAr ? "مبسطة مقبولة (≤ 10k)" : "Simplified OK (≤ 10k)"
                          : vatResult.invoiceRequirement === "full_required"
                            ? treatment === "reverse_charge"
                              ? isAr ? "كاملة إلزامية (RCM)" : "Full Required (RCM Art. 59)"
                              : isAr ? "كاملة لـ B2B (> 10k)" : "Full Required if B2B (> 10k)"
                            : isAr ? "تجارية بدون ضريبة" : "Commercial Only"}
                      </strong>
                    </div>

                    {vatResult.registrationStatus && (
                      <div className="px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.07] text-slate-300">
                        <span className="text-slate-400">{isAr ? "حد التسجيل:" : "Registration:"} </span>
                        <strong className={vatResult.registrationStatus === "mandatory" ? "text-amber-300" : vatResult.registrationStatus === "voluntary" ? "text-primary" : "text-emerald-300"}>
                          {vatResult.registrationStatus === "mandatory"
                            ? isAr ? `إلزامي (> ${UAE_VAT_MANDATORY_THRESHOLD.toLocaleString("en-AE")})` : "Mandatory (> 375k)"
                            : vatResult.registrationStatus === "voluntary"
                              ? isAr ? `اختياري (${(UAE_VAT_VOLUNTARY_THRESHOLD / 1000).toFixed(1)}k–375k)` : "Voluntary (187.5k–375k)"
                              : isAr ? "دون الحد (< 187.5k)" : "Below Threshold (< 187.5k)"}
                        </strong>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-2.5 border-t border-white/[0.07] text-[11px] text-slate-400">
                  <span className="text-slate-200 font-medium">{isAr ? "المعادلة:" : "Formula:"}</span>{" "}
                  <span dir="ltr" className="tabular-nums inline-block">
                    {treatment === "standard"
                      ? mode === "exclusive"
                        ? `${vatResult.netAmount.toFixed(2)} × 0.05 = ${vatResult.vatAmount.toFixed(2)} AED`
                        : `${vatResult.grossAmount.toFixed(2)} ÷ 1.05 = ${vatResult.netAmount.toFixed(2)} AED`
                      : treatment === "reverse_charge"
                        ? `RCM 5%: ${vatResult.netAmount.toFixed(2)} × 0.05 = ${vatResult.reverseChargeVat.toFixed(2)} AED`
                        : `0.00 AED UAE VAT`}
                  </span>
                </div>
              </>
            ) : (
              <div className="my-auto rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-xs text-rose-200" role="alert">
                {isAr ? "يرجى إدخال أرقام صحيحة غير سالبة." : "Enter valid non-negative numbers."}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Corporate Tax Compact Single-Screen View */
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-4 sm:p-5 space-y-4 border-b lg:border-b-0 lg:border-e border-white/[0.08]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="ct-profit" className="block text-[11px] font-semibold text-slate-200 mb-1">
                  {isAr ? "صافي الربح الخاضع (درهم)" : "Annual Taxable Profit (AED)"}
                </label>
                <div
                  dir="ltr"
                  className="flex items-center h-11 rounded-lg bg-[#060911] border border-white/[0.14] focus-within:border-primary px-3 gap-2"
                >
                  <input
                    id="ct-profit"
                    type="number"
                    min="0"
                    step="1000"
                    value={rawProfit}
                    onChange={(e) => setRawProfit(e.target.value)}
                    className="w-full bg-transparent text-white text-base font-semibold tabular-nums outline-none min-w-0"
                  />
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white/[0.06] text-secondary shrink-0">AED</span>
                </div>
              </div>

              <div>
                <label htmlFor="ct-revenue" className="block text-[11px] font-semibold text-slate-200 mb-1">
                  {isAr ? "الإيرادات السنوية (درهم)" : "Annual Gross Revenue (AED)"}
                </label>
                <div
                  dir="ltr"
                  className="flex items-center h-11 rounded-lg bg-[#060911] border border-white/[0.14] focus-within:border-secondary px-3 gap-2"
                >
                  <input
                    id="ct-revenue"
                    type="number"
                    min="0"
                    step="10000"
                    value={rawRevenue}
                    onChange={(e) => setRawRevenue(e.target.value)}
                    className="w-full bg-transparent text-white text-base font-semibold tabular-nums outline-none min-w-0"
                  />
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white/[0.06] text-slate-400 shrink-0">AED</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="text-slate-400">{isAr ? "أرباح تجريبية:" : "Sample profit:"}</span>
              {QUICK_PROFIT_PRESETS.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setRawProfit(String(val))}
                  className={`px-2 py-0.5 rounded tabular-nums transition-colors ${
                    Number(rawProfit) === val
                      ? "bg-secondary/20 text-secondary border border-secondary/40"
                      : "bg-white/[0.04] text-slate-300 border border-white/[0.08] hover:text-white"
                  }`}
                >
                  {val.toLocaleString("en-AE")}
                </button>
              ))}
            </div>

            <div className="space-y-2.5">
              <label className="flex items-start gap-2.5 p-3 rounded-xl border border-white/[0.09] bg-[#070B15]/75 cursor-pointer">
                <input
                  type="checkbox"
                  checked={electRelief}
                  disabled={isQfzp || (isCtValid && parsedRevenue > UAE_SMALL_BUSINESS_RELIEF_REVENUE_LIMIT)}
                  onChange={(e) => setElectRelief(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#38BDF8]"
                />
                <div className="text-xs">
                  <div className="font-semibold text-white">
                    {isAr
                      ? "اختيار إعفاء الأعمال الصغيرة (إيرادات ≤ 3,000,000 د.إ)"
                      : "Elect Small Business Relief (Revenue ≤ AED 3,000,000)"}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {isAr
                      ? "القرار الوزاري 73 لعام 2023: ضريبة 0% للمنشآت المقيمة غير QFZP عند اختيار الإعفاء."
                      : "Ministerial Decision No. 73: resident non-QFZP entities with revenue ≤ AED 3M can elect 0% tax."}
                  </p>
                </div>
              </label>

              <label className="flex items-start gap-2.5 p-3 rounded-xl border border-white/[0.09] bg-[#070B15]/75 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isQfzp}
                  onChange={(e) => setIsQfzp(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#D4A853]"
                />
                <div className="text-xs">
                  <div className="font-semibold text-white">
                    {isAr
                      ? "شخص مؤهل في المنطقة الحرة (QFZP)"
                      : "Entity is a Qualifying Free Zone Person (QFZP)"}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {isAr
                      ? "غير مؤهل لإعفاء الأعمال الصغيرة؛ تخضع الأرباح غير المؤهلة لنسبة 9%."
                      : "QFZPs cannot elect Small Business Relief; qualifying vs non-qualifying income assessed separately."}
                  </p>
                </div>
              </label>
            </div>
          </div>

          <div className="lg:col-span-5 p-4 sm:p-5 bg-[#070B14]/75 flex flex-col justify-between gap-3">
            {ctResult ? (
              <>
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-semibold text-secondary">
                        {isAr ? "ضريبة الشركات التقديرية المستحقة" : "Estimated Corporate Tax Due"}
                      </div>
                      <div
                        dir="ltr"
                        className="text-2xl sm:text-[1.75rem] font-display font-semibold text-white tabular-nums tracking-tight leading-tight mt-0.5"
                      >
                        {formatAed(ctResult.taxDue)}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5 tabular-nums">
                        {isAr
                          ? `المعدل الفعلي: ${ctResult.effectiveTaxRatePct.toFixed(2)}%`
                          : `Effective rate: ${ctResult.effectiveTaxRatePct.toFixed(2)}% of taxable profit`}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-primary px-2.5 py-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] transition-colors shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                          <span className="text-emerald-400">{isAr ? "نسخ" : "Copied"}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{isAr ? "نسخ" : "Copy"}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] text-slate-400 mb-1 tabular-nums">
                      <span>{isAr ? "شريحة 0%" : "0% Band"} ({ctZeroPct.toFixed(1)}%)</span>
                      <span>{isAr ? "9% فوق 375k" : "9% > 375k"} ({ctTaxedPct.toFixed(1)}%)</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full overflow-hidden bg-white/[0.06] flex">
                      <div className="h-full bg-emerald-400 transition-all duration-300" style={{ width: `${ctZeroPct}%` }} />
                      <div className="h-full bg-secondary transition-all duration-300" style={{ width: `${ctTaxedPct}%` }} />
                    </div>
                  </div>

                  <div className="divide-y divide-white/[0.08] border border-white/[0.09] rounded-xl bg-[#0B111E]/90">
                    <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                      <span className="text-xs text-slate-300">
                        {isAr ? `شريحة 0% (حتى ${UAE_CORPORATE_TAX_THRESHOLD.toLocaleString("en-AE")})` : "0% Band (First 375,000)"}
                      </span>
                      <span dir="ltr" className="text-sm font-semibold text-emerald-300 tabular-nums whitespace-nowrap shrink-0">
                        {formatAed(ctResult.zeroRateBand)}
                      </span>
                    </div>

                    <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                      <span className="text-xs text-slate-300">
                        {isAr ? "الربح الخاضع لـ 9%" : "Profit Above 375,000"}
                      </span>
                      <span dir="ltr" className="text-sm font-semibold text-white tabular-nums whitespace-nowrap shrink-0">
                        {formatAed(ctResult.amountAboveThreshold)}
                      </span>
                    </div>

                    <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 bg-white/[0.025]">
                      <span className="text-xs font-semibold text-white">
                        {ctResult.smallBusinessReliefApplied
                          ? isAr ? "الضريبة (مع إعفاء الأعمال الصغيرة)" : "Tax (Small Business Relief)"
                          : isAr ? "ضريبة الشركات المستحقة" : "Corporate Tax Due"}
                      </span>
                      <span dir="ltr" className="text-sm sm:text-base font-semibold text-secondary tabular-nums whitespace-nowrap shrink-0">
                        {formatAed(ctResult.taxDue)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-white/[0.07] text-[11px] text-slate-400">
                  <span className="text-slate-200 font-medium">{isAr ? "المعادلة:" : "Formula:"}</span>{" "}
                  <span dir="ltr" className="tabular-nums inline-block">
                    {ctResult.smallBusinessReliefApplied
                      ? "Revenue ≤ 3M + Relief elected = 0.00 AED"
                      : `${ctResult.amountAboveThreshold.toFixed(2)} × 0.09 = ${ctResult.taxDue.toFixed(2)} AED`}
                  </span>
                </div>
              </>
            ) : (
              <div className="my-auto rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-xs text-rose-200" role="alert">
                {isAr ? "يرجى إدخال أرقام صحيحة للإيرادات والأرباح." : "Enter valid non-negative revenue and profit figures."}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
