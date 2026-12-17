import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  calculateSalaryTax,
  solveNetToGross,
  calculateBusinessTax,
  calculatePropertyTransferTax,
  calculateWithholdingTax,
  calculateSalesTax,
  calculateSuperTax,
  calculateFreelancerTax,
  calculateSecpFee,
  calculateTrademarkFee,
  calculatePropertyCgt,
  calculateRentalIncomeTax,
  calculatePtaPhoneTax,
  calculateCustomsDuty,
  calculateVehicleTax,
  calculateNonFilerImpact,
  calculateSharesCgt,
  calculateTaxDepreciation,
  calculateProfessionalTax,
  calculateEcommerceTax,
  calculateStampDuty,
  calculatePunjabUiptTax,
  calculateAnnualPropertyTax,
  convertLandUnits,
  calculateAttestationFees,
  calculateGratuitySettlement,
  calculateEobiAndOvertime,
  calculateGovtPension,
  convertAmountInWords,
  calculateWirasat,
  calculateCourtFee,
  calculateZakat,
  calculateElectricityTaxCert,
  calculateDomesticElectricityBill,
  calculateCommercialElectricityBill,
  calculateGasBill,
  calculateSolarNetMetering,
  calculatePlotArea,
  calculateHouseConstruction,
  calculateBrickWall,
  calculateCarOnRoadAndBike,
  calculateMotorwayAndChallan,
  calculateFuelCost,
  calculatePassportAndLicence,
  calculateVisaFee,
  calculateGoldSilverUnits,
  generatePakistanIbanAndWallet,
  calculatePakistanInflation,
  convertIslamicDesiCalendar,
  calculateDomicileFee,
  URDU_UI_STRINGS,
  DEFAULT_SALARY_RULES,
  DEFAULT_BUSINESS_RULES,
  DEFAULT_PROPERTY_RULES,
  DEFAULT_WITHHOLDING_RULES,
  DEFAULT_SALES_TAX_RULES,
  DEFAULT_SUPER_TAX_RULES,
  DEFAULT_SECP_RULES,
  DEFAULT_IPO_RULES,
  DEFAULT_PROPERTY_CGT_RULES,
  DEFAULT_RENTAL_RULES,
  DEFAULT_PTA_RULES
} from '../engines/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const readJson = (name) =>
  JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', name), 'utf8'));

test('data/*.json files stay strictly in sync with default-rules.js', () => {
  const salaryJson = readJson('salary-slabs.json');
  assert.deepEqual(salaryJson.years['2026-27'].slabs, DEFAULT_SALARY_RULES.years['2026-27'].slabs);
  assert.deepEqual(salaryJson.years['2025-26'].slabs, DEFAULT_SALARY_RULES.years['2025-26'].slabs);
  assert.deepEqual(salaryJson.years['2024-25'].slabs, DEFAULT_SALARY_RULES.years['2024-25'].slabs);

  const bizJson = readJson('business-slabs.json');
  assert.deepEqual(bizJson.years['2026-27'].slabs, DEFAULT_BUSINESS_RULES.years['2026-27'].slabs);

  const propJson = readJson('property-rates.json');
  assert.deepEqual(propJson.federal, DEFAULT_PROPERTY_RULES.federal);
  assert.deepEqual(propJson.provinces, DEFAULT_PROPERTY_RULES.provinces);

  const whtJson = readJson('withholding-rates.json');
  assert.deepEqual(whtJson.sections, DEFAULT_WITHHOLDING_RULES.sections);

  const stJson = readJson('sales-tax-rates.json');
  assert.deepEqual(stJson.presets, DEFAULT_SALES_TAX_RULES.presets);

  const superJson = readJson('super-tax-rates.json');
  assert.deepEqual(superJson.years, DEFAULT_SUPER_TAX_RULES.years);

  const secpJson = readJson('secp-fees.json');
  assert.deepEqual(secpJson.incorporation, DEFAULT_SECP_RULES.incorporation);

  const ipoJson = readJson('ipo-trademark-fees.json');
  assert.deepEqual(ipoJson.forms, DEFAULT_IPO_RULES.forms);

  const cgtJson = readJson('property-cgt-rates.json');
  assert.deepEqual(cgtJson.preJuly2024HoldingRates, DEFAULT_PROPERTY_CGT_RULES.preJuly2024HoldingRates);

  const rentalJson = readJson('rental-tax-rules.json');
  assert.equal(rentalJson.repairAllowanceRatio, DEFAULT_RENTAL_RULES.repairAllowanceRatio);

  const ptaJson = readJson('pta-phone-rates.json');
  assert.deepEqual(ptaJson.usdSlabs, DEFAULT_PTA_RULES.usdSlabs);
});

