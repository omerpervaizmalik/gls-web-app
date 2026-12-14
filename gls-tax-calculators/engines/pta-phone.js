import { DEFAULT_PTA_RULES } from './default-rules.js';
import { roundDecimals, roundPkr, toNonNegativeNumber } from './utils.js';

function computePtaForRoute(usdValue, exchangeRate, route, isFiler, rules) {
  const customsValuePkr = usdValue * exchangeRate;
  const slab =
    rules.usdSlabs.find((s) => s.maxUsd === null || usdValue <= s.maxUsd) ||
    rules.usdSlabs[rules.usdSlabs.length - 1];

  const isPassport = route === 'passport';
  const customsDuty = usdValue > 0 ? slab.customsDuty : 0;
  const regulatoryDuty = usdValue > 0 ? slab.regulatoryDuty : 0;
  const acd = !isPassport && usdValue > 0 ? customsValuePkr * rules.cnicAcdRate : 0;

  const salesTaxRate =
    usdValue > rules.salesTaxHighThresholdUsd ? rules.salesTaxHighRate : rules.salesTaxLowRate;
  const salesTaxBase = customsValuePkr + customsDuty + regulatoryDuty + acd;
  const salesTax = usdValue > 0 ? salesTaxBase * salesTaxRate : 0;

  const whtIncomeTax =
    !isPassport && usdValue > 0 ? slab.whtFiler * (isFiler ? 1 : 2) : 0;
  const mobileLevy = usdValue > 0 ? slab.mobileLevy : 0;

  const totalTax =
    customsDuty + regulatoryDuty + acd + salesTax + whtIncomeTax + mobileLevy;

  return {
    customsValuePkr: roundPkr(customsValuePkr),
    customsDuty: roundPkr(customsDuty),
    regulatoryDuty: roundPkr(regulatoryDuty),
    additionalCustomsDuty: roundPkr(acd),
    salesTaxRate,
    salesTax: roundPkr(salesTax),
    withholdingIncomeTax: roundPkr(whtIncomeTax),
    mobileLevy: roundPkr(mobileLevy),
    totalTax: roundPkr(totalTax)
  };
}

/**
 * Estimates PTA / FBR Mobile Device Registration Tax (Passport vs CNIC, Filer vs Non-Filer).
 */
export function calculatePtaPhoneTax(
  {
    customsValueUsd = 500,
    exchangeRate = 278,
    route = 'passport', // 'passport' | 'cnic'
    isFiler = true,
    deviceName = 'Custom Phone'
  },
  rules = DEFAULT_PTA_RULES
) {
  const usd = toNonNegativeNumber(customsValueUsd, 0);
  const rate = toNonNegativeNumber(exchangeRate, rules.defaultExchangeRate);

  const passportCalc = computePtaForRoute(usd, rate, 'passport', isFiler, rules);
  const cnicCalc = computePtaForRoute(usd, rate, 'cnic', isFiler, rules);
  const selected = route === 'passport' ? passportCalc : cnicCalc;

  return {
    deviceName,
    customsValueUsd: roundDecimals(usd, 2),
    exchangeRate: roundDecimals(rate, 2),
    route,
    isFiler,
    ...selected,
    comparison: {
      passportTotal: passportCalc.totalTax,
      cnicTotal: cnicCalc.totalTax,
      passportSavings: roundPkr(cnicCalc.totalTax - passportCalc.totalTax)
    }
  };
}
