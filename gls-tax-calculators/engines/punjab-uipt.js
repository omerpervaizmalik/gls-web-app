import { roundDecimals, roundPkr, toNonNegativeNumber } from './utils.js';

/**
 * Official Punjab Excise, Taxation & Narcotics Control Department
 * UIPT (Urban Immovable Property Tax) Calculator Engine & Reference Tables.
 * Mirrors the Punjab UIPT DC-Value Capital Tax Slabs (Punjab Finance Act 2024/2025+).
 */

export const PUNJAB_UIPT_DISTRICTS = [{"id":"10","name":"Attock","marlaSqFt":272.25,"tehsils":[{"id":"1010","name":"Attock"},{"id":"1060","name":"Fateh Jang"},{"id":"1050","name":"Hassan Abdal"},{"id":"1090","name":"Hazro"},{"id":"1011","name":"Jand"},{"id":"1070","name":"Pindi Geb"}]},{"id":"340","name":"BahawalNagar","marlaSqFt":272.25,"tehsils":[{"id":"2460","name":"BahawalNagar"},{"id":"2490","name":"Chishtian"},{"id":"2470","name":"Fort Abbas"},{"id":"2480","name":"HaroonAbad"},{"id":"2450","name":"MinchinAbad"}]},{"id":"330","name":"Bahawalpur","marlaSqFt":272.25,"tehsils":[{"id":"2430","name":"Ahmad Pur East"},{"id":"2390","name":"Bahawalpur"},{"id":"2380","name":"Hasil Pur"},{"id":"2440","name":"KhairPur TameWali"},{"id":"2420","name":"Yazman"}]},{"id":"60","name":"Bhakkar","marlaSqFt":272.25,"tehsils":[{"id":"1390","name":"Bhakkar"},{"id":"1420","name":"Darya Khan"}]},{"id":"40","name":"Chakwal","marlaSqFt":272.25,"tehsils":[{"id":"1280","name":"Chakwal"},{"id":"1300","name":"Choa Saiden Shah"},{"id":"1310","name":"Kallar Kahar"},{"id":"1290","name":"Talagang"}]},{"id":"101","name":"CHINIOT","marlaSqFt":272.25,"tehsils":[{"id":"1553","name":"Bhawana"},{"id":"1551","name":"CHINIOT"},{"id":"1554","name":"Lalian"}]},{"id":"290","name":"Dera Ghazi Khan","marlaSqFt":272.25,"tehsils":[{"id":"2240","name":"Dera Gazi Khan"},{"id":"2550","name":"Kot Chutta"},{"id":"2250","name":"Tausna Sharif"}]},{"id":"90","name":"Faisalabad","marlaSqFt":272.25,"tehsils":[{"id":"1520","name":"Chak Jhumra"},{"id":"1500","name":"Dijkot"},{"id":"1490","name":"Faisalabad"},{"id":"1530","name":"Jaranwala"},{"id":"1550","name":"Khurarianwala"},{"id":"1540","name":"Samundri"},{"id":"1510","name":"Tandliawala"}]},{"id":"120","name":"Gujranwala","marlaSqFt":272.25,"tehsils":[{"id":"1630","name":"Gujranwala"},{"id":"1670","name":"Kamonki"},{"id":"2570","name":"NOWSHERA VIRKAN"},{"id":"1650","name":"Qila Dedar Singh"}]},{"id":"140","name":"Gujrat","marlaSqFt":272.25,"tehsils":[{"id":"1710","name":"Gujrat"},{"id":"1741","name":"Jala Pur Jattan"},{"id":"1720","name":"Kharian"},{"id":"1740","name":"Sarai Alamgir"}]},{"id":"130","name":"Hafizabad","marlaSqFt":272.25,"tehsils":[{"id":"1690","name":"Hafizabad"},{"id":"1700","name":"Pindi Bhattian"}]},{"id":"30","name":"Jehlum","marlaSqFt":272.25,"tehsils":[{"id":"1270","name":"Dina"},{"id":"1220","name":"Jhelum"},{"id":"2540","name":"Pind Dadan Khan"},{"id":"1221","name":"Sohawa"}]},{"id":"100","name":"Jhang","marlaSqFt":272.25,"tehsils":[{"id":"1570","name":"AhmedPur Sial"},{"id":"2590","name":"EIGHTEEN-HAZARI"},{"id":"1590","name":"Jhang"},{"id":"1560","name":"ShorKot City"}]},{"id":"190","name":"Kasur","marlaSqFt":272.25,"tehsils":[{"id":"1900","name":"Chunian"},{"id":"1890","name":"Kasur"},{"id":"1920","name":"Kot Radha Krishan"},{"id":"1910","name":"Pattoki"}]},{"id":"280","name":"Khanewal","marlaSqFt":272.25,"tehsils":[{"id":"2210","name":"Jehanian"},{"id":"2230","name":"KabirWala"},{"id":"2200","name":"Khanewal"},{"id":"2220","name":"Mian Channu"}]},{"id":"70","name":"Khushab","marlaSqFt":272.25,"tehsils":[{"id":"1431","name":"Joharabad"},{"id":"1430","name":"Khushab"},{"id":"1440","name":"Nur Pur Thal"},{"id":"1450","name":"QuaidAbad"}]},{"id":"180","name":"Lahore","marlaSqFt":225,"tehsils":[{"id":"1850","name":"Lahore"}]},{"id":"310","name":"Layyah","marlaSqFt":272.25,"tehsils":[{"id":"2330","name":"Karor Laal Esan"},{"id":"2310","name":"Layyah"}]},{"id":"270","name":"Lodhran","marlaSqFt":272.25,"tehsils":[{"id":"2190","name":"DunyaPur"},{"id":"2180","name":"Kahror Pacca"},{"id":"2170","name":"Lodhran"}]},{"id":"150","name":"Mandi Bahauddin","marlaSqFt":272.25,"tehsils":[{"id":"1791","name":"Malikwal"},{"id":"1790","name":"Mandi Bahauddin"},{"id":"1792","name":"Phalia"}]},{"id":"80","name":"MianWali","marlaSqFt":272.25,"tehsils":[{"id":"1460","name":"MianWali"}]},{"id":"260","name":"Multan","marlaSqFt":272.25,"tehsils":[{"id":"2160","name":"Jalalpur Pir Wala"},{"id":"2120","name":"Multan"},{"id":"2150","name":"Shujabad"}]},{"id":"370","name":"Murree","marlaSqFt":272.25,"tehsils":[{"id":"1180","name":"Murree"}]},{"id":"320","name":"MuzaffarGarh","marlaSqFt":272.25,"tehsils":[{"id":"2350","name":"ALI Pur"},{"id":"2370","name":"Kot Addu"},{"id":"2360","name":"Kot Jatoi"},{"id":"2340","name":"Muzaffar Garh"}]},{"id":"220","name":"NanKanaSahib","marlaSqFt":272.25,"tehsils":[{"id":"2010","name":"NanKanaSahib"},{"id":"2020","name":"Sangla Hill"},{"id":"2030","name":"Shahkot"}]},{"id":"170","name":"Narowal","marlaSqFt":272.25,"tehsils":[{"id":"1830","name":"Narrowal"},{"id":"1840","name":"ShakarGarh"},{"id":"1841","name":"Zafarwal"}]},{"id":"200","name":"Okara","marlaSqFt":272.25,"tehsils":[{"id":"1950","name":"Depalpur"},{"id":"1930","name":"Okara"},{"id":"1960","name":"Renala Khurd"}]},{"id":"250","name":"PakPattan","marlaSqFt":272.25,"tehsils":[{"id":"2110","name":"ArifWala"},{"id":"2100","name":"PakPattan"}]},{"id":"350","name":"Rahim Yar Khan","marlaSqFt":272.25,"tehsils":[{"id":"2600","name":"KHAN BELA"},{"id":"2510","name":"Khan Pur"},{"id":"2520","name":"LiaquatPur"},{"id":"2500","name":"Rahim Yaar Khan"},{"id":"2530","name":"SadiqaBad"}]},{"id":"300","name":"RajanPur","marlaSqFt":272.25,"tehsils":[{"id":"2290","name":"JamPur"},{"id":"2270","name":"RajanPur"},{"id":"2280","name":"Rojhan"}]},{"id":"20","name":"Rawalpindi","marlaSqFt":272.25,"tehsils":[{"id":"1210","name":"GujarKhan"},{"id":"1170","name":"Kallar Syedan"},{"id":"1100","name":"Rawalpindi"},{"id":"1130","name":"Taxila"}]},{"id":"240","name":"Sahiwal","marlaSqFt":272.25,"tehsils":[{"id":"2090","name":"Chichawatni"},{"id":"2091","name":"Iqbal Nagar"},{"id":"2040","name":"Sahiwal"}]},{"id":"50","name":"Sargodha","marlaSqFt":272.25,"tehsils":[{"id":"1350","name":"Bhalwal"},{"id":"1751","name":"Bhera"},{"id":"1380","name":"Kot Momin"},{"id":"1370","name":"Sahiwal"},{"id":"1320","name":"Sargodha"},{"id":"1360","name":"Shahpur"},{"id":"1340","name":"Sillanwali"}]},{"id":"210","name":"SheikhuPura","marlaSqFt":272.25,"tehsils":[{"id":"1980","name":"Ferozewala"},{"id":"1990","name":"Muridkay"},{"id":"2001","name":"Safdarabad"},{"id":"2000","name":"SharaqPur"},{"id":"1970","name":"SheikuPura"}]},{"id":"160","name":"Sialkot","marlaSqFt":272.25,"tehsils":[{"id":"1750","name":"Daska"},{"id":"1760","name":"Pasrur"},{"id":"1770","name":"Sambrial"},{"id":"1780","name":"Sialkot"}]},{"id":"110","name":"Toba Tek Singh","marlaSqFt":272.25,"tehsils":[{"id":"1620","name":"Gojra"},{"id":"1610","name":"Kamalia"},{"id":"1631","name":"Pir Mahal"},{"id":"1600","name":"Toba Tek Singh"}]},{"id":"230","name":"Vehari","marlaSqFt":272.25,"tehsils":[{"id":"2060","name":"BureWala"},{"id":"2070","name":"Mailsi"},{"id":"2050","name":"Vehari"}]},{"id":"360","name":"Wazirabad","marlaSqFt":272.25,"tehsils":[{"id":"1640","name":"Ali Pur Chatha"},{"id":"1660","name":"Wazirabad"}]}];

