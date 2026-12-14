import { roundDecimals, roundPkr, toNonNegativeNumber } from './utils.js';

export const DEFAULT_GROUP_A_RULES = {
  sharesCgt: {
    before_2013: { filer: 0, nonFiler: 0 },
    '2013_to_2022': { filer: 0.125, nonFiler: 0.25 },
    '2022_to_2024': [
      { maxYears: 1, filer: 0.15, nonFiler: 0.30 },
      { maxYears: 2, filer: 0.125, nonFiler: 0.25 },
      { maxYears: 3, filer: 0.10, nonFiler: 0.20 },
      { maxYears: 4, filer: 0.075, nonFiler: 0.15 },
      { maxYears: 5, filer: 0.05, nonFiler: 0.10 },
      { maxYears: 6, filer: 0.025, nonFiler: 0.05 },
      { maxYears: null, filer: 0, nonFiler: 0 }
    ],
    on_or_after_2024: { filer: 0.15, nonFiler: 0.30 }
  },
  depreciationThirdSchedule: [
    { id: 'building', label: 'Building (All Types)', normalRate: 0.10, initialAllowanceRate: 0 },
    { id: 'furniture', label: 'Furniture & Fittings', normalRate: 0.15, initialAllowanceRate: 0 },
    { id: 'plant_machinery', label: 'Plant & Machinery (25% Initial Allowance)', normalRate: 0.15, initialAllowanceRate: 0.25 },
    { id: 'motor_vehicles', label: 'Motor Vehicles (Non-Plying for Hire)', normalRate: 0.15, initialAllowanceRate: 0 },
    { id: 'computers_it', label: 'Computer Hardware & IT Equipment', normalRate: 0.30, initialAllowanceRate: 0.25 },
    { id: 'mineral_oil', label: 'Below-Ground Installations (Mineral Oil)', normalRate: 1.00, initialAllowanceRate: 0 }
  ],
  punjabProfessionalTax: [
    { id: 'company_small', label: 'Company (Paid-up Capital up to Rs. 5M)', annualFee: 5000 },
    { id: 'company_mid', label: 'Company (Paid-up Capital Rs. 5M – 50M)', annualFee: 20000 },
    { id: 'company_large', label: 'Company (Paid-up Capital Rs. 50M – 200M)', annualFee: 50000 },
    { id: 'company_xl', label: 'Company (Paid-up Capital above Rs. 200M)', annualFee: 100000 },
    { id: 'professional_firm', label: 'Lawyers, Doctors, CAs, Consultants & Architects', annualFee: 2000 },
    { id: 'shop_commercial', label: 'Commercial Shop / Establishment (Municipal Area)', annualFee: 2000 },
    { id: 'factory_small', label: 'Factory / Industrial Unit (10–25 Employees)', annualFee: 5000 },
    { id: 'import_export', label: 'Import / Export / Wholesale Business', annualFee: 5000 }
  ]
};

/**
 * Calculates total annual extra tax cost paid by a Non-Filer vs an ATL Filer
 * across Property, Car, Cash Withdrawal, Bank Profit, and Dividend transactions.
 */
export function calculateNonFilerImpact({
  propertyPurchase = 15000000,
  carPurchase = 4000000,
  annualCashWithdrawalsOver50k = 2000000,
  annualBankProfit = 500000,
  annualDividends = 200000
}) {
  const prop = toNonNegativeNumber(propertyPurchase, 0);
  const car = toNonNegativeNumber(carPurchase, 0);
  const cash = toNonNegativeNumber(annualCashWithdrawalsOver50k, 0);
  const bank = toNonNegativeNumber(annualBankProfit, 0);
  const div = toNonNegativeNumber(annualDividends, 0);

  const items = [
    { label: 'Property Purchase (Sec 236K: 1.25% vs 10.5%)', filer: prop * 0.0125, nonFiler: prop * 0.105 },
    { label: 'Car Registration (Sec 231B: ~1.5% vs 4.5%)', filer: car * 0.015, nonFiler: car * 0.045 },
    { label: 'Bank Cash Withdrawals >50k/day (Sec 231AB: 0% vs 0.8%)', filer: 0, nonFiler: cash * 0.008 },
    { label: 'Bank Profit on Debt (Sec 151: 15% vs 30%)', filer: bank * 0.15, nonFiler: bank * 0.30 },
    { label: 'Dividends (Sec 150: 15% vs 30%)', filer: div * 0.15, nonFiler: div * 0.30 }
  ].map((it) => ({
    label: it.label,
    filerTax: roundPkr(it.filer),
    nonFilerTax: roundPkr(it.nonFiler),
    extraPenalty: roundPkr(it.nonFiler - it.filer)
  }));

  const totalFilerTax = items.reduce((s, x) => s + x.filerTax, 0);
  const totalNonFilerTax = items.reduce((s, x) => s + x.nonFilerTax, 0);

  return {
    items,
    totalFilerTax: roundPkr(totalFilerTax),
    totalNonFilerTax: roundPkr(totalNonFilerTax),
    totalExtraNonFilerLoss: roundPkr(totalNonFilerTax - totalFilerTax)
  };
}

/**
 * Calculates PSX Listed Shares Capital Gains Tax (Section 37A / NCCPL).
 */
