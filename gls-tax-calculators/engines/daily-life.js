import { roundDecimals, roundPkr, toNonNegativeNumber } from './utils.js';

export const DEFAULT_DAILY_LIFE_RULES = {
  motorwayRoutes: [
    { id: 'm2_lhr_isb', label: 'M-2 Lahore – Islamabad (375 km)', car: 1430, wagon: 2390, coaster: 3350, bus: 4770, truck: 6210, trailer: 7980 },
    { id: 'm1_isb_pew', label: 'M-1 Islamabad – Peshawar (155 km)', car: 550, wagon: 920, coaster: 1300, bus: 1850, truck: 2400, trailer: 3100 },
    { id: 'm3_lhr_ah', label: 'M-3 Lahore – Abdul Hakeem (230 km)', car: 800, wagon: 1350, coaster: 1900, bus: 2700, truck: 3500, trailer: 4500 },
    { id: 'm4_pb_mul', label: 'M-4 Pindi Bhattian – Multan (309 km)', car: 1050, wagon: 1750, coaster: 2450, bus: 3500, truck: 4550, trailer: 5850 },
    { id: 'm5_mul_suk', label: 'M-5 Multan – Sukkur (392 km)', car: 1200, wagon: 2000, coaster: 2800, bus: 4000, truck: 5200, trailer: 6700 },
    { id: 'm14_hak_dik', label: 'M-14 Hakla – D.I. Khan (292 km)', car: 700, wagon: 1150, coaster: 1650, bus: 2350, truck: 3050, trailer: 3950 }
  ],
  trafficChallansPunjab: [
    { id: 'overspeed_car', label: 'Over-speeding (Car / Jeep)', fine: 2000, points: 4 },
    { id: 'signal_jump', label: 'Red Signal Violation', fine: 1000, points: 4 },
    { id: 'no_helmet', label: 'Motorcycle Without Helmet', fine: 2000, points: 2 },
    { id: 'no_licence', label: 'Driving Without Valid Licence', fine: 2000, points: 6 },
    { id: 'one_way', label: 'Wrong Way / One-Way Violation', fine: 2000, points: 6 },
    { id: 'mobile_use', label: 'Using Mobile Phone While Driving', fine: 1000, points: 4 },
    { id: 'tinted_glass', label: 'Tinted Glasses / Fancy Plates', fine: 2000, points: 2 },
    { id: 'no_seatbelt', label: 'Not Wearing Seatbelt', fine: 1000, points: 2 }
  ],
  ePassportFees: {
    '36_5': { label: '36 Pages — 5 Years', normal: 9000, urgent: 15000 },
    '36_10': { label: '36 Pages — 10 Years', normal: 13500, urgent: 22500 },
    '72_5': { label: '72 Pages — 5 Years', normal: 16500, urgent: 27000 },
    '72_10': { label: '72 Pages — 10 Years', normal: 24750, urgent: 40500 }
  },
  nadraIdFees: {
    smart_cnic: { label: 'Smart CNIC (New / Renewal / Mod)', normal: 750, urgent: 1500, executive: 2500, currency: 'PKR' },
    b_form: { label: 'Child Registration Certificate (B-Form)', normal: 50, urgent: 500, executive: 500, currency: 'PKR' },
    frc_single: { label: 'Family Registration Certificate (FRC — Single)', normal: 1000, urgent: 1000, executive: 1000, currency: 'PKR' },
    frc_both: { label: 'Family Registration Certificate (FRC — Combined)', normal: 2000, urgent: 2000, executive: 2000, currency: 'PKR' },
    nicop_zone_a_usd: { label: 'Smart NICOP Zone A (US/UK/EU/CA/AU)', normal: 39, urgent: 57, executive: 75, currency: 'USD' },
    nicop_zone_b_usd: { label: 'Smart NICOP Zone B (Gulf/Middle East)', normal: 20, urgent: 30, executive: 40, currency: 'USD' }
  },
  drivingLicencePunjab: {
    learner: { label: 'Learner Permit (All Categories)', fee: 500 },
    motorcycle_1yr: { label: 'Motorcycle Permanent (1 Year)', fee: 980 },
    car_1yr: { label: 'Motorcar / Jeep Permanent (1 Year)', fee: 1880 },
    car_5yr: { label: 'Motorcar / Jeep Permanent (5 Years)', fee: 9080 },
    ltv_1yr: { label: 'LTV Commercial Licence (1 Year)', fee: 2080 },
    international: { label: 'International Driving Permit (1 Year)', fee: 5000 }
  },
  domicileFees: {
    punjab: { label: 'Punjab', domicileFee: 200, formFee: 0, processingTime: 'District e-Khidmat Markaz', office: 'District e-Khidmat Markaz / DC Office', paymentNote: 'Rs. 200 paid online when applying through an e-Khidmat Markaz.' },
    islamabad: { label: 'Islamabad (ICT)', domicileFee: 200, formFee: 0, processingTime: 'Approx. 7 days', office: 'ICT Citizen Facilitation Centre', paymentNote: 'Rs. 200 paid in person at ICT Citizen Facilitation Centre (CNIC & proof >= 1 yr old).' },
    kpk: { label: 'Khyber Pakhtunkhwa (KP)', domicileFee: 200, formFee: 20, processingTime: '5 to 7 working days', office: 'Deputy Commissioner (DC) Office', paymentNote: 'Rs. 200 NBP challan + Rs. 20 application form; verified via Patwari & Police.' },
    sindh_karachi: { label: 'Sindh (Karachi)', domicileFee: 600, formFee: 0, processingTime: '3 working days', office: 'Commissioner Karachi Domicile Counter', paymentNote: 'Rs. 600 total stated domicile charges at Commissioner Karachi counter.' }
  },
  visaFees: [
    { id: 'uk_visit_6m', country: 'United Kingdom (6-Month Visit)', currency: 'GBP', fee: 127, rateToPkr: 355, notes: 'Add IHS £1,035/yr for work/study.' },
    { id: 'us_b1b2', country: 'United States (B1/B2 + $250 Integrity Fee)', currency: 'USD', fee: 435, rateToPkr: 278, notes: '$185 MRV + $250 Visa Integrity Fee.' },
    { id: 'schengen', country: 'Schengen / Europe (Short-Stay C)', currency: 'EUR', fee: 90, rateToPkr: 302, notes: 'Excludes VFS/BLS service fee.' },
    { id: 'canada_visit', country: 'Canada (Visitor + Biometrics)', currency: 'CAD', fee: 185, rateToPkr: 202, notes: 'CAD 100 visa + CAD 85 biometrics.' },
    { id: 'uae_30d', country: 'UAE / Dubai (30-Day Tourist e-Visa)', currency: 'AED', fee: 350, rateToPkr: 76, notes: 'Standard tourist rate.' },
    { id: 'saudi_umrah', country: 'Saudi Arabia (Umrah / Visit e-Visa)', currency: 'SAR', fee: 440, rateToPkr: 74, notes: 'Includes mandatory medical insurance.' },
    { id: 'turkey_sticker', country: 'Turkey (Single-Entry Sticker)', currency: 'USD', fee: 60, rateToPkr: 278, notes: 'Excludes Anatolia service fee.' },
    { id: 'australia_600', country: 'Australia (Subclass 600 Visitor)', currency: 'AUD', fee: 195, rateToPkr: 185, notes: 'ImmiAccount online.' },
    { id: 'china_single', country: 'China (Single-Entry L/M Visa)', currency: 'PKR', fee: 16500, rateToPkr: 1, notes: 'Embassy + center fee.' },
    { id: 'malaysia_evisa', country: 'Malaysia (e-Visa Tourist)', currency: 'MYR', fee: 125, rateToPkr: 64, notes: 'Online e-Visa.' },
    { id: 'thailand_tr', country: 'Thailand (Single-Entry Tourist)', currency: 'USD', fee: 40, rateToPkr: 278, notes: 'e-Visa portal.' },
    { id: 'azerbaijan_asan', country: 'Azerbaijan (ASAN e-Visa)', currency: 'USD', fee: 26, rateToPkr: 278, notes: '3 working days standard.' }
  ],
  pakistanBanksIban: [
    { code: 'MEZN', name: 'Meezan Bank' },
    { code: 'HABB', name: 'Habib Bank Limited (HBL)' },
    { code: 'UNIL', name: 'United Bank Limited (UBL)' },
    { code: 'MUCB', name: 'MCB Bank' },
    { code: 'ABPA', name: 'Allied Bank Limited (ABL)' },
    { code: 'ALFH', name: 'Bank Alfalah' },
    { code: 'ASCM', name: 'Askari Bank' },
    { code: 'BAHL', name: 'Bank AL Habib' },
    { code: 'NBPA', name: 'National Bank of Pakistan (NBP)' },
    { code: 'BPUN', name: 'The Bank of Punjab (BOP)' },
    { code: 'SCBL', name: 'Standard Chartered Pakistan' },
    { code: 'FAYS', name: 'Faysal Bank' },
    { code: 'JSBL', name: 'JS Bank' },
    { code: 'DUIB', name: 'Dubai Islamic Bank Pakistan' },
    { code: 'BKIP', name: 'BankIslami Pakistan' },
    { code: 'JCMA', name: 'JazzCash (Mobilink Microfinance)' },
    { code: 'TMFB', name: 'Easypaisa (Telenor Microfinance)' }
  ],
  cpiIndexPakistan: {
    1990: 15.2, 1995: 26.1, 2000: 37.8, 2005: 48.9, 2010: 86.2,
    2012: 107.8, 2014: 124.7, 2015: 130.4, 2016: 134.1, 2017: 139.7,
    2018: 145.2, 2019: 155.0, 2020: 171.6, 2021: 186.9, 2022: 209.6,
    2023: 270.8, 2024: 334.2, 2025: 356.5, 2026: 382.0
  }
};