test('Salary Tax FY 2026-27 slabs and abolition of surcharge', () => {
  // Tax-free up to Rs. 50,000/month (600,000/year)
  const exempt = calculateSalaryTax({ amount: 50000, period: 'monthly', taxYear: '2026-27' });
  assert.equal(exempt.annualTax, 0);

  // Rs. 300,000/month = Rs. 3,600,000/year -> Slab 3.2M-4.1M: 316,000 + 25% of 400,000 = 416,000
  const mid = calculateSalaryTax({
    amount: 300000,
    period: 'monthly',
    taxYear: '2026-27',
    compareWithYear: '2025-26'
  });
  assert.equal(mid.annualTax, 416000);
  // In 2025-26: 346,000 + 30% of 400,000 = 466,000 -> savings of Rs. 50,000/year
  assert.equal(mid.comparison.otherAnnualTax, 466000);
  assert.equal(mid.comparison.annualDifference, -50000);

  // Rs. 12,000,000/year -> 2026-27 has NO surcharge; 2025-26 has 9% surcharge
  const high2027 = calculateSalaryTax({ amount: 12000000, period: 'yearly', taxYear: '2026-27' });
  assert.equal(high2027.surchargeApplies, false);
  // 1,424,000 + 35% of 5,000,000 = 3,174,000
  assert.equal(high2027.annualTax, 3174000);

  const high2026 = calculateSalaryTax({ amount: 12000000, period: 'yearly', taxYear: '2025-26' });
  assert.equal(high2026.surchargeApplies, true);
  // Base: 616,000 + 35% of 7,900,000 = 3,381,000; + 9% surcharge = 3,685,290
  assert.equal(high2026.baseAnnualTax, 3381000);
  assert.equal(high2026.annualTax, 3685290);

  // Historical Years: 2023-24, 2022-23, 2021-22 (no surcharge)
  const y2024 = calculateSalaryTax({ amount: 3000000, period: 'yearly', taxYear: '2023-24' });
  assert.equal(y2024.annualTax, 165000 + 600000 * 0.225); // 300,000
  const y2023 = calculateSalaryTax({ amount: 3000000, period: 'yearly', taxYear: '2022-23' });
  assert.equal(y2023.annualTax, 165000 + 600000 * 0.20); // 285,000
  const y2022 = calculateSalaryTax({ amount: 3000000, period: 'yearly', taxYear: '2021-22' });
  assert.equal(y2022.annualTax, 195000 + 500000 * 0.175); // 282,500
});

test('Net-to-Gross Reverse Salary Solver round-trips accurately', () => {
  const solved = solveNetToGross({ targetNet: 250000, period: 'monthly', taxYear: '2026-27' });
  assert.ok(Math.abs(solved.achievedMonthlyNet - 250000) <= 2);

  // Above Rs. 10M surcharge cliff in 2025-26
  const solvedHigh = solveNetToGross({ targetNet: 9000000, period: 'yearly', taxYear: '2025-26' });
  assert.equal(solvedHigh.surchargeApplies, true);
  assert.ok(Math.abs(solvedHigh.achievedAnnualNet - 9000000) <= 5);
});

