import { roundDecimals, roundPkr, toNonNegativeNumber } from './utils.js';

export const DEFAULT_UTILITY_BILLS_RULES = {
  discos: [
    'LESCO (Lahore)', 'IESCO (Islamabad)', 'MEPCO (Multan)', 'GEPCO (Gujranwala)',
    'FESCO (Faisalabad)', 'PESCO (Peshawar)', 'HESCO (Hyderabad)', 'SEPCO (Sukkur)',
    'QESCO (Quetta)', 'HAZECO (Hazara)', 'TESCO (Tribal)', 'K-Electric (Karachi)'
  ],
  domesticElectricity: {
    defaultFpa: 2.86,
    defaultQta: 1.1948,
    fcUnprotected: 3.23,
    fcProtected: 0.43,
    dutyRate: 0.015,
    gstRate: 0.18,
    nonFiler235Threshold: 25000,
    nonFiler235Rate: 0.075,
    lifelineRates: { upto50: 3.95, '51to100': 7.74 },
    protectedSlabs: [
      { max: 100, rate: 10.54, fixedPerKw: 200 },
      { max: 200, rate: 13.01, fixedPerKw: 300 }
    ],
    unprotectedSlabs: [
      { max: 100, rate: 22.44, fixedPerKw: 200 },
      { max: 200, rate: 28.91, fixedPerKw: 300 },
      { max: 300, rate: 33.10, fixedPerKw: 375 },
      { max: 400, rate: 37.99, fixedPerKw: 400 },
      { max: 500, rate: 40.20, fixedPerKw: 500 },
      { max: 600, rate: 41.62, fixedPerKw: 600 },
      { max: 700, rate: 42.76, fixedPerKw: 675 },
      { max: null, rate: 47.69, fixedPerKw: 675 }
    ]
  },
  commercialElectricity: {
    under5kwRate: 37.44,
    under5kwFixed: 1000,
    over5kwSingleRate: 39.76,
    over5kwPeakRate: 43.82,
    over5kwOffPeakRate: 35.15,
    over5kwFixedPerKw: 1250,
    furtherTaxRate: 0.04,
    fcRate: 3.23,
    gstRate: 0.18
  },
  gasOgra: {
    defaultGcv: 942,
    meterRent30Days: 40,
    gstRate: 0.18,
    protectedFixed30Days: 600,
    nonProtectedFixedLow: 1500,
    nonProtectedFixedHigh: 3000,
    protectedSlabs: [
      { maxHm3: 0.25, ratePerMmbtu: 200 },
      { maxHm3: 0.50, ratePerMmbtu: 250 },
      { maxHm3: 0.60, ratePerMmbtu: 300 },
      { maxHm3: 0.90, ratePerMmbtu: 350 }
    ],
    nonProtectedSlabs: [
      { maxHm3: 0.25, ratePerMmbtu: 500 },
      { maxHm3: 0.60, ratePerMmbtu: 850 },
      { maxHm3: 1.00, ratePerMmbtu: 1250 },
      { maxHm3: 1.50, ratePerMmbtu: 1450 },
      { maxHm3: 2.00, ratePerMmbtu: 1900 },
      { maxHm3: 3.00, ratePerMmbtu: 3300 },
      { maxHm3: 4.00, ratePerMmbtu: 3800 },
      { maxHm3: null, ratePerMmbtu: 4200 }
    ]
  },
  solar: {
    peakImportRate: 46.85,
    offPeakImportRate: 34.53,
    fixedPerHalfKw: 675,
    defaultNetBillingBuyback: 10,
    defaultNetMeteringBuyback: 26
  }
};