export const PUNJAB_UIPT_PROPERTY_TYPES = [
  { id: '10', name: 'Regular', nameUr: 'ریگولر (عام عمارت)' },
  { id: '40', name: 'Open Plot', nameUr: 'اوپن پلاٹ (خالی پلاٹ)' },
  { id: '60', name: 'Plaza', nameUr: 'پلازہ' },
  { id: '50', name: 'Parking Plaza', nameUr: 'پارکنگ پلازہ' },
  { id: '218', name: 'Hotel', nameUr: 'ہوٹل / گیسٹ ہاؤس / موٹل' },
  { id: '20', name: 'Industry', nameUr: 'انڈسٹری (صنعتی)' },
  { id: '70', name: 'Site', nameUr: 'سائٹ (صرف زمین)' },
  { id: '80', name: 'Super Structure', nameUr: 'سپر اسٹرکچر' },
  { id: '30', name: 'Mosque/Religious', nameUr: 'مسجد / مذہبی مقام' },
  { id: '100', name: 'Trust', nameUr: 'ٹرسٹ' },
  { id: '110', name: 'Graveyard', nameUr: 'قبرستان (ٹیکس مستثنیٰ)' }
];

export const PUNJAB_UIPT_BUILDING_TYPES = [
  { id: '1', name: 'House', category: 'residential' },
  { id: '2', name: 'Shop', category: 'commercial' },
  { id: '6', name: 'Office', category: 'commercial' },
  { id: '3', name: 'Hospital', category: 'commercial' },
  { id: '9', name: 'School/College/University', category: 'commercial' },
  { id: '5', name: 'Industry', category: 'commercial' },
  { id: '8', name: 'Godown', category: 'commercial' },
  { id: '10', name: 'Marriage Hall', category: 'commercial' },
  { id: '39', name: 'Show Room', category: 'commercial' },
  { id: '40', name: 'Software House', category: 'commercial' },
  { id: '18', name: 'Petrol Pump', category: 'commercial' },
  { id: '23', name: 'CNG Station', category: 'commercial' },
  { id: '4', name: 'Cinema', category: 'commercial' },
  { id: '11', name: 'Tin-Shed', category: 'commercial' },
  { id: '12', name: 'Seasonal Factory', category: 'commercial' },
  { id: '16', name: 'Clubs-Private', category: 'commercial' },
  { id: '17', name: 'Cold Storage', category: 'commercial' },
  { id: '19', name: 'Bus Stand / Wagon Stand-Private', category: 'commercial' },
  { id: '20', name: 'Cabin Shop', category: 'commercial' },
  { id: '21', name: 'Cattle Farm', category: 'commercial' },
  { id: '22', name: 'Cattle Shed', category: 'commercial' },
  { id: '24', name: 'Container Stand', category: 'commercial' },
  { id: '25', name: 'Fish Farm', category: 'commercial' },
  { id: '26', name: 'Grid Station', category: 'commercial' },
  { id: '27', name: 'Gymnasium-Private', category: 'commercial' },
  { id: '28', name: 'Health Club-Private', category: 'commercial' },
  { id: '29', name: 'Iron / Steel Work', category: 'commercial' },
  { id: '30', name: 'Motor Vehicle Service Station', category: 'commercial' },
  { id: '31', name: 'Massage Center', category: 'commercial' },
  { id: '32', name: 'Physiotherapy Centers-Private', category: 'commercial' },
  { id: '35', name: 'Power Generation Plant', category: 'commercial' },
  { id: '36', name: 'Rubber Work / Rubber Factory', category: 'commercial' },
  { id: '37', name: 'Race Course', category: 'commercial' },
  { id: '38', name: 'Rehabilitation Center-Private', category: 'commercial' },
  { id: '41', name: 'Sports Good', category: 'commercial' },
  { id: '43', name: 'Sports Work', category: 'commercial' },
  { id: '44', name: 'Surgical Instruments Manufacturing Unit', category: 'commercial' },
  { id: '45', name: 'Surgical Work', category: 'commercial' },
  { id: '46', name: 'Swimming Pool-Private', category: 'commercial' }
];