test('Business & AOP Tax handles 75% salary rule, professional AOP 40% cap, and 10% surcharge', () => {
  // Pure business profit Rs. 4,000,000 -> 650,000 + 40% of 800,000 = 970,000
  const biz = calculateBusinessTax({ businessProfit: 4000000, entityType: 'individual' });
  assert.equal(biz.regimeApplied, 'business_aop');
  assert.equal(biz.annualTax, 970000);

  // Salary > 75% of total triggers salaried slabs
  const mostlySalary = calculateBusinessTax({
    businessProfit: 500000,
    salaryIncome: 3100000,
    entityType: 'individual'
  });
  assert.equal(mostlySalary.regimeApplied, 'salaried');
  assert.equal(mostlySalary.annualTax, 416000);

  // Professional AOP capped at 40% above Rs. 5.6M vs standard 45%
  const stdAop = calculateBusinessTax({ businessProfit: 8000000, entityType: 'aop', isProfessionalAop: false });
  const proAop = calculateBusinessTax({ businessProfit: 8000000, entityType: 'aop', isProfessionalAop: true });
  assert.equal(stdAop.annualTax, 1610000 + 2400000 * 0.45);
  assert.equal(proAop.annualTax, 1610000 + 2400000 * 0.40);
});

test('Property Transfer Tax (Sec 236K & 236C) handles Filer, Non-Filer slabs, and Overseas NICOP', () => {
  const res = calculatePropertyTransferTax({
    declaredPrice: 20000000,
    fbrValue: 25000000,
    dcValue: 18000000,
    province: 'punjab',
    area: 'urban',
    buyerStatus: 'filer',
    sellerStatus: 'non_filer'
  });
  assert.equal(res.federalBaseValue, 25000000);
  assert.equal(res.buyer.section236K.amount, 312500); // 1.25% of 25M
  assert.equal(res.seller.section236C.amount, 2875000); // 11.5% of 25M

  // Overseas buyer qualifies for 1.25% filer rate
  const overseas = calculatePropertyTransferTax({
    declaredPrice: 60000000,
    buyerStatus: 'overseas',
    sellerStatus: 'overseas'
  });
  assert.equal(overseas.buyer.section236K.rate, 0.0125);
  assert.equal(overseas.seller.section236C.rate, 0.0275);

  // Non-filer > 50M up to 100M pays 14.5% on 236K
  const nonFilerHigh = calculatePropertyTransferTax({
    declaredPrice: 60000000,
    buyerStatus: 'non_filer',
    sellerStatus: 'filer'
  });
  assert.equal(nonFilerHigh.buyer.section236K.rate, 0.145);
});

test('Withholding Tax handles flat sections, Sec 155 rent slabs, and Sec 231AB cash threshold', () => {
  const goods = calculateWithholdingTax({ sectionId: '153-1-a-company', amount: 1000000, isFiler: true });
  assert.equal(goods.taxToDeduct, 50000);
  assert.equal(goods.comparison.nonFilerTax, 100000);

  // Cash withdrawal Rs. 50,000 exact -> 0; Rs. 60,000 non-filer -> 0.8% on full 60,000 = 480
  const cashOk = calculateWithholdingTax({ sectionId: '231AB-cash', amount: 50000, isFiler: false });
  assert.equal(cashOk.taxToDeduct, 0);
  const cashTaxed = calculateWithholdingTax({ sectionId: '231AB-cash', amount: 60000, isFiler: false });
  assert.equal(cashTaxed.taxToDeduct, 480);

  // Sec 155 individual rent Rs. 1,000,000/yr -> 15,000 + 10% of 400,000 = 55,000 (filer)
  const rent = calculateWithholdingTax({ sectionId: '155-ind-aop', amount: 1000000, isFiler: true });
  assert.equal(rent.taxToDeduct, 55000);
});

test('Sales Tax Add & Remove modes match inversely', () => {
  const added = calculateSalesTax({ amount: 100000, mode: 'add', presetId: 'fbr-gst-18' });
  assert.equal(added.totalTaxAmount, 18000);
  assert.equal(added.grossAmount, 118000);

  const removed = calculateSalesTax({ amount: 118000, mode: 'remove', presetId: 'fbr-gst-18' });
  assert.equal(removed.netAmount, 100000);
  assert.equal(removed.totalTaxAmount, 18000);
});

