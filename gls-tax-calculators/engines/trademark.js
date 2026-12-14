import { DEFAULT_IPO_RULES } from './default-rules.js';
import { roundPkr } from './utils.js';

/**
 * Calculates IPO-Pakistan Official Trademark Registration Government Fees
 * (TM-55 Optional Search, TM-1 Application, TM-11 Registration Certificate).
 */
export function calculateTrademarkFee(
  {
    numberOfMarks = 1,
    classesPerMark = 1,
    includeSearch = true
  },
  rules = DEFAULT_IPO_RULES
) {
  const marks = Math.max(1, Math.round(Number(numberOfMarks) || 1));
  const classes = Math.max(1, Math.round(Number(classesPerMark) || 1));
  const totalApplications = marks * classes;

  const searchFee = includeSearch ? totalApplications * rules.forms.tm55_search.feePerClass : 0;
  const applicationFee = totalApplications * rules.forms.tm1_application.feePerClass;
  const certificateFee = totalApplications * rules.forms.tm11_certificate.feePerClass;

  const upfrontTotal = searchFee + applicationFee;
  const grandTotal = upfrontTotal + certificateFee;

  return {
    numberOfMarks: marks,
    classesPerMark: classes,
    totalApplications,
    includeSearch,
    tm55SearchFee: roundPkr(searchFee),
    tm1ApplicationFee: roundPkr(applicationFee),
    tm11CertificateFee: roundPkr(certificateFee),
    upfrontGovernmentFee: roundPkr(upfrontTotal),
    finalStageGovernmentFee: roundPkr(certificateFee),
    totalGovernmentFee: roundPkr(grandTotal)
  };
}
