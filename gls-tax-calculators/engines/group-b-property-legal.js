import { roundDecimals, roundPkr, toNonNegativeNumber } from './utils.js';

export const DEFAULT_GROUP_B_RULES = {
  punjabStampDuty: {
    saleDeedRate: 0.01,
    bayanaFixed: 3000,
    poaFixed: 1800,
    affidavitFixed: 300,
    mouFixed: 500,
    rentShortTermRate: 0.0325,
    rentLongTermRate: 0.0525,
    rentAdvanceRate: 0.02
  },
  landUnits: {
    sqFtPerAcre: 43560,
    acresPerMurabba: 25,
    marlaPerKanal: 20,
    sqFtPerGaz: 9,
    sqFtPerSqMeter: 10.7639104
  },
  attestationFees: {
    nadraSuccession: { under100k: 10000, standard: 20000, sindh: 22000, duplicateOrAmended: 5000 },
    mofaApostille: { personal: 3000, educational: 3000, legal: 4500, commercial: 12000 },
    hecAttestation: { original: 1000, photocopy: 700, urgentSurcharge: 3000 },
    policeCertificate: { punjab: 500, islamabad: 500, overseasUrgent: 2000 }
  }
};

/**
 * Calculates Punjab e-Stamp Duty for Sale Deeds, Rent Agreements, Bayana, POA, and Affidavits.
 */
export function calculateStampDuty(
  {
    instrument = 'rent_agreement', // 'sale_deed' | 'rent_agreement' | 'bayana' | 'poa' | 'affidavit' | 'mou'
    propertyValue = 10000000,
    monthlyRent = 80000,
    leaseYears = 1,
    advanceOrPagri = 160000
  },
  rules = DEFAULT_GROUP_B_RULES
) {
  const r = rules.punjabStampDuty;
  if (instrument === 'sale_deed') {
    const val = toNonNegativeNumber(propertyValue, 0);
    const stampDuty = val * r.saleDeedRate;
    const regFee = val > 500000 ? 1000 : 500;
    return {
      instrument: 'Sale / Transfer Deed (Punjab)',
      stampDuty: roundPkr(stampDuty),
      registrationFee: regFee,
      totalFee: roundPkr(stampDuty + regFee),
      note: '1% uniform Punjab e-stamp duty on higher of DC rate or declared price.'
    };
  }
  if (instrument === 'rent_agreement') {
    const rent = toNonNegativeNumber(monthlyRent, 0);
    const yrs = Math.max(1, Number(leaseYears) || 1);
    const adv = toNonNegativeNumber(advanceOrPagri, 0);
    const annualRent = rent * 12;
    const rate = yrs >= 20 ? r.rentLongTermRate : r.rentShortTermRate;
    const rentDuty = annualRent * rate;
    const advDuty = adv * r.rentAdvanceRate;
    return {
      instrument: 'Rent Agreement e-Stamp (Article 35, Punjab)',
      annualRent: roundPkr(annualRent),
      stampDuty: roundPkr(rentDuty),
      advanceDuty: roundPkr(advDuty),
      registrationFee: 0,
      totalFee: roundPkr(rentDuty + advDuty),
      note: yrs >= 20 ? '5.25% on average annual rent (20+ yrs lease) + 2% on advance.' : '3.25% on average annual rent (<20 yrs lease) + 2% on advance/security.'
    };
  }

  const fixedMap = {
    bayana: { label: 'Agreement to Sell (Bayana)', fee: r.bayanaFixed, note: 'Fixed Punjab e-stamp paper value.' },
    poa: { label: 'Power of Attorney (General / Special)', fee: r.poaFixed, note: 'Fixed Punjab e-stamp paper value.' },
    affidavit: { label: 'Affidavit / Undertaking', fee: r.affidavitFixed, note: 'Minimum revised Punjab e-stamp paper value.' },
    mou: { label: 'Non-Property Agreement / MoU', fee: r.mouFixed, note: 'Standard Punjab e-stamp value for non-property agreements.' }
  };
  const chosen = fixedMap[instrument] || fixedMap.affidavit;
  return {
    instrument: chosen.label,
    stampDuty: chosen.fee,
    registrationFee: 0,
    totalFee: chosen.fee,
    note: chosen.note
  };
}

/**
 * Estimates Annual Provincial Excise Property Tax (Punjab & Karachi/Sindh).
 */