test('Super Tax Section 4C applies on entire income and reflects FY 2026-27 reforms', () => {
  // General Rs. 400M: 0% in 2026-27, 5.5% in 2025-26
  const gen400 = calculateSuperTax({ section4cIncome: 400000000, taxYear: '2026-27', sector: 'general' });
  assert.equal(gen400.superTax, 0);
  assert.equal(gen400.comparison.otherSuperTax, 22000000);

  // General Rs. 600M in 2026-27 -> 8% of entire 600M = 48M
  const gen600 = calculateSuperTax({ section4cIncome: 600000000, taxYear: '2026-27', sector: 'general' });
  assert.equal(gen600.superTax, 48000000);

  // Banking Rs. 200M in 2026-27 -> 10% of entire 200M = 20M
  const bank200 = calculateSuperTax({ section4cIncome: 200000000, taxYear: '2026-27', sector: 'banking' });
  assert.equal(bank200.superTax, 20000000);
});

test('Freelancer Tax computes PSEB 0.25% vs standard 1% under Sec 154A', () => {
  const pseb = calculateFreelancerTax({
    amountUsd: 1000,
    exchangeRate: 280,
    platform: 'direct',
    isPsebRegistered: true,
    isFiler: true
  });
  assert.equal(pseb.grossPkr, 280000);
  assert.equal(pseb.taxPkr, 700); // 0.25%
  assert.equal(pseb.psebSavingsPkr, 2100); // saves 0.75% vs 1%
});

test('Phase 2: SECP Fee matches Seventh Schedule online vs physical slabs', () => {
  const cap100k = calculateSecpFee({ authorizedCapital: 100000, submissionMode: 'online', includeNameReservation: true });
  assert.equal(cap100k.incorporationFee, 6655);
  assert.equal(cap100k.nameReservationFee, 1000);
  assert.equal(cap100k.totalGovernmentFee, 7655);

  const cap1m = calculateSecpFee({ authorizedCapital: 1000000, submissionMode: 'online', includeNameReservation: false });
  assert.equal(cap1m.incorporationFee, 15043);

  const cap5mPhys = calculateSecpFee({ authorizedCapital: 5000000, submissionMode: 'physical', includeNameReservation: false });
  assert.equal(cap5mPhys.incorporationFee, 57768);
});

test('Phase 2: IPO Trademark Fee computes TM-55, TM-1, TM-11 per class', () => {
  const tm = calculateTrademarkFee({ numberOfMarks: 2, classesPerMark: 2, includeSearch: true });
  assert.equal(tm.totalApplications, 4);
  assert.equal(tm.upfrontGovernmentFee, 16000); // 4 * (1000 + 3000)
  assert.equal(tm.finalStageGovernmentFee, 36000); // 4 * 9000
  assert.equal(tm.totalGovernmentFee, 52000);
});

test('Phase 2: Property CGT handles post-July-2024 flat 15% and pre-July-2024 holding schedule', () => {
  const postFiler = calculatePropertyCgt({
    purchasePrice: 10000000,
    salePrice: 15000000,
    acquiredPeriod: 'on_or_after_july_2024',
    isFiler: true,
    section236CPaid: 412500
  });
  assert.equal(postFiler.capitalGain, 5000000);
  assert.equal(postFiler.cgtAmount, 750000);
  assert.equal(postFiler.netPayableWithReturn, 337500);

  const preExempt = calculatePropertyCgt({
    purchasePrice: 10000000,
    salePrice: 15000000,
    acquiredPeriod: 'before_july_2024',
    propertyType: 'flat',
    holdingYears: 3
  });
  assert.equal(preExempt.cgtAmount, 0);
});

test('Phase 2: Rental Income Tax applies 20% repair allowance, pagri 1/10th, and Sec 155 credit', () => {
  const rental = calculateRentalIncomeTax({
    rentAmount: 200000,
    period: 'monthly',
    ownerType: 'individual_aop',
    tenantDeducts155: true,
    isFiler: true
  });
  // Gross = 2,400,000; 20% repair = 480,000; Taxable = 1,920,000
  assert.equal(rental.ownerGrossRent, 2400000);
  assert.equal(rental.taxableRentalIncome, 1920000);
  // Business slab 1.6M-3.2M: 170,000 + 30% of 320,000 = 266,000
  assert.equal(rental.annualTax, 266000);
  // Sec 155 on 2,400,000: 155,000 + 25% of 400,000 = 255,000
  assert.equal(rental.section155Deducted, 255000);
  assert.equal(rental.balancePayable, 11000);
});

