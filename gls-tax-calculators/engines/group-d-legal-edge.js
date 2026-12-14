import { roundDecimals, roundPkr, toNonNegativeNumber } from './utils.js';

export const DEFAULT_GROUP_D_RULES = {
  courtFee: {
    punjab: { label: 'Punjab (Civil / Money Suits)', exemptUpTo: 25000, adValoremRate: 0.075, maxCap: 15000 },
    islamabad: { label: 'Islamabad (ICT)', exemptUpTo: 25000, adValoremRate: 0.075, maxCap: 15000 },
    sindh: { label: 'Sindh (Civil)', exemptUpTo: 25000, adValoremRate: 0.075, maxCap: 15000 }
  },
  zakat: {
    rate: 0.025,
    goldNisabTola: 7.5,
    silverNisabTola: 52.5,
    defaultGoldPerTolaPkr: 280000,
    defaultSilverPerTolaPkr: 3400
  }
};

const EN_ONES = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const EN_TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

const UR_NUMS = [
  'صفر', 'ایک', 'دو', 'تین', 'چار', 'پانچ', 'چھ', 'سات', 'آٹھ', 'نو',
  'دس', 'گیارہ', 'بارہ', 'تیرہ', 'چودہ', 'پندرہ', 'سولہ', 'سترہ', 'اٹھارہ', 'انیس',
  'بیس', 'اکیس', 'بائیس', 'تئیس', 'چوبیس', 'پچیس', 'چھبیس', 'ستائیس', 'اٹھائیس', 'انتیس',
  'تیس', 'اکتیس', 'بتیس', 'تینتیس', 'چونتیس', 'پینتیس', 'چھتیس', 'سینتیس', 'اڑتیس', 'انتالیس',
  'چالیس', 'اکتالیس', 'بیالیس', 'تینتالیس', 'چوالیس', 'پینتالیس', 'چھیالیس', 'سینتالیس', 'اڑتالیس', 'انچاس',
  'پچاس', 'اکیاون', 'باون', 'ترپن', 'چون', 'پچپن', 'چھپن', 'ستاون', 'اٹھاون', 'انسٹھ',
  'ساٹھ', 'اکسٹھ', 'باسٹھ', 'تریسٹھ', 'چونسٹھ', 'پینسٹھ', 'چھیاسٹھ', 'سڑسٹھ', 'اڑسٹھ', 'انہتر',
  'ستر', 'اکہتر', 'بہتر', 'تہتر', 'چوہتر', 'پچھتر', 'چھہتر', 'ستتر', 'اٹھہتر', 'اناسی',
  'اسی', 'اکیاسی', 'بیاسی', 'تراسی', 'چوراسی', 'پچاسی', 'چھیاسی', 'ستاسی', 'اٹھاسی', 'نواسی',
  'نوے', 'اکانوے', 'بانوے', 'ترانوے', 'چورانوے', 'پچانوے', 'چھیانوے', 'ستانوے', 'اٹھانوے', 'ننانوے'
];

function twoDigitsEn(n) {
  if (n < 20) return EN_ONES[n];
  return EN_TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + EN_ONES[n % 10] : '');
}

function threeDigitsEn(n) {
  const h = Math.floor(n / 100);
  const rem = n % 100;
  return (h ? EN_ONES[h] + ' Hundred' + (rem ? ' ' : '') : '') + (rem ? twoDigitsEn(rem) : '');
}

function toPakistaniEnglishWords(num) {
  const n = Math.floor(num);
  if (n === 0) return 'Zero Rupees Only';
  const arab = Math.floor(n / 1000000000);
  const crore = Math.floor((n % 1000000000) / 10000000);
  const lakh = Math.floor((n % 10000000) / 100000);
  const thousand = Math.floor((n % 100000) / 1000);
  const rest = n % 1000;
  const parts = [];
  if (arab) parts.push(threeDigitsEn(arab) + ' Arab');
  if (crore) parts.push(twoDigitsEn(crore) + ' Crore');
  if (lakh) parts.push(twoDigitsEn(lakh) + ' Lakh');
  if (thousand) parts.push(twoDigitsEn(thousand) + ' Thousand');
  if (rest) parts.push(threeDigitsEn(rest));
  return parts.join(' ') + ' Rupees Only';
}

function toUrduWords(num) {
  const n = Math.floor(num);
  if (n === 0) return 'صفر روپے فقط';
  const arab = Math.floor(n / 1000000000);
  const crore = Math.floor((n % 1000000000) / 10000000);
  const lakh = Math.floor((n % 10000000) / 100000);
  const thousand = Math.floor((n % 100000) / 1000);
  const hundred = Math.floor((n % 1000) / 100);
  const rem = n % 100;
  const parts = [];
  if (arab) parts.push((arab < 100 ? UR_NUMS[arab] : arab) + ' ارب');
  if (crore) parts.push(UR_NUMS[crore] + ' کروڑ');
  if (lakh) parts.push(UR_NUMS[lakh] + ' لاکھ');
  if (thousand) parts.push(UR_NUMS[thousand] + ' ہزار');
  if (hundred) parts.push(UR_NUMS[hundred] + ' سو');
  if (rem) parts.push(UR_NUMS[rem]);
  return parts.join(' ') + ' روپے فقط';
}