function computeSection235ForMonth(billBeforeTax, connectionType, isFiler) {
  const bill = toNonNegativeNumber(billBeforeTax, 0);
  if (connectionType === 'domestic') {
    if (isFiler || bill < 25000) return 0;
    return bill * 0.075;
  }
  if (bill <= 500) return 0;
  if (bill <= 20000) return bill * 0.10;
  // Commercial: Rs. 1,950 + 12% above Rs. 20,000; Industrial: Rs. 1,950 + 5% above Rs. 20,000
  const excessRate = connectionType === 'industrial' ? 0.05 : 0.12;
  return 1950 + (bill - 20000) * excessRate;
}

/**
 * 1. Calculates Section 235 Annual Electricity Bill Income Tax Certificate (12-Month Schedule)
 * and determines Minimum vs Adjustable status under Section 235(4).
 */
export function calculateElectricityTaxCert({
  taxYear = '2026-27',
  connectionType = 'commercial', // 'domestic' | 'commercial' | 'industrial'
  consumerType = 'individual_aop', // 'individual_aop' | 'company'
  monthlyBillBeforeTax = 45000,
  isFiler = true,
  disco = 'LESCO (Lahore)'
}) {
  const bill = toNonNegativeNumber(monthlyBillBeforeTax, 0);
  const monthlySec235 = computeSection235ForMonth(bill, connectionType, isFiler);
  const annualSec235 = monthlySec235 * 12;

  let taxNature = 'Adjustable';
  if (connectionType === 'domestic' && monthlySec235 === 0) {
    taxNature = 'Exempt (ATL Filer or bill below Rs. 25,000)';
  } else if (consumerType === 'company') {
    taxNature = '100% Adjustable (Company — Sec 235(4))';
  } else if (connectionType !== 'domestic' && bill <= 30000) {
    taxNature = 'Minimum Tax (Non-refundable — Individual/AOP bill <= Rs. 30,000/mo)';
  } else {
    taxNature = 'Adjustable Tax Credit (Individual/AOP bill > Rs. 30,000/mo)';
  }

  return {
    taxYear,
    disco,
    connectionType,
    consumerType,
    isFiler,
    monthlyBillBeforeTax: roundPkr(bill),
    monthlySec235Tax: roundPkr(monthlySec235),
    annualSec235Tax: roundPkr(annualSec235),
    taxNature
  };
}

/**
 * 2. Calculates Pakistan Domestic Electricity Bill (NEPRA National Uniform Tariff — All 12 DISCOs).
 */
