export type VatCalculationMode = "exclusive" | "inclusive";
export type UaeVatRate = 5 | 0;

export type VatSupplyTreatment =
  | "standard"
  | "zero_rated"
  | "exempt"
  | "out_of_scope"
  | "reverse_charge";

export type VatRegistrationStatus =
  | "mandatory"
  | "voluntary"
  | "below_threshold";

export type InvoiceRequirement =
  | "simplified_or_full"
  | "full_required"
  | "commercial_non_vat";

export interface VatCalculationInput {
  amount: number;
  mode: VatCalculationMode;
  rate: UaeVatRate;
}

export interface VatCalculationResult {
  netAmount: number;
  vatAmount: number;
  grossAmount: number;
  effectiveRate: UaeVatRate;
}

export interface ExtendedVatInput {
  amount: number;
  mode: VatCalculationMode;
  treatment: VatSupplyTreatment;
  fixedDiscount?: number;
  annualTaxableTurnover?: number;
}

export interface ExtendedVatResult extends VatCalculationResult {
  treatment: VatSupplyTreatment;
  originalAmount: number;
  discountApplied: number;
  reverseChargeVat: number;
  inputVatRecoverable: "yes" | "no" | "na";
  countsTowardThreshold: boolean;
  invoiceRequirement: InvoiceRequirement;
  registrationStatus: VatRegistrationStatus | null;
}

export interface CorporateTaxInput {
  annualRevenue: number;
  taxableProfit: number;
  electSmallBusinessRelief: boolean;
  isQualifyingFreeZone?: boolean;
}

export interface CorporateTaxResult {
  annualRevenue: number;
  taxableProfit: number;
  zeroRateBand: number;
  amountAboveThreshold: number;
  taxDue: number;
  effectiveTaxRatePct: number;
  smallBusinessReliefEligible: boolean;
  smallBusinessReliefApplied: boolean;
}

export const UAE_VAT_VOLUNTARY_THRESHOLD = 187_500;
export const UAE_VAT_MANDATORY_THRESHOLD = 375_000;
export const UAE_SIMPLIFIED_INVOICE_LIMIT = 10_000;
export const UAE_CORPORATE_TAX_THRESHOLD = 375_000;
export const UAE_SMALL_BUSINESS_RELIEF_REVENUE_LIMIT = 3_000_000;