test('Phase 2: PTA Phone Tax distinguishes Passport vs CNIC and >$500 25% Sales Tax', () => {
  const passport = calculatePtaPhoneTax({ customsValueUsd: 1000, exchangeRate: 278, route: 'passport', isFiler: true });
  const cnic = calculatePtaPhoneTax({ customsValueUsd: 1000, exchangeRate: 278, route: 'cnic', isFiler: true });
  assert.equal(passport.salesTaxRate, 0.25);
  assert.equal(passport.additionalCustomsDuty, 0);
  assert.equal(passport.withholdingIncomeTax, 0);
  assert.ok(cnic.totalTax > passport.totalTax);
});

test('Phase 3: Customs Duty & Vehicle Token/231B Tax', () => {
  const customs = calculateCustomsDuty({ cifValueUsd: 5000, exchangeRate: 278, presetId: 'machinery', isFiler: true });
  assert.equal(customs.cifPkr, 1390000);
  assert.ok(customs.totalDutiesAndTaxes > 0);

  const car = calculateVehicleTax({ engineSlabId: '1301_1500', province: 'punjab', isFiler: true, vehicleInvoiceValue: 5000000 });
  assert.equal(car.totalAnnualToken, 7000); // 4500 + 2500
  assert.equal(car.sec231BTax, 75000); // 1.5%
});

test('Group A: Non-Filer Impact, Shares CGT, Depreciation, Prof Tax & E-commerce', () => {
  const nf = calculateNonFilerImpact({ propertyPurchase: 10000000, carPurchase: 0, annualCashWithdrawalsOver50k: 0, annualBankProfit: 0, annualDividends: 0 });
  assert.equal(nf.totalExtraNonFilerLoss, 925000);

  const sh = calculateSharesCgt({ purchaseCost: 1000000, saleProceeds: 1500000, brokerageExpenses: 0, acquisitionBand: 'on_or_after_2024', isFiler: true });
  assert.equal(sh.cgtAmount, 75000);

  const dep = calculateTaxDepreciation({ assetClassId: 'plant_machinery', assetCost: 2000000, isNewEligibleAsset: true });
  assert.equal(dep.initialAllowance, 500000);
  assert.equal(dep.normalDepreciation, 225000); // 15% of 1,500,000

  const prof = calculateProfessionalTax({ categoryId: 'professional_firm', numberOfYears: 3 });
  assert.equal(prof.totalPayable, 6000);

  const ecom = calculateEcommerceTax({ sellingPrice: 5000, productCost: 2500, annualTurnover: 10000000 });
  assert.equal(ecom.shopkeepers1PctAnnualTax, 100000);
});

test('Group B: Punjab Stamp Duty, Annual Property Tax, Land Units & NADRA/MOFA Fees', () => {
  const rentStamp = calculateStampDuty({ instrument: 'rent_agreement', monthlyRent: 100000, leaseYears: 1, advanceOrPagri: 200000 });
  assert.equal(rentStamp.stampDuty, 39000); // 3.25% of 1,200,000
  assert.equal(rentStamp.advanceDuty, 4000); // 2% of 200,000

  const propTax = calculateAnnualPropertyTax({ city: 'punjab', annualRentalValue: 1000000, usage: 'rented', payEarlyRebate: true });
  assert.equal(propTax.netAnnualTax, 47500);

  const land = convertLandUnits({ value: 1, fromUnit: 'kanal', marlaSqFt: 225 });
  assert.equal(land.sqFt, 4500);
  assert.equal(land.marla, 20);

  const mofa = calculateAttestationFees({ service: 'mofa_apostille', subType: 'legal', documentCount: 2 });
  assert.equal(mofa.totalFee, 9000);
});