export function calculateDomesticElectricityBill(
  {
    disco = 'LESCO (Lahore)',
    units = 350,
    consumerCategory = 'unprotected', // 'unprotected' | 'protected' | 'lifeline'
    sanctionedLoadKw = 2,
    fpaPerUnit = 2.86,
    qtaPerUnit = 1.1948,
    includeFcSurcharge = true,
    includeDuty = true,
    isFiler = true
  },
  rules = DEFAULT_UTILITY_BILLS_RULES
) {
  const r = rules.domesticElectricity;
  const kwh = toNonNegativeNumber(units, 0);
  const load = Math.max(1, toNonNegativeNumber(sanctionedLoadKw, 2));
  const fpaRate = Number(fpaPerUnit) || 0;
  const qtaRate = Number(qtaPerUnit) || 0;

  let energyCost = 0;
  let fixedCharges = 0;
  let fcRate = 0;

  if (consumerCategory === 'lifeline' && kwh <= 100) {
    energyCost = kwh <= 50 ? kwh * r.lifelineRates.upto50 : kwh * r.lifelineRates['51to100'];
    fixedCharges = 0;
    fcRate = 0;
  } else if (consumerCategory === 'protected' && kwh <= 200) {
    // Protected gets 1-slab benefit: first 100 @ 10.54, remainder @ 13.01
    if (kwh <= 100) {
      energyCost = kwh * r.protectedSlabs[0].rate;
      fixedCharges = load * r.protectedSlabs[0].fixedPerKw;
    } else {
      energyCost = 100 * r.protectedSlabs[0].rate + (kwh - 100) * r.protectedSlabs[1].rate;
      fixedCharges = load * r.protectedSlabs[1].fixedPerKw;
    }
    fcRate = includeFcSurcharge ? r.fcProtected : 0;
  } else {
    const slab =
      r.unprotectedSlabs.find((s) => s.max === null || kwh <= s.max) ||
      r.unprotectedSlabs[r.unprotectedSlabs.length - 1];
    energyCost = kwh * slab.rate;
    fixedCharges = load * slab.fixedPerKw;
    fcRate = includeFcSurcharge ? r.fcUnprotected : 0;
  }

  const fcSurcharge = kwh * fcRate;
  const qtaAmount = kwh * qtaRate;
  const fpaAmount = kwh * fpaRate;
  const electricitySubtotal = energyCost + fcSurcharge + qtaAmount + fixedCharges + fpaAmount;

  const dutyOnEnergy = includeDuty ? (energyCost + qtaAmount) * r.dutyRate : 0;
  const dutyOnFpa = includeDuty ? fpaAmount * r.dutyRate : 0;
  const totalDuty = dutyOnEnergy + dutyOnFpa;

  const gstOnEnergy = (energyCost + fcSurcharge + qtaAmount + fixedCharges + dutyOnEnergy) * r.gstRate;
  const gstOnFpa = (fpaAmount + dutyOnFpa) * r.gstRate;
  const totalGst = gstOnEnergy + gstOnFpa;

  const billBeforeIncomeTax = electricitySubtotal + totalDuty + totalGst;
  const incomeTaxSec235 =
    !isFiler && billBeforeIncomeTax >= r.nonFiler235Threshold
      ? billBeforeIncomeTax * r.nonFiler235Rate
      : 0;

  const totalGovernmentCharges = totalDuty + totalGst + incomeTaxSec235;
  const totalPayable = billBeforeIncomeTax + incomeTaxSec235;
  const avgPerUnit = kwh > 0 ? totalPayable / kwh : 0;
  const lpsBase = energyCost + fcSurcharge + qtaAmount + fixedCharges;

  return {
    disco,
    units: kwh,
    consumerCategory,
    energyCost: roundPkr(energyCost),
    fcSurcharge: roundPkr(fcSurcharge),
    qtaAmount: roundPkr(qtaAmount),
    fixedCharges: roundPkr(fixedCharges),
    fpaAmount: roundPkr(fpaAmount),
    electricitySubtotal: roundPkr(electricitySubtotal),
    electricityDuty: roundPkr(totalDuty),
    salesTaxGst: roundPkr(totalGst),
    incomeTaxSec235: roundPkr(incomeTaxSec235),
    totalGovernmentCharges: roundPkr(totalGovernmentCharges),
    totalPayable: roundPkr(totalPayable),
    averagePerUnit: roundDecimals(avgPerUnit, 2),
    lateSurcharge5Pct: roundPkr(lpsBase * 0.05),
    lateSurcharge10Pct: roundPkr(lpsBase * 0.10)
  };
}

/**
 * 3. Calculates Commercial Electricity Bill (A-2 Tariff + 4% Further Tax + Mandatory Sec 235 Income Tax).
 */
