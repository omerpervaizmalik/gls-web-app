import { DEFAULT_BUSINESS_RULES, DEFAULT_PROPERTY_CGT_RULES } from './default-rules.js';
import { computeSlabTax, roundDecimals, roundPkr, toNonNegativeNumber } from './utils.js';

/**
 * Calculates Capital Gains Tax (CGT) on Immovable Property under Section 37(1A).
 * Supports both post-July-2024 flat/slab regime and pre-July-2024 holding period schedules,
 * with optional Section 236C advance tax credit set-off.
 */
export function calculatePropertyCgt(
  {
    purchasePrice = 0,
    salePrice = 0,
    allowableExpenses = 0,
    acquiredPeriod = 'on_or_after_july_2024', // 'on_or_after_july_2024' | 'before_july_2024'
    propertyType = 'open_plot', // 'open_plot' | 'constructed' | 'flat'
    holdingYears = 1,
    isFiler = true,
    section236CPaid = 0
  },
  cgtRules = DEFAULT_PROPERTY_CGT_RULES,
  businessRules = DEFAULT_BUSINESS_RULES
) {
  const cost = toNonNegativeNumber(purchasePrice, 0);
  const proceeds = toNonNegativeNumber(salePrice, 0);
  const expenses = toNonNegativeNumber(allowableExpenses, 0);
  const credit236C = toNonNegativeNumber(section236CPaid, 0);

  const capitalGain = Math.max(0, proceeds - cost - expenses);
  let cgtAmount = 0;
  let effectiveRate = 0;
  let ruleApplied = '';

  if (capitalGain === 0) {
    ruleApplied = 'No taxable capital gain (sale price does not exceed cost + expenses).';
  } else if (acquiredPeriod === 'on_or_after_july_2024') {
    if (isFiler) {
      effectiveRate = cgtRules.postJuly2024.filerFlatRate;
      cgtAmount = capitalGain * effectiveRate;
      ruleApplied = 'Acquired on/after 1 July 2024 — Flat 15% CGT for ATL Filers (no holding exemption).';
    } else {
      const slabs = businessRules.years['2026-27'].slabs;
      const { tax: slabTax } = computeSlabTax(capitalGain, slabs);
      const minFloorTax = capitalGain * cgtRules.postJuly2024.nonFilerMinRate;
      cgtAmount = Math.max(slabTax, minFloorTax);
      effectiveRate = cgtAmount / capitalGain;
      ruleApplied =
        slabTax > minFloorTax
          ? 'Acquired on/after 1 July 2024 — Non-Filer taxed under normal business slabs (exceeds 15% floor).'
          : 'Acquired on/after 1 July 2024 — Non-Filer minimum 15% floor applied.';
    }
  } else {
    const schedule =
      cgtRules.preJuly2024HoldingRates[propertyType] || cgtRules.preJuly2024HoldingRates.open_plot;
    const yrs = toNonNegativeNumber(holdingYears, 1);
    const band =
      schedule.find((b) => b.maxYears === null || yrs <= b.maxYears) ||
      schedule[schedule.length - 1];
    effectiveRate = band.rate;
    cgtAmount = capitalGain * effectiveRate;
    ruleApplied =
      effectiveRate === 0
        ? `Acquired before 1 July 2024 (${propertyType.replace('_', ' ')}, ${yrs} yrs held) — Exempt (0%).`
        : `Acquired before 1 July 2024 (${propertyType.replace('_', ' ')}, ${yrs} yrs held) — ${roundDecimals(effectiveRate * 100, 1)}% holding-period rate.`;
  }

  const netPayableAfter236C = cgtAmount - credit236C;

  return {
    acquiredPeriod,
    propertyType,
    isFiler,
    purchasePrice: roundPkr(cost),
    salePrice: roundPkr(proceeds),
    allowableExpenses: roundPkr(expenses),
    capitalGain: roundPkr(capitalGain),
    effectiveRate: roundDecimals(effectiveRate, 4),
    cgtAmount: roundPkr(cgtAmount),
    section236CCredit: roundPkr(credit236C),
    netPayableWithReturn: roundPkr(Math.max(0, netPayableAfter236C)),
    refundableExcess236C: roundPkr(Math.max(0, -netPayableAfter236C)),
    ruleApplied
  };
}