test('Group C: Gratuity, EOBI/Overtime & Govt Pension', () => {
  const grat = calculateGratuitySettlement({ lastGrossMonthlySalary: 130000, completedYears: 4, extraMonths: 8, unpaidWorkingDays: 0, unusedLeaveDays: 0 });
  // >6 months rounds up to 5 years; daily = 130,000 / 26 = 5,000; 5 * 30 * 5,000 = 750,000
  assert.equal(grat.qualifyingYears, 5);
  assert.equal(grat.gratuityAmount, 750000);

  const eobi = calculateEobiAndOvertime({ province: 'islamabad', numberOfEmployees: 10, employeeMonthlySalary: 41600, overtimeHours: 5 });
  assert.equal(eobi.employerSharePerEmployee, 2035);
  assert.equal(eobi.employeeSharePerEmployee, 407);
  assert.equal(eobi.totalMonthlyEobiCompany, 24420);

  const pen = calculateGovtPension({ averageQualifyingPay: 100000, qualifyingYears: 30, retirementAge: 60, commutationPct: 35 });
  assert.equal(pen.grossMonthlyPension, 70000);
  assert.equal(pen.netMonthlyPension, 45500);
});

test('Group D: Amount in Words (Urdu/En), Wirasat, Court Fee, Zakat & Urdu Labels completeness', () => {
  const words = convertAmountInWords({ amount: 125000 });
  assert.equal(words.englishPakistani, 'One Lakh Twenty Five Thousand Rupees Only');
  assert.ok(words.urduWords.includes('لاکھ'));

  const wirasat = calculateWirasat({ netEstate: 8000000, deceasedGender: 'male', spousesCount: 1, hasFather: false, hasMother: false, sons: 1, daughters: 1 });
  // Wife = 1/8 = 1,000,000; remaining 7,000,000 split 2:1 -> Son 4,666,667, Daughter 2,333,333
  assert.equal(wirasat.distribution[0].totalAmount, 1000000);

  const court = calculateCourtFee({ suitValuation: 500000, province: 'punjab' });
  assert.equal(court.courtFee, 15000); // capped at 15,000

  const zakat = calculateZakat({ cashAndBank: 1000000, goldTola: 0, silverTola: 0, deductibleLiabilities: 0, nisabStandard: 'silver' });
  assert.equal(zakat.isLiable, true);
  assert.equal(zakat.zakatPayable, 25000);

  assert.equal(Object.keys(URDU_UI_STRINGS.calculators).length, 49);
});

test('Utility Bills Tab: Sec 235 Cert, Domestic/Commercial Electricity, SNGPL Gas & Solar Net Billing', () => {
  const cert = calculateElectricityTaxCert({ connectionType: 'commercial', consumerType: 'individual_aop', monthlyBillBeforeTax: 45000 });
  // 1950 + 12% of 25,000 = 4,950/mo -> 59,400/yr
  assert.equal(cert.monthlySec235Tax, 4950);
  assert.equal(cert.annualSec235Tax, 59400);

  const dom = calculateDomesticElectricityBill({ units: 350, consumerCategory: 'unprotected', isFiler: true });
  assert.ok(dom.totalPayable > 0 && dom.incomeTaxSec235 === 0);

  const comm = calculateCommercialElectricityBill({ sanctionedLoadKw: 4, units: 600, isRegisteredForGst: false });
  assert.ok(comm.furtherTax4Pct > 0 && comm.incomeTaxSec235 > 0);

  const gas = calculateGasBill({ company: 'SNGPL', hm3: 1.2, consumerType: 'non_protected', gcv: 942, billingDays: 30 });
  assert.ok(gas.mmbtu > 4 && gas.totalPayable % 10 === 0);

  const sol = calculateSolarNetMetering({ regime: 'net_billing', peakImported: 120, offPeakImported: 380, exportedUnits: 600, sanctionedLoadKw: 10, buybackRate: 10 });
  assert.equal(sol.exportCredit, 6000);
  assert.ok(sol.monthlySavings > 0);
});

