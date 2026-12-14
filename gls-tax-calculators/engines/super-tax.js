import { DEFAULT_SUPER_TAX_RULES } from './default-rules.js';
import { roundDecimals, roundPkr, toNonNegativeNumber } from './utils.js';

function computeSuperTaxForYear(income, taxYear, sector, isQualifyingExporter, rules) {
  const yearConfig = rules.years[taxYear];
  if (!yearConfig) {
    throw new Error(`Unsupported Super Tax year: ${taxYear}`);
  }

  const isSpecifiedSector = sector !== 'general';
  let rate = 0;
  let ruleApplied = 'Below threshold (Exempt)';

  if (taxYear === '2026-27' && isQualifyingExporter) {
    rate = 0;
    ruleApplied = 'Exempt (Exporter with >80% realized export turnover)';
  } else if (isSpecifiedSector) {
    if (income > yearConfig.specifiedThreshold) {
      rate = yearConfig.specifiedRate;
      ruleApplied = `Specified sector (${sector}) flat ${roundDecimals(rate * 100, 1)}% above Rs. 150M`;
    }
  } else if (taxYear === '2026-27') {
    if (income > yearConfig.generalThreshold) {
      rate = yearConfig.generalRate;
      ruleApplied = `General sector flat ${roundDecimals(rate * 100, 1)}% above Rs. 500M`;
    } else {
      ruleApplied = 'Exempt under Finance Act 2026 (up to Rs. 500M)';
    }
  } else {
    // FY 2025-26 full-income rate bands
    const band =
      yearConfig.generalBands.find(
        (b, idx) =>
          (idx === 0 ? income >= b.min : income > b.min) &&
          (b.max === null || income <= b.max)
      ) || yearConfig.generalBands[0];
    rate = band.rate;
    ruleApplied =
      rate === 0
        ? 'Exempt (up to Rs. 150M)'
        : `FY 2025-26 Section 4C band (${roundDecimals(rate * 100, 1)}% on entire Section 4C income)`;
  }

  // Note: Section 4C Super Tax is non-marginal — applies on the ENTIRE Section 4C income.
  const superTax = income * rate;
  return { rate, superTax, ruleApplied, label: yearConfig.label, financeAct: yearConfig.financeAct };
}

/**
 * Calculates Pakistan Super Tax under Section 4C of the Income Tax Ordinance, 2001.
 */
export function calculateSuperTax(
  {
    section4cIncome = 0,
    taxYear = '2026-27',
    sector = 'general', // 'general' | 'banking' | 'oil_gas_ep' | 'fertilizer'
    isQualifyingExporter = false,
    normalIncomeTax = 0
  },
  rules = DEFAULT_SUPER_TAX_RULES
) {
  const income = toNonNegativeNumber(section4cIncome, 0);
  const normalTax = toNonNegativeNumber(normalIncomeTax, 0);

  const current = computeSuperTaxForYear(income, taxYear, sector, isQualifyingExporter, rules);
  const otherYear = taxYear === '2026-27' ? '2025-26' : '2026-27';
  const prior = computeSuperTaxForYear(income, otherYear, sector, isQualifyingExporter, rules);

  return {
    taxYear,
    label: current.label,
    financeAct: current.financeAct,
    sector,
    section4cIncome: roundPkr(income),
    applicableRate: roundDecimals(current.rate, 4),
    superTax: roundPkr(current.superTax),
    normalIncomeTax: roundPkr(normalTax),
    combinedTax: roundPkr(current.superTax + normalTax),
    ruleApplied: current.ruleApplied,
    comparison: {
      compareYear: otherYear,
      otherSuperTax: roundPkr(prior.superTax),
      difference: roundPkr(current.superTax - prior.superTax)
    }
  };
}
