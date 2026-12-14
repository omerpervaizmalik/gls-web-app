import { DEFAULT_BUSINESS_RULES, DEFAULT_RENTAL_RULES, DEFAULT_WITHHOLDING_RULES } from './default-rules.js';
import { calculateWithholdingTax } from './withholding.js';
import { computeSlabTax, roundDecimals, roundPkr, toNonNegativeNumber } from './utils.js';

/**
 * Calculates Pakistan Rental Income Tax (Section 15, 15A, 16) with optional
 * Section 155 tenant withholding tax deduction & credit reconciliation.
 */
export function calculateRentalIncomeTax(
  {
    rentAmount = 0,
    period = 'monthly', // 'monthly' | 'yearly'
    ownerType = 'individual_aop', // 'individual_aop' | 'company'
    taxYear = '2026-27',
    jointOwnershipPct = 100,
    nonAdjustableAdvance = 0, // pagri/advance -> 1/10th added annually under Sec 16
    otherAllowableDeductions = 0, // property tax, insurance, mortgage interest, etc.
    tenantDeducts155 = false,
    isFiler = true
  },
  rentalRules = DEFAULT_RENTAL_RULES,
  businessRules = DEFAULT_BUSINESS_RULES,
  whtRules = DEFAULT_WITHHOLDING_RULES
) {
  const safeRent = toNonNegativeNumber(rentAmount, 0);
  const pagri = toNonNegativeNumber(nonAdjustableAdvance, 0);
  const extraDeductions = toNonNegativeNumber(otherAllowableDeductions, 0);
  const shareRatio = Math.min(100, Math.max(1, Number(jointOwnershipPct) || 100)) / 100;

  const annualBaseRent = period === 'monthly' ? safeRent * 12 : safeRent;
  const annualPagriAddition = pagri * rentalRules.pagriAnnualShareRatio;
  const totalPropertyGrossRent = annualBaseRent + annualPagriAddition;
  const ownerGrossRent = totalPropertyGrossRent * shareRatio;

  // Section 15A: 1/5th (20%) repair allowance on gross rent
  const repairAllowance = ownerGrossRent * rentalRules.repairAllowanceRatio;
  const totalDeductions = repairAllowance + extraDeductions * shareRatio;
  const taxableRentalIncome = Math.max(0, ownerGrossRent - totalDeductions);

  let annualTax = 0;
  let surchargeAmount = 0;

  if (ownerType === 'company') {
    annualTax = taxableRentalIncome * rentalRules.companyCorporateTaxRate;
  } else {
    const yearConfig = businessRules.years[taxYear] || businessRules.years['2026-27'];
    const { tax: baseTax } = computeSlabTax(taxableRentalIncome, yearConfig.slabs);
    if (yearConfig.surcharge && taxableRentalIncome > yearConfig.surcharge.threshold) {
      surchargeAmount = baseTax * yearConfig.surcharge.rate;
    }
    annualTax = baseTax + surchargeAmount;
  }

  let section155Deducted = 0;
  if (tenantDeducts155) {
    const sectionId = ownerType === 'company' ? '155-company' : '155-ind-aop';
    const wht = calculateWithholdingTax(
      { sectionId, amount: ownerGrossRent, isFiler },
      whtRules
    );
    section155Deducted = wht.taxToDeduct;
  }

  const netBalance = annualTax - section155Deducted;

  return {
    taxYear,
    ownerType,
    isFiler,
    jointOwnershipPct: roundDecimals(shareRatio * 100, 1),
    annualBaseRent: roundPkr(annualBaseRent),
    annualPagriAddition: roundPkr(annualPagriAddition),
    ownerGrossRent: roundPkr(ownerGrossRent),
    repairAllowance: roundPkr(repairAllowance),
    totalDeductions: roundPkr(totalDeductions),
    taxableRentalIncome: roundPkr(taxableRentalIncome),
    surchargeAmount: roundPkr(surchargeAmount),
    annualTax: roundPkr(annualTax),
    monthlyEquivalentTax: roundPkr(annualTax / 12),
    effectiveRateOnGross: ownerGrossRent > 0 ? roundDecimals(annualTax / ownerGrossRent, 4) : 0,
    section155Deducted: roundPkr(section155Deducted),
    balancePayable: roundPkr(Math.max(0, netBalance)),
    adjustableCredit: roundPkr(Math.max(0, -netBalance))
  };
}
