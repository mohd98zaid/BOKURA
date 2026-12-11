export type VatCalculationMode = "exclusive" | "inclusive";
export type UaeVatRate = 5 | 0;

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
