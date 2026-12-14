import { roundDecimals, roundPkr, toNonNegativeNumber } from './utils.js';

export const DEFAULT_PHASE3_RULES = {
  customsPresets: [
    { id: 'electronics', label: 'Electronics / Appliances', cd: 0.20, rd: 0.05, acd: 0.06, st: 0.18, vat: 0.03, whtFiler: 0.06 },
    { id: 'machinery', label: 'Industrial Machinery / Plant', cd: 0.03, rd: 0.0, acd: 0.02, st: 0.18, vat: 0.03, whtFiler: 0.02 },
    { id: 'raw_material', label: 'Industrial Raw Materials', cd: 0.11, rd: 0.0, acd: 0.02, st: 0.18, vat: 0.03, whtFiler: 0.02 },
    { id: 'consumer_goods', label: 'General Commercial Goods', cd: 0.20, rd: 0.10, acd: 0.06, st: 0.18, vat: 0.03, whtFiler: 0.06 },
    { id: 'auto_parts', label: 'Auto Parts & Accessories', cd: 0.20, rd: 0.15, acd: 0.07, st: 0.18, vat: 0.03, whtFiler: 0.06 }
  ],
  vehicleSlabs: [
    { id: 'upto_1000', label: 'Up to 1000 cc', sec234Filer: 800, sec234NonFiler: 1600, tokenBase: { punjab: 1800, islamabad: 1500, sindh: 1500, kpk: 1500 }, sec231BRateFiler: 0.005, sec231BRateNonFiler: 0.015 },
    { id: '1001_1300', label: '1001 cc – 1300 cc', sec234Filer: 1500, sec234NonFiler: 3000, tokenBase: { punjab: 3000, islamabad: 2500, sindh: 2400, kpk: 2200 }, sec231BRateFiler: 0.01, sec231BRateNonFiler: 0.03 },
    { id: '1301_1500', label: '1301 cc – 1500 cc', sec234Filer: 2500, sec234NonFiler: 5000, tokenBase: { punjab: 4500, islamabad: 4000, sindh: 3600, kpk: 3500 }, sec231BRateFiler: 0.015, sec231BRateNonFiler: 0.045 },
    { id: '1501_2000', label: '1501 cc – 2000 cc', sec234Filer: 4500, sec234NonFiler: 9000, tokenBase: { punjab: 7500, islamabad: 6500, sindh: 6000, kpk: 5500 }, sec231BRateFiler: 0.02, sec231BRateNonFiler: 0.06 },
    { id: '2001_2500', label: '2001 cc – 2500 cc', sec234Filer: 6000, sec234NonFiler: 12000, tokenBase: { punjab: 12000, islamabad: 10000, sindh: 9500, kpk: 9000 }, sec231BRateFiler: 0.06, sec231BRateNonFiler: 0.18 },
    { id: 'above_2500', label: 'Above 2500 cc', sec234Filer: 10000, sec234NonFiler: 20000, tokenBase: { punjab: 18000, islamabad: 15000, sindh: 14000, kpk: 13000 }, sec231BRateFiler: 0.08, sec231BRateNonFiler: 0.24 }
  ]
};

/**
 * Calculates Pakistan cascading import Customs Duty & Taxes (CD -> RD -> ACD -> ST -> VAT -> Sec 148).
 */
export function calculateCustomsDuty(
  {
    cifValueUsd = 5000,
    exchangeRate = 278,
    presetId = 'electronics',
    isCommercialImporter = true,
    isFiler = true
  },
  rules = DEFAULT_PHASE3_RULES
) {
  const usd = toNonNegativeNumber(cifValueUsd, 0);
  const rate = toNonNegativeNumber(exchangeRate, 278);
  const preset = rules.customsPresets.find((p) => p.id === presetId) || rules.customsPresets[0];

  const cifPkr = usd * rate;
  const customsDuty = cifPkr * preset.cd;
  const regulatoryDuty = cifPkr * preset.rd;
  const acd = cifPkr * preset.acd;

  const dutyPaidValue = cifPkr + customsDuty + regulatoryDuty + acd;
  const salesTax = dutyPaidValue * preset.st;
  const valueAdditionTax = isCommercialImporter ? dutyPaidValue * preset.vat : 0;

  const whtRate = isFiler ? preset.whtFiler : preset.whtFiler * 2;
  const incomeTaxBase = dutyPaidValue + salesTax + valueAdditionTax;
  const incomeTaxSec148 = incomeTaxBase * whtRate;

  const totalDutiesAndTaxes =
    customsDuty + regulatoryDuty + acd + salesTax + valueAdditionTax + incomeTaxSec148;
  const totalLandedCost = cifPkr + totalDutiesAndTaxes;

  return {
    presetLabel: preset.label,
    cifPkr: roundPkr(cifPkr),
    customsDuty: roundPkr(customsDuty),
    regulatoryDuty: roundPkr(regulatoryDuty),
    acd: roundPkr(acd),
    salesTax: roundPkr(salesTax),
    valueAdditionTax: roundPkr(valueAdditionTax),
    incomeTaxSec148: roundPkr(incomeTaxSec148),
    whtRate: roundDecimals(whtRate, 4),
    totalDutiesAndTaxes: roundPkr(totalDutiesAndTaxes),
    totalLandedCost: roundPkr(totalLandedCost),
    effectiveTaxBurdenPct: cifPkr > 0 ? roundDecimals((totalDutiesAndTaxes / cifPkr) * 100, 2) : 0
  };
}

/**
 * Calculates annual provincial Motor Vehicle Token Tax + Sec 234 Advance Tax,
 * plus optional Sec 231B Advance Tax on purchase/registration.
 */
export function calculateVehicleTax(
  {
    engineSlabId = '1301_1500',
    province = 'punjab', // 'punjab' | 'islamabad' | 'sindh' | 'kpk'
    isFiler = true,
    vehicleInvoiceValue = 4500000
  },
  rules = DEFAULT_PHASE3_RULES
) {
  const slab = rules.vehicleSlabs.find((s) => s.id === engineSlabId) || rules.vehicleSlabs[0];
  const invoice = toNonNegativeNumber(vehicleInvoiceValue, 0);

  const provincialToken = slab.tokenBase[province] || slab.tokenBase.punjab;
  const sec234Tax = isFiler ? slab.sec234Filer : slab.sec234NonFiler;
  const totalAnnualToken = provincialToken + sec234Tax;

  const sec231BRate = isFiler ? slab.sec231BRateFiler : slab.sec231BRateNonFiler;
  const sec231BTax = invoice * sec231BRate;

  const filerAnnual = provincialToken + slab.sec234Filer;
  const nonFilerAnnual = provincialToken + slab.sec234NonFiler;
  const filer231B = invoice * slab.sec231BRateFiler;
  const nonFiler231B = invoice * slab.sec231BRateNonFiler;

  return {
    engineSlab: slab.label,
    province,
    isFiler,
    provincialToken: roundPkr(provincialToken),
    sec234Tax: roundPkr(sec234Tax),
    totalAnnualToken: roundPkr(totalAnnualToken),
    sec231BRate: roundDecimals(sec231BRate, 4),
    sec231BTax: roundPkr(sec231BTax),
    comparison: {
      extraNonFilerAnnualToken: roundPkr(nonFilerAnnual - filerAnnual),
      extraNonFiler231B: roundPkr(nonFiler231B - filer231B)
    }
  };
}