test('Property Construction & Daily Life Portals (12 new engines)', () => {
  assert.equal(calculatePlotArea({ frontFt: 25, backFt: 25, leftFt: 45, rightFt: 45, marlaStandard: 225 }).marla, 5);
  assert.ok(calculateHouseConstruction({ coveredAreaSqFt: 1950, qualityId: 'turnkey_aclass' }).totalEstimatedCost > 10000000);
  assert.ok(calculateBrickWall({ wallLengthFt: 40, wallHeightFt: 10, openingsSqFt: 35, thicknessInches: '9' }).totalBricks > 3000);

  assert.ok(calculateCarOnRoadAndBike({ vehicleType: 'car', exFactoryPrice: 4500000, engineCc: 1500, isFiler: true }).onRoadPrice > 4500000);
  assert.equal(calculateMotorwayAndChallan({ routeId: 'm2_lhr_isb', vehicleClass: 'car', isReturnTrip: true }).totalToll, 2860);
  assert.ok(calculateFuelCost({ distanceKm: 375, mileageKmPerL: 15, fuelPricePerL: 265 }).tripCost > 6000);
  assert.equal(calculatePassportAndLicence({ passportKey: '36_5', passportUrgency: 'urgent' }).passportFee, 15000);
  assert.ok(calculateVisaFee({ visaId: 'uk_visit_6m', applicants: 2 }).totalPkr > 80000);
  assert.equal(calculateGoldSilverUnits({ weight: 1, unit: 'tola', karat: 24, gold24kPerTola: 285000 }).goldValuePkr, 285000);
  assert.equal(generatePakistanIbanAndWallet({ bankCode: 'MEZN', accountNumber: '01010101234567' }).isValid, true);
  assert.ok(calculatePakistanInflation({ amount: 100000, fromYear: 2015, toYear: 2026 }).equivalentAmount > 250000);
  assert.ok(convertIslamicDesiCalendar({ dateStr: '2026-12-13' }).hijriUrdu.includes('ہجری'));

  const kpDom = calculateDomicileFee({ province: 'kpk', applicants: 2, otherCosts: 300 });
  assert.equal(kpDom.governmentFeeTotal, 440);
  assert.equal(kpDom.grandTotal, 740);
  assert.equal(calculateDomicileFee({ province: 'sindh_karachi', applicants: 1, otherCosts: 0 }).grandTotal, 600);
});