export function calculateSharesCgt(
  {
    purchaseCost = 1000000,
    saleProceeds = 1400000,
    brokerageExpenses = 5000,
    acquisitionBand = 'on_or_after_2024', // 'on_or_after_2024' | '2022_to_2024' | '2013_to_2022' | 'before_2013'
    holdingYears = 1,
    isFiler = true
  },
  rules = DEFAULT_GROUP_A_RULES
) {
  const cost = toNonNegativeNumber(purchaseCost, 0);
  const proceeds = toNonNegativeNumber(saleProceeds, 0);
  const exp = toNonNegativeNumber(brokerageExpenses, 0);
  const netGain = Math.max(0, proceeds - cost - exp);

  let filerRate = 0.15;
  let nonFilerRate = 0.30;

  if (acquisitionBand === 'before_2013') {
    filerRate = 0;
    nonFilerRate = 0;
  } else if (acquisitionBand === '2013_to_2022') {
    filerRate = rules.sharesCgt['2013_to_2022'].filer;
    nonFilerRate = rules.sharesCgt['2013_to_2022'].nonFiler;
  } else if (acquisitionBand === '2022_to_2024') {
    const yrs = toNonNegativeNumber(holdingYears, 1);
    const band =
      rules.sharesCgt['2022_to_2024'].find((b) => b.maxYears === null || yrs <= b.maxYears) ||
      rules.sharesCgt['2022_to_2024'][rules.sharesCgt['2022_to_2024'].length - 1];
    filerRate = band.filer;
    nonFilerRate = band.nonFiler;
  } else {
    filerRate = rules.sharesCgt.on_or_after_2024.filer;
    nonFilerRate = rules.sharesCgt.on_or_after_2024.nonFiler;
  }

  const applicableRate = isFiler ? filerRate : nonFilerRate;
  const cgtAmount = netGain * applicableRate;

  return {
    acquisitionBand,
    isFiler,
    netGain: roundPkr(netGain),
    applicableRate: roundDecimals(applicableRate, 4),
    cgtAmount: roundPkr(cgtAmount),
    netProfitAfterTax: roundPkr(netGain - cgtAmount),
    filerTax: roundPkr(netGain * filerRate),
    nonFilerTax: roundPkr(netGain * nonFilerRate)
  };
}

/**
 * Calculates Third Schedule Tax Depreciation & Section 23 Initial Allowance.
 */
export function calculateTaxDepreciation(
  {
    assetClassId = 'plant_machinery',
    assetCost = 2000000,
    isNewEligibleAsset = true
  },
  rules = DEFAULT_GROUP_A_RULES
) {
  const cost = toNonNegativeNumber(assetCost, 0);
  const cls =
    rules.depreciationThirdSchedule.find((a) => a.id === assetClassId) ||
    rules.depreciationThirdSchedule[0];

  const initialAllowance = isNewEligibleAsset ? cost * cls.initialAllowanceRate : 0;
  const remainingForNormalDep = cost - initialAllowance;
  const normalDepreciation = remainingForNormalDep * cls.normalRate;
  const totalYear1Allowance = initialAllowance + normalDepreciation;
  const closingWdv = cost - totalYear1Allowance;

  return {
    assetLabel: cls.label,
    assetCost: roundPkr(cost),
    initialAllowanceRate: cls.initialAllowanceRate,
    initialAllowance: roundPkr(initialAllowance),
    normalRate: cls.normalRate,
    normalDepreciation: roundPkr(normalDepreciation),
    totalYear1Allowance: roundPkr(totalYear1Allowance),
    closingWdv: roundPkr(closingWdv)
  };
}

/**
 * Calculates Punjab Professional Tax across categories and arrears years.
 */
export function calculateProfessionalTax(
  { categoryId = 'professional_firm', numberOfYears = 1 },
  rules = DEFAULT_GROUP_A_RULES
) {
  const cat =
    rules.punjabProfessionalTax.find((c) => c.id === categoryId) ||
    rules.punjabProfessionalTax[0];
  const years = Math.max(1, Math.round(Number(numberOfYears) || 1));

  return {
    categoryLabel: cat.label,
    annualFee: roundPkr(cat.annualFee),
    numberOfYears: years,
    totalPayable: roundPkr(cat.annualFee * years)
  };
}

/**
 * Calculates Daraz E-Commerce order profit & FBR 1% Small Shopkeepers Turnover Tax comparison.
 */
export function calculateEcommerceTax({
  sellingPrice = 5000,
  productCost = 2800,
  commissionPct = 12,
  shippingAndPackaging = 250,
  isRegisteredForGst = false,
  annualTurnover = 12000000
}) {
  const price = toNonNegativeNumber(sellingPrice, 0);
  const cost = toNonNegativeNumber(productCost, 0);
  const commRate = toNonNegativeNumber(commissionPct, 0) / 100;
  const ship = toNonNegativeNumber(shippingAndPackaging, 0);
  const turnover = toNonNegativeNumber(annualTurnover, 0);

  const commissionFee = price * commRate;
  const paymentHandlingFee = price * 0.02;
  const gstOnCommission = (commissionFee + paymentHandlingFee) * 0.16;
  const onlineSalesTax = isRegisteredForGst ? price * 0.18 : price * 0.02;
  const totalDeductions = commissionFee + paymentHandlingFee + gstOnCommission + ship + onlineSalesTax;
  const netProfitPerOrder = price - cost - totalDeductions;
  const profitMarginPct = price > 0 ? (netProfitPerOrder / price) * 100 : 0;
  const shopkeepers1PctTax = turnover * 0.01;

  return {
    sellingPrice: roundPkr(price),
    commissionFee: roundPkr(commissionFee),
    paymentHandlingFee: roundPkr(paymentHandlingFee),
    gstOnCommission: roundPkr(gstOnCommission),
    onlineSalesTax: roundPkr(onlineSalesTax),
    totalDeductions: roundPkr(totalDeductions),
    netProfitPerOrder: roundPkr(netProfitPerOrder),
    profitMarginPct: roundDecimals(profitMarginPct, 2),
    shopkeepers1PctAnnualTax: roundPkr(shopkeepers1PctTax)
  };
}