/**
 * 1. Car On-Road Price & Motorcycle Registration Fee Calculator.
 */
export function calculateCarOnRoadAndBike({
  vehicleType = 'car', // 'car' | 'bike_70' | 'bike_125' | 'bike_150'
  exFactoryPrice = 4500000,
  engineCc = 1500,
  province = 'punjab',
  isFiler = true
}) {
  const price = toNonNegativeNumber(exFactoryPrice, 0);
  if (vehicleType !== 'car') {
    const regFee = Math.max(1500, price * 0.01);
    const lifetimeToken = vehicleType === 'bike_70' ? 1500 : 2500;
    const platesAndCard = 1850;
    const totalReg = regFee + lifetimeToken + platesAndCard;
    return {
      vehicleType,
      exFactoryPrice: roundPkr(price),
      sec231BTax: 0,
      registrationFee: roundPkr(regFee),
      tokenAndPlates: roundPkr(lifetimeToken + platesAndCard),
      totalRegistrationCost: roundPkr(totalReg),
      onRoadPrice: roundPkr(price + totalReg)
    };
  }

  const cc = toNonNegativeNumber(engineCc, 1300);
  let filerRate = 0.015;
  if (cc <= 1000) filerRate = 0.005;
  else if (cc <= 1300) filerRate = 0.01;
  else if (cc <= 1500) filerRate = 0.015;
  else if (cc <= 2000) filerRate = 0.02;
  else if (cc <= 2500) filerRate = 0.06;
  else filerRate = 0.08;

  const sec231BRate = isFiler ? filerRate : filerRate * 3;
  const sec231BTax = price * sec231BRate;
  const regRate = province === 'punjab' ? 0.02 : province === 'islamabad' ? 0.015 : 0.02;
  const registrationFee = price * regRate;
  const tokenAndPlates = 7500;
  const totalReg = sec231BTax + registrationFee + tokenAndPlates;

  return {
    vehicleType: 'car',
    exFactoryPrice: roundPkr(price),
    sec231BRate: roundDecimals(sec231BRate, 4),
    sec231BTax: roundPkr(sec231BTax),
    registrationFee: roundPkr(registrationFee),
    tokenAndPlates,
    totalRegistrationCost: roundPkr(totalReg),
    onRoadPrice: roundPkr(price + totalReg)
  };
}

