import { DEFAULT_BUSINESS_RULES, DEFAULT_SALARY_RULES } from './default-rules.js';
import { calculateSalaryTax } from './salary.js';
import { computeSlabTax, roundDecimals, roundPkr, toNonNegativeNumber } from './utils.js';

/**
 * Calculates Pakistan FBR Business Individual & AOP Income Tax.
 * Automatically checks the >75% salary rule for individuals and supports
 * the 40% cap for professional AOP firms (e.g. law/CA firms prohibited from incorporating).
 */
export function calculateBusinessTax(
  {
    businessProfit = 0,
    salaryIncome = 0,
    otherIncome = 0,
    taxYear = '2026-27',
    entityType = 'individual', // 'individual' | 'aop'
    isProfessionalAop = false
  },
  businessRules = DEFAULT_BUSINESS_RULES,
  salaryRules = DEFAULT_SALARY_RULES
) {
  const yearConfig = businessRules.years[taxYear];
  if (!yearConfig) {
    throw new Error(`Unsupported business tax year: ${taxYear}`);
  }

  const profit = toNonNegativeNumber(businessProfit, 0);
  const salary = entityType === 'aop' ? 0 : toNonNegativeNumber(salaryIncome, 0);
  const other = toNonNegativeNumber(otherIncome, 0);
  const totalTaxableIncome = profit + salary + other;

  const salaryRatio = totalTaxableIncome > 0 ? salary / totalTaxableIncome : 0;
  const qualifiesForSalariedSlabs =
    entityType === 'individual' && salaryRatio > (salaryRules.salaryThresholdRatio || 0.75);

  if (qualifiesForSalariedSlabs) {
    const salariedResult = calculateSalaryTax(
      { amount: totalTaxableIncome, period: 'yearly', taxYear },
      salaryRules
    );
    return {
      taxYear,
      entityType,
      regimeApplied: 'salaried',
      regimeReason: 'Salary exceeds 75% of total taxable income — salaried slabs apply.',
      totalTaxableIncome: salariedResult.annualTaxableIncome,
      salarySharePercent: roundDecimals(salaryRatio * 100, 2),
      baseAnnualTax: salariedResult.baseAnnualTax,
      surchargeApplies: salariedResult.surchargeApplies,
      surchargeAmount: salariedResult.surchargeAmount,
      annualTax: salariedResult.annualTax,
      monthlyEquivalentTax: salariedResult.monthlyTax,
      netAfterTax: salariedResult.annualTakeHome,
      effectiveRate: salariedResult.effectiveRate,
      marginalRate: salariedResult.marginalRate,
      activeSlabIndex: salariedResult.activeSlabIndex,
      slabs: salariedResult.slabs
    };
  }

  const slabs = yearConfig.slabs.map((slab) => {
    if (entityType === 'aop' && isProfessionalAop && slab.rate > yearConfig.professionalAopMaxRate) {
      return { ...slab, rate: yearConfig.professionalAopMaxRate };
    }
    return slab;
  });

  const { tax: baseTax, slabIndex, slab } = computeSlabTax(totalTaxableIncome, slabs);
  const surchargeApplies = Boolean(
    yearConfig.surcharge && totalTaxableIncome > yearConfig.surcharge.threshold
  );
  const surchargeAmount = surchargeApplies ? baseTax * yearConfig.surcharge.rate : 0;
  const annualTax = baseTax + surchargeAmount;

  const effectiveRate = totalTaxableIncome > 0 ? annualTax / totalTaxableIncome : 0;
  const marginalRate = surchargeApplies
    ? slab.rate * (1 + yearConfig.surcharge.rate)
    : slab.rate;

  // Helpful comparison against salaried slabs for individual business owners
  const salariedComparison = calculateSalaryTax(
    { amount: totalTaxableIncome, period: 'yearly', taxYear },
    salaryRules
  );

  return {
    taxYear,
    label: yearConfig.label,
    financeAct: yearConfig.financeAct,
    entityType,
    isProfessionalAop: entityType === 'aop' && isProfessionalAop,
    regimeApplied: 'business_aop',
    regimeReason:
      entityType === 'aop'
        ? isProfessionalAop
          ? 'Professional AOP firm (top rate capped at 40%).'
          : 'Association of Persons (AOP) non-salaried slabs.'
        : 'Non-salaried business individual slabs (salary is 75% or less of total income).',
    totalTaxableIncome: roundPkr(totalTaxableIncome),
    salarySharePercent: roundDecimals(salaryRatio * 100, 2),
    baseAnnualTax: roundPkr(baseTax),
    surchargeApplies,
    surchargeRate: surchargeApplies ? yearConfig.surcharge.rate : 0,
    surchargeAmount: roundPkr(surchargeAmount),
    annualTax: roundPkr(annualTax),
    monthlyEquivalentTax: roundPkr(annualTax / 12),
    netAfterTax: roundPkr(totalTaxableIncome - annualTax),
    effectiveRate: roundDecimals(effectiveRate, 4),
    marginalRate: roundDecimals(marginalRate, 4),
    activeSlabIndex: slabIndex,
    slabs,
    comparisonWithSalaried: {
      salariedAnnualTax: salariedComparison.annualTax,
      extraTaxVsSalaried: roundPkr(annualTax - salariedComparison.annualTax)
    }
  };
}