export function calculateAnnualPropertyTax({
  city = 'punjab', // 'punjab' | 'karachi'
  annualRentalValue = 1200000,
  usage = 'rented', // 'rented' | 'self_occupied' | 'commercial'
  payEarlyRebate = true
}) {
  const arv = toNonNegativeNumber(annualRentalValue, 0);
  let rate = 0.05;
  if (city === 'karachi') {
    rate = 0.25; // Sindh Excise 25% of assessed ARV
  } else {
    rate = usage === 'commercial' ? 0.05 : usage === 'rented' ? 0.05 : 0.02;
  }

  // Self-occupied residential relief (up to 5 marla / low ARV generally exempt in Punjab)
  const grossTax = arv * rate;
  const earlyDiscount = payEarlyRebate ? grossTax * 0.05 : 0;
  const netAnnualTax = grossTax - earlyDiscount;

  return {
    city: city === 'karachi' ? 'Karachi (Sindh Excise)' : 'Punjab Excise & Taxation',
    usage,
    annualRentalValue: roundPkr(arv),
    appliedRate: roundDecimals(rate, 4),
    grossAnnualTax: roundPkr(grossTax),
    earlyPaymentRebate: roundPkr(earlyDiscount),
    netAnnualTax: roundPkr(netAnnualTax)
  };
}

/**
 * Converts Pakistani Land Units across Marla (225 / 250 / 272.25 sq ft), Kanal, Gaz, Sq Ft, Sq Meter, Acre, and Murabba.
 */
export function convertLandUnits(
  {
    value = 10,
    fromUnit = 'marla', // 'marla' | 'kanal' | 'sqft' | 'gaz' | 'sqm' | 'acre' | 'murabba'
    marlaSqFt = 225 // 225 | 250 | 272.25
  },
  rules = DEFAULT_GROUP_B_RULES
) {
  const v = toNonNegativeNumber(value, 0);
  const mSize = Number(marlaSqFt) || 225;
  const u = rules.landUnits;

  let sqFt = 0;
  switch (fromUnit) {
    case 'marla': sqFt = v * mSize; break;
    case 'kanal': sqFt = v * u.marlaPerKanal * mSize; break;
    case 'gaz': sqFt = v * u.sqFtPerGaz; break;
    case 'sqm': sqFt = v * u.sqFtPerSqMeter; break;
    case 'acre': sqFt = v * u.sqFtPerAcre; break;
    case 'murabba': sqFt = v * u.acresPerMurabba * u.sqFtPerAcre; break;
    default: sqFt = v;
  }

  return {
    marlaStandardSqFt: mSize,
    sqFt: roundDecimals(sqFt, 2),
    marla: roundDecimals(sqFt / mSize, 4),
    kanal: roundDecimals(sqFt / (mSize * u.marlaPerKanal), 4),
    gaz: roundDecimals(sqFt / u.sqFtPerGaz, 2),
    sqMeter: roundDecimals(sqFt / u.sqFtPerSqMeter, 2),
    acre: roundDecimals(sqFt / u.sqFtPerAcre, 4),
    murabba: roundDecimals(sqFt / (u.sqFtPerAcre * u.acresPerMurabba), 5)
  };
}

/**
 * Calculates NADRA Succession Certificate, MOFA Apostille, HEC Attestation & Police Certificate Fees.
 */
export function calculateAttestationFees(
  {
    service = 'nadra_succession', // 'nadra_succession' | 'mofa_apostille' | 'hec' | 'police'
    subType = 'standard',
    documentCount = 1,
    urgent = false
  },
  rules = DEFAULT_GROUP_B_RULES
) {
  const count = Math.max(1, Math.round(Number(documentCount) || 1));
  const f = rules.attestationFees;

  if (service === 'nadra_succession') {
    const fee = f.nadraSuccession[subType] || f.nadraSuccession.standard;
    return {
      serviceLabel: 'NADRA Succession Certificate / Letter of Administration',
      unitFee: fee,
      quantity: 1,
      totalFee: fee,
      note: 'Official NADRA SFU fee for uncontested movable/immovable succession certificates.'
    };
  }
  if (service === 'mofa_apostille') {
    const fee = f.mofaApostille[subType] || f.mofaApostille.personal;
    return {
      serviceLabel: 'MOFA Pakistan Apostille Attestation',
      unitFee: fee,
      quantity: count,
      totalFee: fee * count,
      note: 'Hague Apostille Convention fee per document (Personal/Edu Rs. 3,000, Legal Rs. 4,500, Commercial Rs. 12,000).'
    };
  }
  if (service === 'hec') {
    const unit = subType === 'photocopy' ? f.hecAttestation.photocopy : f.hecAttestation.original;
    const surcharge = urgent ? f.hecAttestation.urgentSurcharge : 0;
    return {
      serviceLabel: 'HEC Degree & Transcript Attestation',
      unitFee: unit,
      quantity: count,
      totalFee: unit * count + surcharge,
      note: urgent ? 'Includes urgent attestation surcharge.' : 'Standard HEC normal mode attestation.'
    };
  }
  const policeFee = f.policeCertificate[subType] || f.policeCertificate.punjab;
  return {
    serviceLabel: 'Police Character Certificate',
    unitFee: policeFee,
    quantity: count,
    totalFee: policeFee * count,
    note: 'Provincial Khidmat Markaz / Police verification fee.'
  };
}
