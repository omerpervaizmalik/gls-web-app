import { roundDecimals, roundPkr, toNonNegativeNumber } from './utils.js';

export const DEFAULT_GROUP_C_RULES = {
  minimumWages2026: {
    punjab: { label: 'Punjab', monthly: 40000 },
    sindh: { label: 'Sindh', monthly: 43000 },
    islamabad: { label: 'Islamabad (ICT / Federal)', monthly: 40700 },
    kpk: { label: 'Khyber Pakhtunkhwa', monthly: 40000 },
    balochistan: { label: 'Balochistan', monthly: 40000 }
  },
  eobi: { employerRate: 0.05, employeeRate: 0.01, minMonthlyPension: 11500 },
  gratuity: { daysPerMonthDivisor: 26, daysPerYearGrant: 30, roundUpMonthsThreshold: 6 },
  commutationAgeFactors: {
    45: 24.5116,
    50: 20.5059,
    55: 16.3735,
    56: 15.5454,
    57: 14.7252,
    58: 13.9147,
    59: 13.1160,
    60: 12.3719
  }
};

/**
 * Calculates Pakistan Private Sector Gratuity (Standing Orders Ordinance: 30 days' wages per year)
 * and Complete Final Settlement (unpaid days + notice pay + unused annual leave).
 */
export function calculateGratuitySettlement(
  {
    lastGrossMonthlySalary = 150000,
    completedYears = 5,
    extraMonths = 7,
    unpaidWorkingDays = 10,
    unusedLeaveDays = 14,
    noticePayDays = 0
  },
  rules = DEFAULT_GROUP_C_RULES
) {
  const salary = toNonNegativeNumber(lastGrossMonthlySalary, 0);
  const yrs = Math.max(0, Math.floor(Number(completedYears) || 0));
  const mos = Math.max(0, Math.min(11, Math.floor(Number(extraMonths) || 0)));

  // Under Standing Orders, service exceeding 6 months counts as a full completed year
  const qualifyingYears = mos > rules.gratuity.roundUpMonthsThreshold ? yrs + 1 : yrs;
  const dailyRate26 = salary / rules.gratuity.daysPerMonthDivisor;
  const dailyRate30 = salary / 30;

  const gratuityAmount = qualifyingYears * rules.gratuity.daysPerYearGrant * dailyRate26;
  const unpaidSalary = toNonNegativeNumber(unpaidWorkingDays, 0) * dailyRate30;
  const leaveEncashment = toNonNegativeNumber(unusedLeaveDays, 0) * dailyRate30;
  const noticePay = toNonNegativeNumber(noticePayDays, 0) * dailyRate30;
  const totalSettlement = gratuityAmount + unpaidSalary + leaveEncashment + noticePay;

  return {
    qualifyingYears,
    gratuityAmount: roundPkr(gratuityAmount),
    unpaidSalary: roundPkr(unpaidSalary),
    leaveEncashment: roundPkr(leaveEncashment),
    noticePay: roundPkr(noticePay),
    totalSettlement: roundPkr(totalSettlement)
  };
}

/**
 * Calculates EOBI Contributions (5% Employer + 1% Employee on statutory minimum wage base)
 * and Statutory 2x Overtime Hourly Pay.
 */
export function calculateEobiAndOvertime(
  {
    province = 'punjab',
    numberOfEmployees = 10,
    employeeMonthlySalary = 60000,
    overtimeHours = 12
  },
  rules = DEFAULT_GROUP_C_RULES
) {
  const prov = rules.minimumWages2026[province] || rules.minimumWages2026.punjab;
  const headcount = Math.max(1, Math.round(Number(numberOfEmployees) || 1));
  const wageBase = prov.monthly;

  const employerPerEmp = wageBase * rules.eobi.employerRate;
  const employeePerEmp = wageBase * rules.eobi.employeeRate;
  const totalPerEmp = employerPerEmp + employeePerEmp;

  // Ordinary hourly rate based on 26 working days × 8 hours = 208 hours/month; overtime = 2x
  const salary = toNonNegativeNumber(employeeMonthlySalary, 0);
  const ordinaryHourlyRate = salary / 208;
  const overtimeHourlyRate = ordinaryHourlyRate * 2;
  const overtimePay = overtimeHourlyRate * toNonNegativeNumber(overtimeHours, 0);

  return {
    provinceLabel: prov.label,
    minimumWageBase: wageBase,
    numberOfEmployees: headcount,
    employerSharePerEmployee: roundPkr(employerPerEmp),
    employeeSharePerEmployee: roundPkr(employeePerEmp),
    totalMonthlyEobiCompany: roundPkr(totalPerEmp * headcount),
    totalAnnualEobiCompany: roundPkr(totalPerEmp * headcount * 12),
    ordinaryHourlyRate: roundDecimals(ordinaryHourlyRate, 2),
    overtimeHourlyRate: roundDecimals(overtimeHourlyRate, 2),
    totalOvertimePay: roundPkr(overtimePay)
  };
}

/**
 * Calculates Pakistan Government Gross Pension, 35% Commutation Lump Sum, and Net Monthly Pension.
 */
export function calculateGovtPension(
  {
    averageQualifyingPay = 120000,
    qualifyingYears = 30,
    retirementAge = 60,
    commutationPct = 35
  },
  rules = DEFAULT_GROUP_C_RULES
) {
  const pay = toNonNegativeNumber(averageQualifyingPay, 0);
  const yrs = Math.min(30, Math.max(10, Number(qualifyingYears) || 30));
  const commRatio = Math.min(35, Math.max(0, Number(commutationPct) || 0)) / 100;

  const grossPension = (pay * 0.70 * yrs) / 30;
  const commutedMonthlyPortion = grossPension * commRatio;
  const netMonthlyPension = grossPension - commutedMonthlyPortion;

  const ageKey = String(Math.min(60, Math.max(45, Math.round(Number(retirementAge) || 60))));
  const ageFactor = rules.commutationAgeFactors[ageKey] || 12.3719;
  const commutationLumpSum = commutedMonthlyPortion * 12 * ageFactor;

  return {
    qualifyingYears: yrs,
    ageFactor,
    grossMonthlyPension: roundPkr(grossPension),
    commutedMonthlyPortion: roundPkr(commutedMonthlyPortion),
    netMonthlyPension: roundPkr(netMonthlyPension),
    commutationLumpSum: roundPkr(commutationLumpSum)
  };
}
