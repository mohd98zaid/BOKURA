import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { calculateUaeVat, type UaeVatRate, type VatCalculationMode } from "@/lib/vatCalculator";

export function VatCalculatorWidget() {
  const { lang } = useLanguage();
  const [rawAmount, setRawAmount] = useState("10000");
  const [mode, setMode] = useState<VatCalculationMode>("exclusive");
  const [rate, setRate] = useState<UaeVatRate>(5);

  const parsed = Number(rawAmount);
  const isValid = rawAmount.trim() !== "" && Number.isFinite(parsed) && parsed >= 0;
  const result = isValid ? calculateUaeVat({ amount: parsed, mode, rate }) : null;

  const formatAed = (n: number) =>
    `${n.toLocaleString("en-AE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} AED`;

  return (
    <div className="liquid-glass-static p-6 sm:p-8 rounded-2xl border border-primary/25 mb-8">
      <h2 className="text-xl sm:text-2xl font-display font-bold text-white mb-2">
        {lang === "ar" ? "حاسبة ضريبة القيمة المضافة في الإمارات" : "UAE VAT Calculator"}
      </h2>
      <p className="text-xs sm:text-sm text-gray-300 mb-6">
        {lang === "ar"
          ? "أدخل المبلغ واختر ما إذا كان السعر شاملاً للضريبة أو غير شامل لها."
          : "Enter an AED amount and choose whether the price is VAT-exclusive or VAT-inclusive."}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div>
          <label htmlFor="vat-amount" className="block text-xs font-medium text-gray-300 mb-1.5">
            {lang === "ar" ? "المبلغ (درهم إماراتي)" : "Amount (AED)"}
          </label>
          <input
            id="vat-amount"
            type="number"
            min="0"
            step="0.01"
            value={rawAmount}
            onChange={(e) => setRawAmount(e.target.value)}
            className="w-full h-10 rounded-lg bg-white/5 border border-white/15 px-3 text-white text-sm"
          />
        </div>

        <div>
          <label htmlFor="vat-mode" className="block text-xs font-medium text-gray-300 mb-1.5">
            {lang === "ar" ? "طريقة التسعير" : "Price Basis"}
          </label>
          <select
            id="vat-mode"
            value={mode}
            onChange={(e) => setMode(e.target.value as VatCalculationMode)}
            className="w-full h-10 rounded-lg bg-[#0b0b16] border border-white/15 px-3 text-white text-sm"
          >
            <option value="exclusive">
              {lang === "ar" ? "غير شامل للضريبة (إضافة الضريبة)" : "VAT Exclusive (Add VAT)"}
            </option>
            <option value="inclusive">
              {lang === "ar" ? "شامل للضريبة (استخراج الضريبة)" : "VAT Inclusive (Extract VAT)"}
            </option>
          </select>
        </div>

        <div>
          <label htmlFor="vat-rate" className="block text-xs font-medium text-gray-300 mb-1.5">
            {lang === "ar" ? "نسبة الضريبة" : "VAT Rate"}
          </label>
          <select
            id="vat-rate"
            value={String(rate)}
            onChange={(e) => setRate(Number(e.target.value) as UaeVatRate)}
            className="w-full h-10 rounded-lg bg-[#0b0b16] border border-white/15 px-3 text-white text-sm"
          >
            <option value="5">{lang === "ar" ? "5% (النسبة الأساسية)" : "5% (Standard Rate)"}</option>
            <option value="0">{lang === "ar" ? "0% (خاضع لنسبة الصفر)" : "0% (Zero-Rated)"}</option>
          </select>
        </div>
      </div>

      {result ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" role="region" aria-live="polite">
          <div className="rounded-xl bg-black/50 border border-white/10 p-4">
            <div className="text-xs text-gray-400 mb-1">
              {lang === "ar" ? "المبلغ الصافي (قبل الضريبة)" : "Net Amount (Excl. VAT)"}
            </div>
            <div className="text-lg font-display font-bold text-white" data-testid="vat-net">
              {formatAed(result.netAmount)}
            </div>
          </div>
          <div className="rounded-xl bg-black/50 border border-primary/25 p-4">
            <div className="text-xs text-gray-400 mb-1">
              {lang === "ar" ? `قيمة الضريبة (${result.effectiveRate}%)` : `VAT Amount (${result.effectiveRate}%)`}
            </div>
            <div className="text-lg font-display font-bold text-primary" data-testid="vat-tax">
              {formatAed(result.vatAmount)}
            </div>
          </div>
          <div className="rounded-xl bg-black/50 border border-secondary/25 p-4">
            <div className="text-xs text-gray-400 mb-1">
              {lang === "ar" ? "الإجمالي شامل الضريبة" : "Gross Total (Incl. VAT)"}
            </div>
            <div className="text-lg font-display font-bold text-secondary" data-testid="vat-gross">
              {formatAed(result.grossAmount)}
            </div>
          </div>
        </div>
      ) : (
        <p className="text-sm text-red-300" role="alert">
          {lang === "ar"
            ? "يرجى إدخال رقم صحيح غير سالب."
            : "Please enter a valid non-negative number."}
        </p>
      )}
    </div>
  );
}