export function calculateCommercialElectricityBill(
  {
    disco = 'LESCO (Lahore)',
    sanctionedLoadKw = 4,
    units = 600,
    offPeakUnits = 0,
    isPeakOffPeakMeter = false,
    isRegisteredForGst = false,
    fpaPerUnit = 2.86,
    qtaPerUnit = 1.1948,
    includeDuty = false
  },
  rules = DEFAULT_UTILITY_BILLS_RULES
) {
  const c = rules.commercialElectricity;
  const load = Math.max(1, toNonNegativeNumber(sanctionedLoadKw, 4));
  const peakOrSingleUnits = toNonNegativeNumber(units, 0);
  const offPeak = isPeakOffPeakMeter && load >= 5 ? toNonNegativeNumber(offPeakUnits, 0) : 0;
  const totalUnits = peakOrSingleUnits + offPeak;

  let energyCost = 0;
  let fixedCharges = 0;

  if (load < 5) {
    energyCost = totalUnits * c.under5kwRate;
    fixedCharges = c.under5kwFixed;
  } else {
    fixedCharges = load * 0.25 * c.over5kwFixedPerKw; // minimum 25% of sanctioned load
    energyCost = isPeakOffPeakMeter
      ? peakOrSingleUnits * c.over5kwPeakRate + offPeak * c.over5kwOffPeakRate
      : totalUnits * c.over5kwSingleRate;
  }

  const fcSurcharge = totalUnits * c.fcRate;
  const qtaAmount = totalUnits * (Number(qtaPerUnit) || 0);
  const fpaAmount = totalUnits * (Number(fpaPerUnit) || 0);
  const electricitySubtotal = energyCost + fixedCharges + fcSurcharge + qtaAmount + fpaAmount;

  const duty = includeDuty ? (energyCost + qtaAmount + fpaAmount) * 0.015 : 0;
  const gstBase = electricitySubtotal + duty;
  const salesTaxGst = gstBase * c.gstRate;
  const furtherTax4Pct = !isRegisteredForGst ? gstBase * c.furtherTaxRate : 0;

  const billBefore235 = electricitySubtotal + duty + salesTaxGst + furtherTax4Pct;
  const incomeTaxSec235 = computeSection235ForMonth(billBefore235, 'commercial', true);
  const totalPayable = billBefore235 + incomeTaxSec235;

  return {
    disco,
    totalUnits,
    tariffTier: load < 5 ? 'A-2(a) Below 5 kW' : 'A-2(b/c) 5 kW & Above',
    energyCost: roundPkr(energyCost),
    fixedCharges: roundPkr(fixedCharges),
    adjustmentsAndFc: roundPkr(fcSurcharge + qtaAmount + fpaAmount),
    salesTaxGst: roundPkr(salesTaxGst),
    furtherTax4Pct: roundPkr(furtherTax4Pct),
    incomeTaxSec235: roundPkr(incomeTaxSec235),
    totalPayable: roundPkr(totalPayable),
    averagePerUnit: totalUnits > 0 ? roundDecimals(totalPayable / totalUnits, 2) : 0
  };
}

/**
 * 4. Calculates Pakistan Domestic Gas Bill (SNGPL / SSGC — OGRA Slabs, Pro-Rata Fixed Charges & 18% GST).
 */
export function calculateGasBill(
  {
    company = 'SNGPL',
    hm3 = 1.2,
    consumerType = 'non_protected', // 'non_protected' | 'protected'
    gcv = 942,
    billingDays = 30
  },
  rules = DEFAULT_UTILITY_BILLS_RULES
) {
  const g = rules.gasOgra;
  const vol = toNonNegativeNumber(hm3, 0);
  const gcvVal = toNonNegativeNumber(gcv, g.defaultGcv);
  const days = Math.max(1, toNonNegativeNumber(billingDays, 30));
  const dayFactor = days / 30;

  // Formula: MMBTU = (hm3 * 100 / 28.17385) * GCV / 1000
  const mmbtu = ((vol * 100) / 28.17385) * (gcvVal / 1000);

  let gasCharges = 0;
  let fixedCharges = 0;
  let appliedRate = 0;

  if (consumerType === 'protected' && vol <= 0.9 * dayFactor) {
    const slabs = g.protectedSlabs;
    const matched = slabs.find((s) => vol <= s.maxHm3 * dayFactor) || slabs[slabs.length - 1];
    appliedRate = matched.ratePerMmbtu;
    gasCharges = mmbtu * appliedRate;
    fixedCharges = g.protectedFixed30Days * dayFactor;
  } else {
    const slabs = g.nonProtectedSlabs;
    const matched = slabs.find((s) => s.maxHm3 === null || vol <= s.maxHm3 * dayFactor) || slabs[slabs.length - 1];
    appliedRate = matched.ratePerMmbtu;
    gasCharges = mmbtu * appliedRate;
    fixedCharges = (vol <= 1.5 * dayFactor ? g.nonProtectedFixedLow : g.nonProtectedFixedHigh) * dayFactor;
  }

  const meterRent = g.meterRent30Days * dayFactor;
  const subtotal = gasCharges + fixedCharges + meterRent;
  const gst = subtotal * g.gstRate;
  const exactTotal = subtotal + gst;
  const payableWithinDueDate = Math.round(exactTotal / 10) * 10;

  return {
    company,
    hm3: roundDecimals(vol, 3),
    mmbtu: roundDecimals(mmbtu, 4),
    appliedRatePerMmbtu: appliedRate,
    gasCharges: roundPkr(gasCharges),
    fixedCharges: roundPkr(fixedCharges),
    meterRent: roundPkr(meterRent),
    gst: roundPkr(gst),
    totalPayable: payableWithinDueDate,
    afterDueDate: roundPkr(payableWithinDueDate * 1.10)
  };
}

