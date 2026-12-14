import { DEFAULT_SALARY_RULES } from './default-rules.js';
import { computeSlabTax, roundDecimals, roundPkr, toNonNegativeNumber } from './utils.js';

/**
 * Calculates Pakistan FBR salaried income tax (with optional year-on-year comparison).
 */
export function calculateSalaryTax(
  {
    amount = 0,
    period = 'monthly',
    taxYear = '2026-27',
    annualBonus = 0,
    monthsEmployed = 12,
    compareWithYear = null
  },
  rules = DEFAULT_SALARY_RULES
) {
  const yearConfig = rules.years[taxYear];
  if (!yearConfig) {
    throw new Error(`Unsupported salary tax year: ${taxYear}`);
  }

  const safeAmount = toNonNegativeNumber(amount, 0);
  const safeBonus = toNonNegativeNumber(annualBonus, 0);
  const months = Math.min(12, Math.max(1, Math.round(Number(monthsEmployed) || 12)));

  const annualTaxableIncome =
    period === 'yearly' ? safeAmount + safeBonus : safeAmount * months + safeBonus;

  const { tax: baseTax, slabIndex, slab, taxableExcess } = computeSlabTax(
    annualTaxableIncome,
    yearConfig.slabs
  );

  const surchargeApplies = Boolean(
    yearConfig.surcharge && annualTaxableIncome > yearConfig.surcharge.threshold
  );
  const surchargeAmount = surchargeApplies ? baseTax * yearConfig.surcharge.rate : 0;
  const annualTax = baseTax + surchargeAmount;

  const monthlyGross = annualTaxableIncome / months;
  const monthlyTax = annualTax / months;
  const annualTakeHome = annualTaxableIncome - annualTax;
  const monthlyTakeHome = annualTakeHome / months;

  const effectiveRate = annualTaxableIncome > 0 ? annualTax / annualTaxableIncome : 0;
  const marginalRate = surchargeApplies
    ? slab.rate * (1 + yearConfig.surcharge.rate)
    : slab.rate;

  let comparison = null;
  if (compareWithYear && compareWithYear !== taxYear && rules.years[compareWithYear]) {
    const other = calculateSalaryTax(
      {
        amount: safeAmount,
        period,
        taxYear: compareWithYear,
        annualBonus: safeBonus,
        monthsEmployed: months,
        compareWithYear: null
      },
      rules
    );
    comparison = {
      compareWithYear,
      otherAnnualTax: other.annualTax,
      otherMonthlyTax: other.monthlyTax,
      annualDifference: roundPkr(annualTax - other.annualTax),
      monthlyDifference: roundPkr(monthlyTax - other.monthlyTax)
    };
  }

  return {
    taxYear,
    label: yearConfig.label,
    financeAct: yearConfig.financeAct,
    monthsEmployed: months,
    annualTaxableIncome: roundPkr(annualTaxableIncome),
    monthlyGross: roundPkr(monthlyGross),
    baseAnnualTax: roundPkr(baseTax),
    surchargeApplies,
    surchargeRate: surchargeApplies ? yearConfig.surcharge.rate : 0,
    surchargeAmount: roundPkr(surchargeAmount),
    annualTax: roundPkr(annualTax),
    monthlyTax: roundPkr(monthlyTax),
    annualTakeHome: roundPkr(annualTakeHome),
    monthlyTakeHome: roundPkr(monthlyTakeHome),
    effectiveRate: roundDecimals(effectiveRate, 4),
    marginalRate: roundDecimals(marginalRate, 4),
    activeSlabIndex: slabIndex,
    activeSlab: slab,
    taxableExcess: roundPkr(taxableExcess),
    slabs: yearConfig.slabs,
    comparison
  };
}

/**
 * Reverse-calculates the required Gross Salary to achieve a desired Net Take-Home Pay.
 */
export function solveNetToGross(
  { targetNet = 0, period = 'monthly', taxYear = '2026-27' },
  rules = DEFAULT_SALARY_RULES
) {
  const yearConfig = rules.years[taxYear];
  if (!yearConfig) {
    throw new Error(`Unsupported salary tax year: ${taxYear}`);
  }

  const safeNet = toNonNegativeNumber(targetNet, 0);
  const targetAnnualNet = period === 'yearly' ? safeNet : safeNet * 12;

  if (targetAnnualNet === 0) {
    return {
      taxYear,
      targetAnnualNet: 0,
      targetMonthlyNet: 0,
      requiredAnnualGross: 0,
      requiredMonthlyGross: 0,
      annualTax: 0,
      monthlyTax: 0,
      surchargeApplies: false
    };
  }

  // Binary search is exact, monotonic-safe around the Rs. 10M surcharge cliff, and converges in <60 steps.
  const evaluateNet = (gross) => {
    const { tax } = computeSlabTax(gross, yearConfig.slabs);
    const s = yearConfig.surcharge && gross > yearConfig.surcharge.threshold
      ? tax * yearConfig.surcharge.rate
      : 0;
    return gross - (tax + s);
  };

  let low = targetAnnualNet;
  let high = targetAnnualNet * 2 + 100000;
  while (evaluateNet(high) < targetAnnualNet) {
    high *= 2;
  }

  // Check if the target falls cleanly below the surcharge threshold first
  const threshold = yearConfig.surcharge ? yearConfig.surcharge.threshold : null;
  if (threshold && evaluateNet(threshold) >= targetAnnualNet) {
    high = threshold;
  } else if (threshold) {
    low = threshold + 1;
  }

  for (let i = 0; i < 70; i += 1) {
    const mid = (low + high) / 2;
    if (evaluateNet(mid) < targetAnnualNet) {
      low = mid;
    } else {
      high = mid;
    }
  }

  const solvedAnnualGross = Math.round(high);
  const verified = calculateSalaryTax(
    { amount: solvedAnnualGross, period: 'yearly', taxYear },
    rules
  );

  return {
    taxYear,
    label: yearConfig.label,
    targetAnnualNet: roundPkr(targetAnnualNet),
    targetMonthlyNet: roundPkr(targetAnnualNet / 12),
    requiredAnnualGross: verified.annualTaxableIncome,
    requiredMonthlyGross: roundPkr(verified.annualTaxableIncome / 12),
    annualTax: verified.annualTax,
    monthlyTax: verified.monthlyTax,
    surchargeApplies: verified.surchargeApplies,
    surchargeAmount: verified.surchargeAmount,
    effectiveRate: verified.effectiveRate,
    achievedAnnualNet: verified.annualTakeHome,
    achievedMonthlyNet: verified.monthlyTakeHome
  };
}