/**
 * 2. NHA Motorway Toll Tax & Punjab Traffic Challan Calculator.
 */
export function calculateMotorwayAndChallan(
  { routeId = 'm2_lhr_isb', vehicleClass = 'car', isReturnTrip = true, challanId = 'overspeed_car' },
  rules = DEFAULT_DAILY_LIFE_RULES
) {
  const route = rules.motorwayRoutes.find((r) => r.id === routeId) || rules.motorwayRoutes[0];
  const oneWay = route[vehicleClass] || route.car;
  const totalToll = isReturnTrip ? oneWay * 2 : oneWay;
  const challan = rules.trafficChallansPunjab.find((c) => c.id === challanId) || rules.trafficChallansPunjab[0];

  return {
    routeLabel: route.label,
    vehicleClass,
    oneWayToll: oneWay,
    totalToll,
    challanLabel: challan.label,
    challanFine: challan.fine,
    challanPoints: challan.points
  };
}

/**
 * 3. Fuel Average (km/L), Trip Petrol Cost & Monthly Budget Calculator.
 */
export function calculateFuelCost({
  distanceKm = 375,
  mileageKmPerL = 14,
  fuelPricePerL = 265,
  monthlyCommuteKm = 1200
}) {
  const dist = toNonNegativeNumber(distanceKm, 0);
  const avg = Math.max(0.5, toNonNegativeNumber(mileageKmPerL, 14));
  const price = toNonNegativeNumber(fuelPricePerL, 265);
  const monthlyKm = toNonNegativeNumber(monthlyCommuteKm, 0);

  const litersNeeded = dist / avg;
  const tripCost = litersNeeded * price;
  const costPerKm = price / avg;
  const monthlyBudget = (monthlyKm / avg) * price;

  return {
    litersNeeded: roundDecimals(litersNeeded, 2),
    tripCost: roundPkr(tripCost),
    costPerKm: roundDecimals(costPerKm, 2),
    monthlyBudget: roundPkr(monthlyBudget)
  };
}