function roundToFils(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Calculates UAE VAT amounts rounded to 2 decimal places (AED fils).
 * - Exclusive: VAT = amount * (rate / 100); Gross = amount + VAT
 * - Inclusive: Net = amount / (1 + rate / 100); VAT = Gross - Net
 */
export function calculateUaeVat(input: VatCalculationInput): VatCalculationResult {
  if (!Number.isFinite(input.amount) || input.amount < 0) {
    throw new Error("Amount must be a non-negative finite number.");
  }

  const sanitizedAmount = roundToFils(input.amount);

  if (input.rate === 0) {
    return {
      netAmount: sanitizedAmount,
      vatAmount: 0,
      grossAmount: sanitizedAmount,
      effectiveRate: 0,
    };
  }

  if (input.mode === "exclusive") {
    const vatAmount = roundToFils(sanitizedAmount * 0.05);
    const grossAmount = roundToFils(sanitizedAmount + vatAmount);
    return {
      netAmount: sanitizedAmount,
      vatAmount,
      grossAmount,
      effectiveRate: 5,
    };
  }

  const netAmount = roundToFils(sanitizedAmount / 1.05);
  const vatAmount = roundToFils(sanitizedAmount - netAmount);
  return {
    netAmount,
    vatAmount,
    grossAmount: sanitizedAmount,
    effectiveRate: 5,
  };
}

/**
 * Extended FTA-aligned UAE VAT calculation supporting Standard 5%, Zero-Rated 0%,
 * Exempt, Out-of-Scope, Reverse Charge (RCM 5%), fixed pre-tax discounts,
 * Simplified vs Full Tax Invoice rules (Article 59), and turnover registration bands.
 */
export function calculateUaeVatExtended(input: ExtendedVatInput): ExtendedVatResult {
  if (!Number.isFinite(input.amount) || input.amount < 0) {
    throw new Error("Amount must be a non-negative finite number.");
  }
  const rawDiscount = input.fixedDiscount ?? 0;
  if (!Number.isFinite(rawDiscount) || rawDiscount < 0) {
    throw new Error("Fixed discount must be a non-negative finite number.");
  }

  const originalAmount = roundToFils(input.amount);
  const discountApplied = Math.min(originalAmount, roundToFils(rawDiscount));
  const adjustedBase = roundToFils(originalAmount - discountApplied);

  let registrationStatus: VatRegistrationStatus | null = null;
  if (input.annualTaxableTurnover !== undefined) {
    if (!Number.isFinite(input.annualTaxableTurnover) || input.annualTaxableTurnover < 0) {
      throw new Error("Annual taxable turnover must be non-negative.");
    }
    if (input.annualTaxableTurnover > UAE_VAT_MANDATORY_THRESHOLD) {
      registrationStatus = "mandatory";
    } else if (input.annualTaxableTurnover >= UAE_VAT_VOLUNTARY_THRESHOLD) {
      registrationStatus = "voluntary";
    } else {
      registrationStatus = "below_threshold";
    }
  }

  if (input.treatment === "standard") {
    const base = calculateUaeVat({
      amount: adjustedBase,
      mode: input.mode,
      rate: 5,
    });
    return {
      ...base,
      treatment: "standard",
      originalAmount,
      discountApplied,
      reverseChargeVat: 0,
      inputVatRecoverable: "yes",
      countsTowardThreshold: true,
      invoiceRequirement:
        base.grossAmount > UAE_SIMPLIFIED_INVOICE_LIMIT ? "full_required" : "simplified_or_full",
      registrationStatus,
    };
  }

  if (input.treatment === "zero_rated") {
    return {
      netAmount: adjustedBase,
      vatAmount: 0,
      grossAmount: adjustedBase,
      effectiveRate: 0,
      treatment: "zero_rated",
      originalAmount,
      discountApplied,
      reverseChargeVat: 0,
      inputVatRecoverable: "yes",
      countsTowardThreshold: true,
      invoiceRequirement:
        adjustedBase > UAE_SIMPLIFIED_INVOICE_LIMIT ? "full_required" : "simplified_or_full",
      registrationStatus,
    };
  }

  if (input.treatment === "reverse_charge") {
    // Under RCM, supplier invoice shows no UAE cash VAT; recipient self-accounts 5% on VAT 201.
    // Simplified Tax Invoices are disallowed under Article 59(5) of Executive Regulations.
    const reverseChargeVat = roundToFils(adjustedBase * 0.05);
    return {
      netAmount: adjustedBase,
      vatAmount: 0,
      grossAmount: adjustedBase,
      effectiveRate: 5,
      treatment: "reverse_charge",
      originalAmount,
      discountApplied,
      reverseChargeVat,
      inputVatRecoverable: "yes",
      countsTowardThreshold: true,
      invoiceRequirement: "full_required",
      registrationStatus,
    };
  }

  if (input.treatment === "exempt") {
    return {
      netAmount: adjustedBase,
      vatAmount: 0,
      grossAmount: adjustedBase,
      effectiveRate: 0,
      treatment: "exempt",
      originalAmount,
      discountApplied,
      reverseChargeVat: 0,
      inputVatRecoverable: "no",
      countsTowardThreshold: false,
      invoiceRequirement: "commercial_non_vat",
      registrationStatus,
    };
  }

  // Out of scope
  return {
    netAmount: adjustedBase,
    vatAmount: 0,
    grossAmount: adjustedBase,
    effectiveRate: 0,
    treatment: "out_of_scope",
    originalAmount,
    discountApplied,
    reverseChargeVat: 0,
    inputVatRecoverable: "na",
    countsTowardThreshold: false,
    invoiceRequirement: "commercial_non_vat",
    registrationStatus,
  };
}

/**
 * Estimates UAE Corporate Tax under Federal Decree-Law No. 47 of 2022:
 * - 0% up to AED 375,000 taxable profit
 * - 9% ONLY on taxable profit exceeding AED 375,000
 * - Optional Small Business Relief (0% tax when annual revenue <= AED 3,000,000 and non-QFZP)
 */
export function calculateUaeCorporateTax(input: CorporateTaxInput): CorporateTaxResult {
  if (!Number.isFinite(input.annualRevenue) || input.annualRevenue < 0) {
    throw new Error("Annual revenue must be a non-negative finite number.");
  }
  if (!Number.isFinite(input.taxableProfit) || input.taxableProfit < 0) {
    throw new Error("Taxable profit must be a non-negative finite number.");
  }

  const annualRevenue = roundToFils(input.annualRevenue);
  const taxableProfit = roundToFils(input.taxableProfit);
  const isQfzp = Boolean(input.isQualifyingFreeZone);

  const smallBusinessReliefEligible =
    !isQfzp && annualRevenue <= UAE_SMALL_BUSINESS_RELIEF_REVENUE_LIMIT;
  const smallBusinessReliefApplied =
    smallBusinessReliefEligible && input.electSmallBusinessRelief;

  const zeroRateBand = Math.min(taxableProfit, UAE_CORPORATE_TAX_THRESHOLD);
  const amountAboveThreshold = roundToFils(Math.max(0, taxableProfit - UAE_CORPORATE_TAX_THRESHOLD));
  const taxDue = smallBusinessReliefApplied ? 0 : roundToFils(amountAboveThreshold * 0.09);
  const effectiveTaxRatePct =
    taxableProfit > 0 ? roundToFils((taxDue / taxableProfit) * 100) : 0;

  return {
    annualRevenue,
    taxableProfit,
    zeroRateBand,
    amountAboveThreshold,
    taxDue,
    effectiveTaxRatePct,
    smallBusinessReliefEligible,
    smallBusinessReliefApplied,
  };
}