/**
 * 5. Calculates Solar Net Billing (Feb 2026 NEPRA Prosumer Regs) vs Legacy Net Metering (S.R.O. 547(I)/2026).
 */
export function calculateSolarNetMetering(
  {
    regime = 'net_billing', // 'net_billing' | 'net_metering'
    peakImported = 120,
    offPeakImported = 380,
    exportedUnits = 600,
    sanctionedLoadKw = 10,
    buybackRate = 10,
    systemCostPkr = 1400000
  },
  rules = DEFAULT_UTILITY_BILLS_RULES
) {
  const s = rules.solar;
  const peak = toNonNegativeNumber(peakImported, 0);
  const offPeak = toNonNegativeNumber(offPeakImported, 0);
  const exp = toNonNegativeNumber(exportedUnits, 0);
  const load = Math.max(1, toNonNegativeNumber(sanctionedLoadKw, 10));
  const bb = toNonNegativeNumber(buybackRate, regime === 'net_billing' ? s.defaultNetBillingBuyback : s.defaultNetMeteringBuyback);
  const sysCost = toNonNegativeNumber(systemCostPkr, 0);

  const fixedCharges = s.fixedPerHalfKw * (load * 0.5);
  const nonSolarBill = peak * s.peakImportRate + offPeak * s.offPeakImportRate + fixedCharges;

  let netBill = 0;
  let exportCredit = 0;

  if (regime === 'net_billing') {
    exportCredit = exp * bb;
    netBill = peak * s.peakImportRate + offPeak * s.offPeakImportRate + fixedCharges - exportCredit;
  } else {
    // Net metering: exports offset off-peak first, then peak; remaining surplus credited at buyback
    const offPeakRem = Math.max(0, offPeak - exp);
    const expAfterOffPeak = Math.max(0, exp - offPeak);
    const peakRem = Math.max(0, peak - expAfterOffPeak);
    const surplusUnits = Math.max(0, expAfterOffPeak - peak);
    exportCredit = surplusUnits * bb;
    netBill = peakRem * s.peakImportRate + offPeakRem * s.offPeakImportRate + fixedCharges - exportCredit;
  }

  const monthlySavings = nonSolarBill - netBill;
  const paybackYears = monthlySavings > 0 && sysCost > 0 ? sysCost / (monthlySavings * 12) : 0;

  return {
    regime,
    nonSolarMonthlyCost: roundPkr(nonSolarBill),
    fixedCharges: roundPkr(fixedCharges),
    exportCredit: roundPkr(exportCredit),
    netMonthlyBill: roundPkr(netBill), // negative = credit carried forward
    monthlySavings: roundPkr(monthlySavings),
    estimatedPaybackYears: roundDecimals(paybackYears, 1)
  };
}