/**
 * 4. Pakistan e-Passport, NADRA ID Cards (CNIC/NICOP/FRC/B-Form) & Driving Licence Fee Calculator.
 */
export function calculatePassportAndLicence(
  {
    passportKey = '36_5',
    passportUrgency = 'normal', // 'normal' | 'urgent'
    nadraKey = 'smart_cnic',
    nadraTier = 'normal', // 'normal' | 'urgent' | 'executive'
    licenceKey = 'car_5yr',
    usdRate = 278
  },
  rules = DEFAULT_DAILY_LIFE_RULES
) {
  const p = rules.ePassportFees[passportKey] || rules.ePassportFees['36_5'];
  const passportFee = passportUrgency === 'urgent' ? p.urgent : p.normal;

  const n = rules.nadraIdFees[nadraKey] || rules.nadraIdFees.smart_cnic;
  const rawNadra = n[nadraTier] ?? n.normal;
  const nadraPkr = n.currency === 'USD' ? rawNadra * toNonNegativeNumber(usdRate, 278) : rawNadra;

  const l = rules.drivingLicencePunjab[licenceKey] || rules.drivingLicencePunjab.car_5yr;

  return {
    passportLabel: p.label,
    passportFee: roundPkr(passportFee),
    nadraLabel: n.label,
    nadraFeeNative: n.currency === 'USD' ? `$${rawNadra}` : `Rs. ${rawNadra.toLocaleString('en-PK')}`,
    nadraFeePkr: roundPkr(nadraPkr),
    licenceLabel: l.label,
    licenceFee: l.fee
  };
}

