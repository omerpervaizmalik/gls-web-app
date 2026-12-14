import { DEFAULT_WITHHOLDING_RULES } from './default-rules.js';
import { computeSlabTax, roundDecimals, roundPkr, toNonNegativeNumber } from './utils.js';

function computeForStatus(sectionDef, amount, isFiler) {
  if (sectionDef.mode === 'flat') {
    const rate = isFiler ? sectionDef.filerRate : sectionDef.nonFilerRate;
    return { tax: amount * rate, effectiveRate: rate };
  }

  if (sectionDef.mode === 'threshold_flat') {
    if (amount <= sectionDef.threshold) {
      return { tax: 0, effectiveRate: 0 };
    }
    const rate = isFiler ? sectionDef.filerRate : sectionDef.nonFilerRate;
    return { tax: amount * rate, effectiveRate: rate };
  }

  if (sectionDef.mode === 'slab') {
    const { tax: filerTax } = computeSlabTax(amount, sectionDef.slabs);
    const multiplier = isFiler ? 1 : (sectionDef.nonFilerMultiplier || 2);
    const finalTax = filerTax * multiplier;
    return {
      tax: finalTax,
      effectiveRate: amount > 0 ? finalTax / amount : 0
    };
  }

  throw new Error(`Unsupported withholding mode: ${sectionDef.mode}`);
}

/**
 * Calculates Pakistan FBR Withholding Tax deduction for ATL Filers vs Non-Filers.
 */
export function calculateWithholdingTax(
  { sectionId = '153-1-a-company', amount = 0, isFiler = true },
  rules = DEFAULT_WITHHOLDING_RULES
) {
  const sectionDef = rules.sections.find((s) => s.id === sectionId);
  if (!sectionDef) {
    throw new Error(`Unknown withholding sectionId: ${sectionId}`);
  }

  const grossAmount = toNonNegativeNumber(amount, 0);
  const filerCalc = computeForStatus(sectionDef, grossAmount, true);
  const nonFilerCalc = computeForStatus(sectionDef, grossAmount, false);

  const selected = isFiler ? filerCalc : nonFilerCalc;

  return {
    sectionId: sectionDef.id,
    section: sectionDef.section,
    category: sectionDef.category,
    label: sectionDef.label,
    nature: sectionDef.nature,
    isFiler,
    grossAmount: roundPkr(grossAmount),
    taxToDeduct: roundPkr(selected.tax),
    netPayable: roundPkr(grossAmount - selected.tax),
    effectiveRate: roundDecimals(selected.effectiveRate, 4),
    comparison: {
      filerTax: roundPkr(filerCalc.tax),
      filerRate: roundDecimals(filerCalc.effectiveRate, 4),
      nonFilerTax: roundPkr(nonFilerCalc.tax),
      nonFilerRate: roundDecimals(nonFilerCalc.effectiveRate, 4),
      nonFilerExtraCost: roundPkr(nonFilerCalc.tax - filerCalc.tax)
    }
  };
}