/**
 * Converts PKR numbers into English (Pakistani Lakh/Crore) & Urdu Nastaliq words for cheques & deeds.
 */
export function convertAmountInWords({ amount = 2575000 }) {
  const safe = Math.min(99999999999, Math.floor(toNonNegativeNumber(amount, 0)));
  return {
    amount: safe,
    englishPakistani: toPakistaniEnglishWords(safe),
    urduWords: toUrduWords(safe)
  };
}

/**
 * Calculates Sunni (Hanafi) Islamic Inheritance (Wirasat) distribution for core primary heirs
 * (Spouse, Father, Mother, Sons, Daughters) after funeral & debt deductions.
 */
export function calculateWirasat({
  netEstate = 10000000,
  deceasedGender = 'male', // 'male' (leaves wives) | 'female' (leaves husband)
  spousesCount = 1, // 0-4 wives if male, 0-1 husband if female
  hasFather = true,
  hasMother = true,
  sons = 2,
  daughters = 1
}) {
  const estate = toNonNegativeNumber(netEstate, 0);
  const nSons = Math.max(0, Math.floor(Number(sons) || 0));
  const nDaughters = Math.max(0, Math.floor(Number(daughters) || 0));
  const hasChildren = nSons + nDaughters > 0;
  const nSpouses =
    deceasedGender === 'male'
      ? Math.min(4, Math.max(0, Math.floor(Number(spousesCount) || 0)))
      : Math.min(1, Math.max(0, Math.floor(Number(spousesCount) || 0)));

  const shares = [];
  let fixedTotal = 0;

  // Spouse fixed share
  if (nSpouses > 0) {
    const spouseShare =
      deceasedGender === 'male'
        ? hasChildren ? 1 / 8 : 1 / 4
        : hasChildren ? 1 / 4 : 1 / 2;
    shares.push({
      heir: deceasedGender === 'male' ? (nSpouses > 1 ? `Wives (${nSpouses} equal)` : 'Wife') : 'Husband',
      heirUr: deceasedGender === 'male' ? (nSpouses > 1 ? `بیویاں (${nSpouses})` : 'بیوی') : 'شوہر',
      count: nSpouses,
      fraction: deceasedGender === 'male' ? (hasChildren ? '1/8' : '1/4') : (hasChildren ? '1/4' : '1/2'),
      shareRatio: spouseShare
    });
    fixedTotal += spouseShare;
  }

  // Mother fixed share
  if (hasMother) {
    const motherShare = hasChildren ? 1 / 6 : 1 / 3;
    shares.push({
      heir: 'Mother',
      heirUr: 'والدہ',
      count: 1,
      fraction: hasChildren ? '1/6' : '1/3',
      shareRatio: motherShare
    });
    fixedTotal += motherShare;
  }

  // Father fixed share (when children exist; otherwise takes residue)
  let fatherFixed = 0;
  if (hasFather && hasChildren) {
    fatherFixed = 1 / 6;
    shares.push({
      heir: 'Father',
      heirUr: 'والد',
      count: 1,
      fraction: '1/6',
      shareRatio: fatherFixed
    });
    fixedTotal += fatherFixed;
  }

  // Daughters without sons take fixed share (1/2 for 1, 2/3 for 2+)
  if (nSons === 0 && nDaughters > 0) {
    const dShare = nDaughters === 1 ? 1 / 2 : 2 / 3;
    shares.push({
      heir: nDaughters === 1 ? 'Daughter' : `Daughters (${nDaughters})`,
      heirUr: nDaughters === 1 ? 'بیٹی' : `بیٹیاں (${nDaughters})`,
      count: nDaughters,
      fraction: nDaughters === 1 ? '1/2' : '2/3',
      shareRatio: dShare
    });
    fixedTotal += dShare;
  }

  // Residue (Asabah) or Awl (proportional adjustment if fixedTotal > 1)
  if (fixedTotal > 1) {
    // Awl proportional scaling
    shares.forEach((s) => { s.shareRatio = s.shareRatio / fixedTotal; });
  } else {
    const residue = Math.max(0, 1 - fixedTotal);
    if (residue > 0.0001) {
      if (nSons > 0) {
        const totalUnits = nSons * 2 + nDaughters;
        shares.push({
          heir: nSons === 1 ? 'Son (Residuary 2:1)' : `Sons (${nSons}, Residuary 2:1)`,
          heirUr: nSons === 1 ? 'بیٹا (عصبہ)' : `بیٹے (${nSons}، عصبہ)`,
          count: nSons,
          fraction: 'Residue',
          shareRatio: residue * ((nSons * 2) / totalUnits)
        });
        if (nDaughters > 0) {
          shares.push({
            heir: nDaughters === 1 ? 'Daughter (Residuary 2:1)' : `Daughters (${nDaughters}, Residuary 2:1)`,
            heirUr: nDaughters === 1 ? 'بیٹی (عصبہ)' : `بیٹیاں (${nDaughters}، عصبہ)`,
            count: nDaughters,
            fraction: 'Residue',
            shareRatio: residue * (nDaughters / totalUnits)
          });
        }
      } else if (hasFather) {
        const existingFather = shares.find((s) => s.heir === 'Father');
        if (existingFather) {
          existingFather.shareRatio += residue;
          existingFather.fraction = '1/6 + Residue';
        } else {
          shares.push({
            heir: 'Father (Residuary)',
            heirUr: 'والد (عصبہ)',
            count: 1,
            fraction: 'Residue',
            shareRatio: residue
          });
        }
      } else if (shares.length > 0) {
        // Radd (return remainder to blood heirs proportionally)
        const bloodHeirs = shares.filter((s) => s.heir !== 'Wife' && !s.heir.startsWith('Wives') && s.heir !== 'Husband');
        const bloodSum = bloodHeirs.reduce((sum, h) => sum + h.shareRatio, 0);
        if (bloodSum > 0) {
          bloodHeirs.forEach((h) => { h.shareRatio += residue * (h.shareRatio / bloodSum); });
        }
      }
    }
  }

  const distribution = shares.map((s) => {
    const totalAmount = estate * s.shareRatio;
    return {
      ...s,
      percent: roundDecimals(s.shareRatio * 100, 2),
      totalAmount: roundPkr(totalAmount),
      perHeirAmount: roundPkr(totalAmount / s.count)
    };
  });

  return {
    netEstate: roundPkr(estate),
    distribution,
    awlApplied: fixedTotal > 1
  };
}

