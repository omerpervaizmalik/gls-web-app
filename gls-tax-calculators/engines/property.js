import { DEFAULT_PROPERTY_RULES } from './default-rules.js';
import { roundDecimals, roundPkr, toNonNegativeNumber } from './utils.js';

/**
 * Calculates Pakistan FBR Property Transfer Taxes (Buyer Sec 236K, Seller Sec 236C)
 * alongside provincial Stamp Duty, CVT, TIP, Registration Fee, and PLRA charges.
 */
export function calculatePropertyTransferTax(
  {
    declaredPrice = 0,
    fbrValue = 0,
    dcValue = 0,
    taxYear = '2026-27', // '2026-27' | '2025-26'
    province = 'punjab', // 'punjab' | 'islamabad' | 'sindh' | 'kpk'
    area = 'urban',      // 'urban' | 'rural'
    buyerStatus = 'filer',  // 'filer' | 'non_filer' | 'overseas'
    sellerStatus = 'filer'  // 'filer' | 'non_filer' | 'overseas'
  },
  rules = DEFAULT_PROPERTY_RULES
) {
  const price = toNonNegativeNumber(declaredPrice, 0);
  const fbr = toNonNegativeNumber(fbrValue, 0);
  const dc = toNonNegativeNumber(dcValue, 0);

  // Federal 236K & 236C apply on the highest of Declared Price, FBR Value, or DC Value
  const federalBaseValue = Math.max(price, fbr, dc);
  // Provincial levies typically use DC valuation or declared price (whichever is higher)
  const provincialBaseValue = Math.max(price, dc);

  const provinceConfig = rules.provinces[province];
  if (!provinceConfig) {
    throw new Error(`Unsupported province: ${province}`);
  }
  const areaRates = provinceConfig[area] || provinceConfig.urban;

  const prior2025 = rules.historicalComparison && rules.historicalComparison['2025-26'];
  const findValSlab = (slabs, val) =>
    slabs.find((s) => s.maxValue === null || val <= s.maxValue) || slabs[slabs.length - 1];

  // Buyer Sec 236K
  let buyer236KRate = 0;
  let buyer236KLabel = '';
  const kRules = rules.federal.section236K_buyer;
  if (taxYear === '2025-26' && prior2025 && (buyerStatus === 'filer' || buyerStatus === 'overseas')) {
    const s = findValSlab(prior2025.buyer236KFilerSlabs, federalBaseValue);
    buyer236KRate = s.rate;
    buyer236KLabel = `${s.label} (FY 2025-26)`;
  } else if (buyerStatus === 'filer') {
    buyer236KRate = kRules.filer.flatRate;
    buyer236KLabel = kRules.filer.label;
  } else if (buyerStatus === 'overseas') {
    buyer236KRate = kRules.overseas.flatRate;
    buyer236KLabel = kRules.overseas.label;
  } else {
    const slab = findValSlab(kRules.nonFilerSlabs, federalBaseValue);
    buyer236KRate = slab.rate;
    buyer236KLabel = slab.label;
  }

  // Seller Sec 236C
  const cRules = rules.federal.section236C_seller;
  let seller236CRate = 0;
  let seller236CLabel = '';
  if (taxYear === '2025-26' && prior2025 && (sellerStatus === 'filer' || sellerStatus === 'overseas')) {
    const s = findValSlab(prior2025.seller236CFilerSlabs, federalBaseValue);
    seller236CRate = s.rate;
    seller236CLabel = `${s.label} (FY 2025-26)`;
  } else if (sellerStatus === 'filer') {
    seller236CRate = cRules.filer.flatRate;
    seller236CLabel = cRules.filer.label;
  } else if (sellerStatus === 'overseas') {
    seller236CRate = cRules.overseas.flatRate;
    seller236CLabel = cRules.overseas.label;
  } else {
    seller236CRate = cRules.nonFiler.flatRate;
    seller236CLabel = cRules.nonFiler.label;
  }

  const buyer236KAmount = federalBaseValue * buyer236KRate;
  const seller236CAmount = federalBaseValue * seller236CRate;

  const stampDuty = provincialBaseValue * areaRates.stampDuty;
  const cvt = provincialBaseValue * areaRates.cvt;
  const tip = provincialBaseValue * areaRates.tip;
  const registrationFee = provincialBaseValue * areaRates.registrationFee;
  const plraFixedFee = federalBaseValue > 0 ? areaRates.plraFixedFee : 0;

  const buyerTotal =
    buyer236KAmount + stampDuty + cvt + tip + registrationFee + plraFixedFee;
  const sellerTotal = seller236CAmount;
  const combinedTotal = buyerTotal + sellerTotal;

  return {
    province: provinceConfig.label,
    area,
    federalBaseValue: roundPkr(federalBaseValue),
    provincialBaseValue: roundPkr(provincialBaseValue),
    buyer: {
      status: buyerStatus,
      section236K: {
        rate: buyer236KRate,
        label: buyer236KLabel,
        amount: roundPkr(buyer236KAmount)
      },
      stampDuty: { rate: areaRates.stampDuty, amount: roundPkr(stampDuty) },
      cvt: { rate: areaRates.cvt, amount: roundPkr(cvt) },
      tip: { rate: areaRates.tip, amount: roundPkr(tip) },
      registrationFee: { rate: areaRates.registrationFee, amount: roundPkr(registrationFee) },
      plraFixedFee: roundPkr(plraFixedFee),
      total: roundPkr(buyerTotal),
      effectivePercent: federalBaseValue > 0 ? roundDecimals((buyerTotal / federalBaseValue) * 100, 2) : 0
    },
    seller: {
      status: sellerStatus,
      section236C: {
        rate: seller236CRate,
        label: seller236CLabel,
        amount: roundPkr(seller236CAmount)
      },
      total: roundPkr(sellerTotal),
      effectivePercent: federalBaseValue > 0 ? roundDecimals((sellerTotal / federalBaseValue) * 100, 2) : 0
    },
    combinedTotal: roundPkr(combinedTotal)
  };
}