export const DEFAULT_PUNJAB_UIPT_RULES = {
  residentialExemptLimit: 5000000,
  slabs: [
    { min: 0, max: 5000000, residentialRate: 0, commercialRate: 0.0007, label: 'Up to Rs. 5,000,000' },
    { min: 5000000, max: 10000000, residentialRate: 0.0007, commercialRate: 0.0007, label: 'Rs. 5,000,001 – 10,000,000' },
    { min: 10000000, max: 25000000, residentialRate: 0.0008, commercialRate: 0.0008, label: 'Rs. 10,000,001 – 25,000,000' },
    { min: 25000000, max: null, residentialRate: 0.0009, commercialRate: 0.0009, label: 'Above Rs. 25,000,000' }
  ],
  earlyPaymentRebateRate: 0.05
};

/**
 * Verified Punjab e-Stamping (BOR) DC Valuation Reference Directory
 * Used as instant offline/fallback lookup when e-Stamping blocks non-Pakistan cloud IPs.
 */
export const PUNJAB_UIPT_DC_RATE_DIRECTORY = [
  { district: 'Lahore', tehsil: 'Model Town', locality: 'Model Town Old (Gulberg Town)', classification: 'Residential', dcRate: 1868875, sqFtRate: 1800 },
  { district: 'Lahore', tehsil: 'Model Town', locality: 'Model Town Old (Gulberg Town)', classification: 'Commercial', dcRate: 3394750, sqFtRate: 2400 },
  { district: 'Lahore', tehsil: 'Lahore Cantt', locality: 'Defence Road (Bhatta Chowk to Mehfoozpura)', classification: 'Residential', dcRate: 1803000, sqFtRate: 2000 },
  { district: 'Lahore', tehsil: 'Model Town', locality: 'Abdalian Cooperative Society / Johar Town', classification: 'Residential', dcRate: 1560000, sqFtRate: 2100 },
  { district: 'Lahore', tehsil: 'Model Town', locality: 'Abdalian Cooperative Society / Shaukat Khanum Rd', classification: 'Commercial', dcRate: 3460625, sqFtRate: 2600 },
  { district: 'Lahore', tehsil: 'Model Town', locality: 'Abid Town / Johar Town (Icchra Circle)', classification: 'Residential', dcRate: 1109500, sqFtRate: 2100 },
  { district: 'Lahore', tehsil: 'Model Town', locality: 'Abid Town / Johar Town (Icchra Circle)', classification: 'Commercial', dcRate: 2026375, sqFtRate: 2600 },
  { district: 'Lahore', tehsil: 'City', locality: 'Chak Mozang / Allama Iqbal Town', classification: 'Residential', dcRate: 1190500, sqFtRate: 2100 },
  { district: 'Lahore', tehsil: 'City', locality: 'Chak Mozang / Allama Iqbal Town', classification: 'Commercial', dcRate: 2474375, sqFtRate: 2600 },
  { district: 'Lahore', tehsil: 'Lahore Saddar', locality: 'Bedian Road / Lidhar & Adjoining Areas', classification: 'Residential', dcRate: 974250, sqFtRate: 2100 },
  { district: 'Lahore', tehsil: 'Lahore Saddar', locality: 'Bedian Road / Lidhar & Adjoining Areas', classification: 'Commercial', dcRate: 2697250, sqFtRate: 2400 },
  { district: 'Lahore', tehsil: 'Nishtar Town', locality: 'Kot Lakhpat Industrial Area (On Road)', classification: 'Commercial', dcRate: 2304875, sqFtRate: 2400 },
  { district: 'Lahore', tehsil: 'Allama Iqbal', locality: 'Chung / Abid Garden (Allama Iqbal Town)', classification: 'Residential', dcRate: 668875, sqFtRate: 2100 },
  { district: 'Lahore', tehsil: 'Allama Iqbal', locality: 'Chung / Abid Garden (Allama Iqbal Town)', classification: 'Commercial', dcRate: 1429000, sqFtRate: 2600 },
  { district: 'Lahore', tehsil: 'City', locality: 'Campus Colony & Adjoining Abadies', classification: 'Residential', dcRate: 550000, sqFtRate: 2100 },
  { district: 'Rawalpindi', tehsil: 'Rawalpindi', locality: 'Satellite Town / Chaklala Urban (Benchmark)', classification: 'Residential', dcRate: 1500000, sqFtRate: 1800 },
  { district: 'Rawalpindi', tehsil: 'Rawalpindi', locality: 'Murree Road / Commercial Market (Benchmark)', classification: 'Commercial', dcRate: 3500000, sqFtRate: 2400 },
  { district: 'Faisalabad', tehsil: 'Faisalabad', locality: 'Peoples Colony / Madina Town (Benchmark)', classification: 'Residential', dcRate: 1400000, sqFtRate: 1700 },
  { district: 'Faisalabad', tehsil: 'Faisalabad', locality: 'D-Ground / Kohinoor Commercial (Benchmark)', classification: 'Commercial', dcRate: 3200000, sqFtRate: 2300 },
  { district: 'Multan', tehsil: 'Multan', locality: 'Model Town / Bosan Road Urban (Benchmark)', classification: 'Residential', dcRate: 1200000, sqFtRate: 1600 },
  { district: 'Multan', tehsil: 'Multan', locality: 'Bosan Road / Cantt Commercial (Benchmark)', classification: 'Commercial', dcRate: 2800000, sqFtRate: 2200 },
  { district: 'Gujranwala', tehsil: 'Gujranwala', locality: 'Satellite Town / Model Town (Benchmark)', classification: 'Residential', dcRate: 1100000, sqFtRate: 1600 },
  { district: 'Sialkot', tehsil: 'Sialkot', locality: 'Cantt / Model Town Urban (Benchmark)', classification: 'Residential', dcRate: 1150000, sqFtRate: 1600 },
  { district: 'Bahawalpur', tehsil: 'Bahawalpur', locality: 'Model Town A / Satellite Town (Benchmark)', classification: 'Residential', dcRate: 950000, sqFtRate: 1500 },
  { district: 'Sargodha', tehsil: 'Sargodha', locality: 'University Road / Satellite Town (Benchmark)', classification: 'Residential', dcRate: 900000, sqFtRate: 1500 }
];