/**
 * Calculates Pakistan Civil Court Fee (Court Fees Act 1870 — Punjab/ICT/Sindh ad valorem 7.5% capped).
 */
export function calculateCourtFee(
  { suitValuation = 500000, province = 'punjab' },
  rules = DEFAULT_GROUP_D_RULES
) {
  const val = toNonNegativeNumber(suitValuation, 0);
  const cfg = rules.courtFee[province] || rules.courtFee.punjab;

  if (val <= cfg.exemptUpTo) {
    return {
      provinceLabel: cfg.label,
      suitValuation: roundPkr(val),
      courtFee: 0,
      isExempt: true,
      capApplied: false,
      note: `Suits valued up to Rs. ${cfg.exemptUpTo.toLocaleString('en-PK')} are exempt from ad valorem court fee.`
    };
  }

  const rawFee = val * cfg.adValoremRate;
  const capped = rawFee > cfg.maxCap;
  const finalFee = Math.min(rawFee, cfg.maxCap);

  return {
    provinceLabel: cfg.label,
    suitValuation: roundPkr(val),
    courtFee: roundPkr(finalFee),
    isExempt: false,
    capApplied: capped,
    note: capped
      ? `Statutory maximum cap of Rs. ${cfg.maxCap.toLocaleString('en-PK')} applied (7.5% ad valorem).`
      : 'Computed at 7.5% ad valorem under Court Fees Act, 1870.'
  };
}

/**
 * Calculates Zakat (2.5%) against Pakistan Silver (52.5 tola) or Gold (7.5 tola) Nisab.
 */
export function calculateZakat(
  {
    cashAndBank = 500000,
    goldTola = 3,
    goldPricePerTola = 280000,
    silverTola = 0,
    silverPricePerTola = 3400,
    investmentsAndInventory = 0,
    deductibleLiabilities = 100000,
    nisabStandard = 'silver' // 'silver' (52.5 tola — recommended for mixed wealth) | 'gold' (7.5 tola)
  },
  rules = DEFAULT_GROUP_D_RULES
) {
  const cash = toNonNegativeNumber(cashAndBank, 0);
  const goldVal = toNonNegativeNumber(goldTola, 0) * toNonNegativeNumber(goldPricePerTola, rules.zakat.defaultGoldPerTolaPkr);
  const silverVal = toNonNegativeNumber(silverTola, 0) * toNonNegativeNumber(silverPricePerTola, rules.zakat.defaultSilverPerTolaPkr);
  const inv = toNonNegativeNumber(investmentsAndInventory, 0);
  const debt = toNonNegativeNumber(deductibleLiabilities, 0);

  const totalAssets = cash + goldVal + silverVal + inv;
  const netZakatableWealth = Math.max(0, totalAssets - debt);

  const nisabValue =
    nisabStandard === 'gold'
      ? rules.zakat.goldNisabTola * toNonNegativeNumber(goldPricePerTola, rules.zakat.defaultGoldPerTolaPkr)
      : rules.zakat.silverNisabTola * toNonNegativeNumber(silverPricePerTola, rules.zakat.defaultSilverPerTolaPkr);

  const isLiable = netZakatableWealth >= nisabValue;
  const zakatPayable = isLiable ? netZakatableWealth * rules.zakat.rate : 0;

  return {
    totalAssets: roundPkr(totalAssets),
    deductibleLiabilities: roundPkr(debt),
    netZakatableWealth: roundPkr(netZakatableWealth),
    nisabStandard,
    nisabThreshold: roundPkr(nisabValue),
    isLiable,
    zakatPayable: roundPkr(zakatPayable)
  };
}