/**
 * 5. International Visa Fee Calculator for Pakistani Citizens (12 Major Destinations).
 */
export function calculateVisaFee(
  { visaId = 'uk_visit_6m', applicants = 1 },
  rules = DEFAULT_DAILY_LIFE_RULES
) {
  const v = rules.visaFees.find((x) => x.id === visaId) || rules.visaFees[0];
  const count = Math.max(1, Math.round(Number(applicants) || 1));
  const totalForeign = v.fee * count;
  const totalPkr = totalForeign * v.rateToPkr;

  return {
    country: v.country,
    currency: v.currency,
    feePerPersonForeign: v.fee,
    totalForeign: roundDecimals(totalForeign, 2),
    rateToPkr: v.rateToPkr,
    totalPkr: roundPkr(totalPkr),
    applicants: count,
    notes: v.notes
  };
}

/**
 * 6. Gold, Silver (Chandi), Tola / Masha / Ratti / Gram & Maund Converter.
 */
export function calculateGoldSilverUnits({
  weight = 1,
  unit = 'tola', // 'tola' | 'gram' | 'masha' | 'ratti'
  karat = 24, // 24 | 22 | 21 | 18
  gold24kPerTola = 285000,
  silverPerTola = 3400,
  maundQty = 1
}) {
  const w = toNonNegativeNumber(weight, 0);
  let grams = 0;
  if (unit === 'tola') grams = w * 11.664;
  else if (unit === 'masha') grams = w * (11.664 / 12);
  else if (unit === 'ratti') grams = w * (11.664 / 96);
  else grams = w;

  const tola = grams / 11.664;
  const masha = tola * 12;
  const ratti = tola * 96;

  const purityFactor = (Number(karat) || 24) / 24;
  const goldValue = tola * toNonNegativeNumber(gold24kPerTola, 285000) * purityFactor;
  const silverValue = tola * toNonNegativeNumber(silverPerTola, 3400);

  const mq = toNonNegativeNumber(maundQty, 1);

  return {
    grams: roundDecimals(grams, 3),
    tola: roundDecimals(tola, 4),
    masha: roundDecimals(masha, 2),
    ratti: roundDecimals(ratti, 1),
    karat: Number(karat) || 24,
    goldValuePkr: roundPkr(goldValue),
    silverValuePkr: roundPkr(silverValue),
    maundMetricKg: roundDecimals(mq * 40, 2),
    maundTraditionalKg: roundDecimals(mq * 37.3242, 2)
  };
}

/**
 * 7. Official ISO-7064 Mod-97 Pakistan IBAN Generator/Validator + Easypaisa/JazzCash Cash-Out Charges.
 */
function mod97(numStr) {
  let rem = 0;
  for (let i = 0; i < numStr.length; i += 1) {
    rem = (rem * 10 + Number(numStr[i])) % 97;
  }
  return rem;
}

function ibanToNumeric(iban) {
  const rearranged = iban.slice(4) + iban.slice(0, 4);
  let out = '';
  for (let i = 0; i < rearranged.length; i += 1) {
    const code = rearranged.charCodeAt(i);
    if (code >= 65 && code <= 90) out += String(code - 55);
    else out += rearranged[i];
  }
  return out;
}