/**
 * Calculates Punjab Excise & Taxation (UIPT) Property Tax using DC Valuation Table rates.
 * Replicates the official Punjab Excise Online Property Tax Calculator logic.
 */
export function calculatePunjabUiptTax(
  {
    districtId = '180',
    tehsilId = '1850',
    landAreaMarla = 5,
    propertyTypeId = '10',
    hotelSubType = '1',
    hotelCategory = '0',
    openPlotCategory = 'Residential',
    openPlotDCRate = 2000000,
    openPlotStructureRate = 0,
    portions = []
  },
  rules = DEFAULT_PUNJAB_UIPT_RULES
) {
  const distIdStr = String(districtId || '180');
  const propTypeStr = String(propertyTypeId || '10');
  const landMarla = toNonNegativeNumber(landAreaMarla, 0);

  const districtObj =
    PUNJAB_UIPT_DISTRICTS.find((d) => d.id === distIdStr) ||
    PUNJAB_UIPT_DISTRICTS.find((d) => d.id === '180');
  const tehsilObj =
    districtObj && districtObj.tehsils
      ? districtObj.tehsils.find((t) => t.id === String(tehsilId)) || districtObj.tehsils[0] || null
      : null;
  const propTypeObj =
    PUNJAB_UIPT_PROPERTY_TYPES.find((p) => p.id === propTypeStr) || PUNJAB_UIPT_PROPERTY_TYPES[0];
  const marlaSqFt = districtObj ? districtObj.marlaSqFt : 272.25;

  if (propTypeStr === '110') {
    return {
      districtName: districtObj ? districtObj.name : 'Lahore',
      tehsilName: tehsilObj ? tehsilObj.name : '',
      propertyTypeName: propTypeObj.name,
      marlaSqFt,
      hotelMultiplier: 1,
      totalPropertyValue: 0,
      totalPropertyValueExact: 0,
      propertyValueResidential: 0,
      propertyValueCommercial: 0,
      taxRate: 0,
      residentialTaxRate: 0,
      commercialTaxRate: 0,
      slabLabel: 'Exempt (Graveyard)',
      residentialCalculatedValue: 0,
      commercialCalculatedValue: 0,
      dcCalculatedTax: 0,
      dcCalculatedTaxExact: 0,
      earlyPaymentRebate5Pct: 0,
      netTaxAfterRebate: 0,
      portionBreakdown: [],
      isExempt: true,
      note: 'Graveyard properties are 100% exempt from Punjab Urban Immovable Property Tax (UIPT).'
    };
  }

  let hotelMultiplier = 1;
  if (propTypeStr === '218' && String(hotelSubType) === '1') {
    hotelMultiplier = String(hotelCategory) === '1' ? 3 : 2;
  }

  let resVal = 0;
  let commVal = 0;
  const portionBreakdown = [];

  if (propTypeStr === '40') {
    const dcRate = toNonNegativeNumber(openPlotDCRate, 0);
    const strRate = toNonNegativeNumber(openPlotStructureRate, 0);
    const landVal = landMarla * dcRate;
    const strVal = strRate > 0 ? landMarla * marlaSqFt * strRate : 0;
    const val = landVal + strVal;
    const isRes = String(openPlotCategory).toLowerCase() === 'residential';
    if (isRes) resVal = val;
    else commVal = val;
    portionBreakdown.push({
      label: `Open Plot (${openPlotCategory})`,
      category: isRes ? 'Residential' : 'Commercial',
      coveredAreaSqFt: 0,
      landValue: roundPkr(landVal),
      structureValue: roundPkr(strVal),
      totalValue: roundPkr(val)
    });
  } else {
    const safePortions = Array.isArray(portions) ? portions : [];
    const groundPortions = safePortions.filter(
      (p) => p.portionType === 'Ground' || String(p.portionNo) === '51'
    );
    const totalGroundSqFt = groundPortions.reduce(
      (sum, p) => sum + toNonNegativeNumber(p.coveredAreaSqFt, 0),
      0
    );
    const totalGroundMarla = totalGroundSqFt / marlaSqFt;
    const openAreaMarla = Math.max(0, roundDecimals(landMarla - totalGroundMarla, 4));

    if (propTypeStr === '70') {
      const firstP = groundPortions[0] || safePortions[0];
      if (firstP) {
        const dcRate = toNonNegativeNumber(firstP.dcRate, 0);
        const val = landMarla * dcRate;
        const isRes = String(firstP.buildingTypeId) === '1';
        if (isRes) resVal += val;
        else commVal += val;
        portionBreakdown.push({
          label: 'Site (Land Only)',
          category: isRes ? 'Residential' : 'Commercial',
          coveredAreaSqFt: toNonNegativeNumber(firstP.coveredAreaSqFt, 0),
          landValue: roundPkr(val),
          structureValue: 0,
          totalValue: roundPkr(val)
        });
      }
    } else {
      const hasGround = groundPortions.length > 0;
      safePortions.forEach((p, idx) => {
        const coveredSqFt = toNonNegativeNumber(p.coveredAreaSqFt, 0);
        const dcRate = toNonNegativeNumber(p.dcRate, 0);
        const structureRate = toNonNegativeNumber(p.structureRate, 0);
        const isGround = p.portionType === 'Ground' || String(p.portionNo) === '51';
        const isRes = String(p.buildingTypeId) === '1';
        const bObj = PUNJAB_UIPT_BUILDING_TYPES.find((b) => b.id === String(p.buildingTypeId));
        const bName = bObj ? bObj.name : isRes ? 'House' : 'Commercial';

        let landComponent = 0;
        const structureComponent = coveredSqFt * structureRate;

        if (propTypeStr === '80') {
          if (isGround && totalGroundSqFt > 0) {
            const openShare = openAreaMarla * (coveredSqFt / totalGroundSqFt);
            landComponent = openShare * dcRate;
          }
        } else if (isGround) {
          const coveredMarla = coveredSqFt / marlaSqFt;
          const openShare =
            totalGroundSqFt > 0 ? openAreaMarla * (coveredSqFt / totalGroundSqFt) : openAreaMarla;
          landComponent = (coveredMarla + openShare) * dcRate;
        } else if (!hasGround && idx === 0) {
          landComponent = landMarla * dcRate;
        }

        const rawVal = landComponent + structureComponent;
        const finalVal = rawVal * hotelMultiplier;

        if (isRes) resVal += finalVal;
        else commVal += finalVal;

        const pLabel = isGround
          ? 'Ground Floor'
          : `${p.portionType || 'Floor'} ${p.portionDisplayNo || p.portionNo || ''}`.trim();

        portionBreakdown.push({
          label: `${pLabel} — ${bName}`,
          category: isRes ? 'Residential' : 'Commercial',
          coveredAreaSqFt: coveredSqFt,
          landValue: roundPkr(landComponent * hotelMultiplier),
          structureValue: roundPkr(structureComponent * hotelMultiplier),
          totalValue: roundPkr(finalVal)
        });
      });
    }
  }

  const totalVal = resVal + commVal;

  let activeSlab = rules.slabs[0];
  for (let i = 0; i < rules.slabs.length; i += 1) {
    const s = rules.slabs[i];
    const aboveMin = i === 0 ? totalVal >= s.min : totalVal > s.min;
    const withinMax = s.max === null || totalVal <= s.max;
    if (aboveMin && withinMax) {
      activeSlab = s;
      break;
    }
  }

  const resRate = activeSlab.residentialRate;
  const commRate = activeSlab.commercialRate;
  const resCalc = resVal * resRate;
  const commCalc = commVal * commRate;
  const totalTax = resCalc + commCalc;

  const displayRate =
    totalVal <= rules.residentialExemptLimit
      ? commVal > 0
        ? commRate
        : 0
      : activeSlab.commercialRate;

  const earlyRebate = totalTax * rules.earlyPaymentRebateRate;
  const netAfterRebate = totalTax - earlyRebate;

  let note = `Slab applied: ${activeSlab.label} (${marlaSqFt} sq.ft./Marla for ${districtObj ? districtObj.name : 'district'}).`;
  if (hotelMultiplier > 1) {
    note += ` Includes ${hotelMultiplier}x Hotel valuation multiplier.`;
  }
  if (totalVal <= rules.residentialExemptLimit && resVal > 0 && commVal === 0) {
    note = 'Residential properties with DC Value up to Rs. 5,000,000 are exempt from Punjab UIPT.';
  }

  return {
    districtName: districtObj ? districtObj.name : 'Lahore',
    tehsilName: tehsilObj ? tehsilObj.name : '',
    propertyTypeName: propTypeObj.name,
    marlaSqFt,
    hotelMultiplier,
    totalPropertyValue: roundPkr(totalVal),
    totalPropertyValueExact: roundDecimals(totalVal, 2),
    propertyValueResidential: roundPkr(resVal),
    propertyValueCommercial: roundPkr(commVal),
    taxRate: displayRate,
    residentialTaxRate: resRate,
    commercialTaxRate: commRate,
    slabLabel: activeSlab.label,
    residentialCalculatedValue: roundPkr(resCalc),
    commercialCalculatedValue: roundPkr(commCalc),
    dcCalculatedTax: roundPkr(totalTax),
    dcCalculatedTaxExact: roundDecimals(totalTax, 2),
    earlyPaymentRebate5Pct: roundPkr(earlyRebate),
    netTaxAfterRebate: roundPkr(netAfterRebate),
    portionBreakdown,
    isExempt: totalTax === 0 && totalVal > 0,
    note
  };
}