test('Punjab Excise Property Tax (UIPT) replica matches live Punjab Excise calculations', () => {
  // 1. Residential House <= 5M exempt (Lahore 225 sq.ft/marla)
  const res3m = calculatePunjabUiptTax({
    districtId: '180', tehsilId: '1850', landAreaMarla: 5, propertyTypeId: '10',
    portions: [{ portionType: 'Ground', portionNo: '51', coveredAreaSqFt: 1000, buildingTypeId: '1', dcRate: 400000, structureRate: 1000 }]
  });
  assert.equal(res3m.totalPropertyValue, 3000018);
  assert.equal(res3m.dcCalculatedTax, 0);

  // 2. Residential House 5.5M (0.07%)
  const res55 = calculatePunjabUiptTax({
    districtId: '180', tehsilId: '1850', landAreaMarla: 5, propertyTypeId: '10',
    portions: [{ portionType: 'Ground', portionNo: '51', coveredAreaSqFt: 1000, buildingTypeId: '1', dcRate: 900000, structureRate: 1000 }]
  });
  assert.equal(res55.totalPropertyValue, 5500040);
  assert.equal(res55.taxRate, 0.0007);
  assert.equal(res55.dcCalculatedTax, 3850);

  // 3. Residential House ~10M Lahore (0.08%) vs Multan 272.25 sq.ft/marla (0.07%)
  const res10Lhr = calculatePunjabUiptTax({
    districtId: '180', tehsilId: '1850', landAreaMarla: 5, propertyTypeId: '10',
    portions: [{ portionType: 'Ground', portionNo: '51', coveredAreaSqFt: 1000, buildingTypeId: '1', dcRate: 1800000, structureRate: 1000 }]
  });
  assert.equal(res10Lhr.totalPropertyValue, 10000080);
  assert.equal(res10Lhr.taxRate, 0.0008);
  assert.equal(res10Lhr.dcCalculatedTax, 8000);

  const res10Mtn = calculatePunjabUiptTax({
    districtId: '260', tehsilId: '2120', landAreaMarla: 5, propertyTypeId: '10',
    portions: [{ portionType: 'Ground', portionNo: '51', coveredAreaSqFt: 1000, buildingTypeId: '1', dcRate: 1800000, structureRate: 1000 }]
  });
  assert.equal(res10Mtn.totalPropertyValue, 9999990);
  assert.equal(res10Mtn.taxRate, 0.0007);
  assert.equal(res10Mtn.dcCalculatedTax, 7000);

  // 4. Commercial Shop <= 5M still pays 0.07% (no exemption)
  const comm3m = calculatePunjabUiptTax({
    districtId: '180', tehsilId: '1850', landAreaMarla: 5, propertyTypeId: '10',
    portions: [{ portionType: 'Ground', portionNo: '51', coveredAreaSqFt: 1000, buildingTypeId: '2', dcRate: 400000, structureRate: 1000 }]
  });
  assert.equal(comm3m.totalPropertyValue, 3000018);
  assert.equal(comm3m.dcCalculatedTax, 2100);

  // 5. Mixed Ground Floor Shop + Floor 1 House
  const mixed = calculatePunjabUiptTax({
    districtId: '180', tehsilId: '1850', landAreaMarla: 5, propertyTypeId: '10',
    portions: [
      { portionType: 'Ground', portionNo: '51', coveredAreaSqFt: 1000, buildingTypeId: '2', dcRate: 1000000, structureRate: 1000 },
      { portionType: 'Floor', portionNo: '52', portionDisplayNo: '1', coveredAreaSqFt: 1000, buildingTypeId: '1', dcRate: 1000000, structureRate: 1000 }
    ]
  });
  assert.equal(mixed.totalPropertyValue, 7000044);
  assert.equal(mixed.propertyValueResidential, 1000000);
  assert.equal(mixed.propertyValueCommercial, 6000044);
  assert.equal(mixed.residentialCalculatedValue, 700);
  assert.equal(mixed.commercialCalculatedValue, 4200);
  assert.equal(mixed.dcCalculatedTax, 4900);

  // 6. Special Property Types: Open Plot, Graveyard, Site, Super Structure, Star Hotel (3x), Non-Star Hotel (2x)
  const openPlot = calculatePunjabUiptTax({
    districtId: '180', landAreaMarla: 5, propertyTypeId: '40', openPlotCategory: 'Residential', openPlotDCRate: 2000000, openPlotStructureRate: 0
  });
  assert.equal(openPlot.totalPropertyValue, 10000000);
  assert.equal(openPlot.dcCalculatedTax, 7000);

  const graveyard = calculatePunjabUiptTax({ districtId: '180', landAreaMarla: 5, propertyTypeId: '110' });
  assert.equal(graveyard.dcCalculatedTax, 0);

  const site = calculatePunjabUiptTax({
    districtId: '180', landAreaMarla: 5, propertyTypeId: '70',
    portions: [{ portionType: 'Ground', portionNo: '51', coveredAreaSqFt: 1000, buildingTypeId: '2', dcRate: 1800000, structureRate: 1000 }]
  });
  assert.equal(site.totalPropertyValue, 9000000);
  assert.equal(site.dcCalculatedTax, 6300);

  const superStruct = calculatePunjabUiptTax({
    districtId: '180', landAreaMarla: 5, propertyTypeId: '80',
    portions: [{ portionType: 'Ground', portionNo: '51', coveredAreaSqFt: 1000, buildingTypeId: '2', dcRate: 1800000, structureRate: 1000 }]
  });
  assert.equal(superStruct.totalPropertyValue, 2000080);
  assert.equal(superStruct.dcCalculatedTax, 1400);

  const starHotel = calculatePunjabUiptTax({
    districtId: '180', landAreaMarla: 5, propertyTypeId: '218', hotelSubType: '1', hotelCategory: '1',
    portions: [{ portionType: 'Ground', portionNo: '51', coveredAreaSqFt: 1000, buildingTypeId: '2', dcRate: 1800000, structureRate: 1000 }]
  });
  assert.equal(starHotel.totalPropertyValue, 30000240);
  assert.equal(starHotel.dcCalculatedTax, 27000);

  const nonStarHotel = calculatePunjabUiptTax({
    districtId: '180', landAreaMarla: 5, propertyTypeId: '218', hotelSubType: '1', hotelCategory: '0',
    portions: [{ portionType: 'Ground', portionNo: '51', coveredAreaSqFt: 1000, buildingTypeId: '2', dcRate: 1800000, structureRate: 1000 }]
  });
  assert.equal(nonStarHotel.totalPropertyValue, 20000160);
  assert.equal(nonStarHotel.dcCalculatedTax, 16000);
});