export function generatePakistanIbanAndWallet(
  { bankCode = 'MEZN', accountNumber = '01010101234567', walletAmount = 25000 },
  rules = DEFAULT_DAILY_LIFE_RULES
) {
  const cleanBank = String(bankCode || 'MEZN').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4).padEnd(4, 'X');
  const cleanAcc = String(accountNumber || '').replace(/[^0-9A-Za-z]/g, '').toUpperCase().slice(-16).padStart(16, '0');
  const tempIban = `PK00${cleanBank}${cleanAcc}`;
  const checkDigits = String(98 - mod97(ibanToNumeric(tempIban))).padStart(2, '0');
  const iban = `PK${checkDigits}${cleanBank}${cleanAcc}`;
  const isValid = iban.length === 24 && mod97(ibanToNumeric(iban)) === 1;

  const bankInfo = rules.pakistanBanksIban.find((b) => b.code === cleanBank);
  const amt = toNonNegativeNumber(walletAmount, 0);
  // Standard Pakistani mobile wallet cash-out fee (~1.5%–1.75% average tier)
  const walletCashOutFee = amt <= 1000 ? 20 : amt <= 2500 ? 40 : amt <= 5000 ? 80 : amt <= 10000 ? 150 : amt <= 25000 ? 350 : Math.round(amt * 0.015);

  return {
    bankName: bankInfo ? bankInfo.name : cleanBank,
    iban,
    ibanFormatted: iban.replace(/(.{4})/g, '$1 ').trim(),
    isValid,
    walletAmount: roundPkr(amt),
    estimatedCashOutFee: roundPkr(walletCashOutFee),
    netReceivedCashOut: roundPkr(Math.max(0, amt - walletCashOutFee))
  };
}

/**
 * 8. Pakistan CPI Inflation & Purchasing Power Calculator (1990–2026 PBS CPI).
 */
export function calculatePakistanInflation(
  { amount = 100000, fromYear = 2015, toYear = 2026 },
  rules = DEFAULT_DAILY_LIFE_RULES
) {
  const amt = toNonNegativeNumber(amount, 0);
  const cpi = rules.cpiIndexPakistan;
  const fromCpi = cpi[String(fromYear)] || 130.4;
  const toCpi = cpi[String(toYear)] || 382.0;

  const equivalentValue = amt * (toCpi / fromCpi);
  const cumulativeInflationPct = ((toCpi - fromCpi) / fromCpi) * 100;
  const yearsDiff = Math.max(1, Math.abs(Number(toYear) - Number(fromYear)));
  const avgAnnualPct = (Math.pow(toCpi / fromCpi, 1 / yearsDiff) - 1) * 100;

  return {
    fromYear: Number(fromYear),
    toYear: Number(toYear),
    originalAmount: roundPkr(amt),
    equivalentAmount: roundPkr(equivalentValue),
    cumulativeInflationPct: roundDecimals(cumulativeInflationPct, 1),
    averageAnnualInflationPct: roundDecimals(avgAnnualPct, 2)
  };
}

/**
 * 9. Gregorian to Hijri (Islamic) & Desi (Punjabi) Calendar Converter.
 */
const HIJRI_MONTHS_EN = ['Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani', 'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', 'Shaban', 'Ramadan', 'Shawwal', 'Dhul Qadah', 'Dhul Hijjah'];
const HIJRI_MONTHS_UR = ['محرم الحرام', 'صفر المظفر', 'ربیع الاول', 'ربیع الثانی', 'جمادی الاول', 'جمادی الثانی', 'رجب المرجب', 'شعبان المعظم', 'رمضان المبارک', 'شوال المکرم', 'ذوالقعدہ', 'ذوالحجہ'];

const DESI_MONTHS = [
  { startM: 3, startD: 14, en: 'Chet', ur: 'چیت' },
  { startM: 4, startD: 14, en: 'Vaisakh', ur: 'بیساکھ' },
  { startM: 5, startD: 15, en: 'Jeth', ur: 'جیٹھ' },
  { startM: 6, startD: 15, en: 'Harh', ur: 'ہاڑھ' },
  { startM: 7, startD: 16, en: 'Sawan', ur: 'ساون' },
  { startM: 8, startD: 16, en: 'Bhadon', ur: 'بھادوں' },
  { startM: 9, startD: 15, en: 'Assu', ur: 'اسو' },
  { startM: 10, startD: 15, en: 'Katak', ur: 'کاتک' },
  { startM: 11, startD: 14, en: 'Maghar', ur: 'مگھر' },
  { startM: 12, startD: 14, en: 'Poh', ur: 'پوہ' },
  { startM: 1, startD: 13, en: 'Magh', ur: 'ماگھ' },
  { startM: 2, startD: 12, en: 'Phagun', ur: 'پھاگن' }
];

export function convertIslamicDesiCalendar({ dateStr = '2026-12-13' }) {
  const parts = String(dateStr || '2026-12-13').split('-').map(Number);
  const y = parts[0] || 2026;
  const m = parts[1] || 12;
  const d = parts[2] || 13;

  // Kuwaiti / Tabular Islamic Julian Day conversion
  const jd =
    Math.floor((1461 * (y + 4800 + Math.floor((m - 14) / 12))) / 4) +
    Math.floor((367 * (m - 2 - 12 * Math.floor((m - 14) / 12))) / 12) -
    Math.floor((3 * Math.floor((y + 4900 + Math.floor((m - 14) / 12)) / 100)) / 4) +
    d - 32075;

  let l = jd - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  l = l - 10631 * n + 354;
  const j = Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) + Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
  l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
  const hMonth = Math.floor((24 * l) / 709);
  const hDay = l - Math.floor((709 * hMonth) / 24);
  const hYear = 30 * n + j - 30;

  // Desi month lookup
  let desi = DESI_MONTHS[9]; // default Poh
  for (let i = 0; i < DESI_MONTHS.length; i += 1) {
    const dm = DESI_MONTHS[i];
    if (m === dm.startM && d >= dm.startD) { desi = dm; break; }
    const nextIdx = (i + 1) % DESI_MONTHS.length;
    if (m === DESI_MONTHS[nextIdx].startM && d < DESI_MONTHS[nextIdx].startD) { desi = dm; break; }
  }
  const bikramiYear = (m > 4 || (m === 4 && d >= 14)) ? y + 57 : y + 56;

  return {
    gregorian: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
    hijriEnglish: `${hDay} ${HIJRI_MONTHS_EN[hMonth - 1] || ''} ${hYear} AH`,
    hijriUrdu: `${hDay} ${HIJRI_MONTHS_UR[hMonth - 1] || ''} ${hYear} ہجری`,
    desiEnglish: `${desi.en} ${bikramiYear} (Bikrami)`,
    desiUrdu: `${desi.ur} ${bikramiYear} بکرمی`
  };
}

/**
 * 10. Pakistan Domicile Certificate Fee Calculator (Punjab, Islamabad, KP & Sindh/Karachi)
 * under Rule 23 of the Pakistan Citizenship Rules, 1952 (Form P / Form P-I).
 */
export function calculateDomicileFee(
  {
    province = 'punjab', // 'punjab' | 'islamabad' | 'kpk' | 'sindh_karachi'
    applicants = 1,
    otherCosts = 300 // e-stamp affidavit, attestation, photocopies & photos
  },
  rules = DEFAULT_DAILY_LIFE_RULES
) {
  const cfg = rules.domicileFees[province] || rules.domicileFees.punjab;
  const count = Math.max(1, Math.round(Number(applicants) || 1));
  const extra = toNonNegativeNumber(otherCosts, 0);

  const domicileFeeTotal = cfg.domicileFee * count;
  const formFeeTotal = cfg.formFee * count;
  const governmentFeeTotal = domicileFeeTotal + formFeeTotal;
  const grandTotal = governmentFeeTotal + extra;

  return {
    provinceKey: province,
    provinceLabel: cfg.label,
    applicants: count,
    domicileFeePerPerson: cfg.domicileFee,
    formFeePerPerson: cfg.formFee,
    domicileFeeTotal: roundPkr(domicileFeeTotal),
    formFeeTotal: roundPkr(formFeeTotal),
    governmentFeeTotal: roundPkr(governmentFeeTotal),
    otherCosts: roundPkr(extra),
    grandTotal: roundPkr(grandTotal),
    processingTime: cfg.processingTime,
    office: cfg.office,
    paymentNote: cfg.paymentNote
  };
}
