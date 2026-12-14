import { DEFAULT_SECP_RULES } from './default-rules.js';
import { roundPkr, toNonNegativeNumber } from './utils.js';

/**
 * Calculates SECP Company Incorporation & Name Reservation Government Fees
 * under the Seventh Schedule of the Companies Act, 2017 (Online eZfile vs Physical).
 */
export function calculateSecpFee(
  {
    authorizedCapital = 100000,
    submissionMode = 'online', // 'online' | 'physical'
    includeNameReservation = true
  },
  rules = DEFAULT_SECP_RULES
) {
  const capital = Math.max(
    rules.incorporation.baseCapitalThreshold,
    toNonNegativeNumber(authorizedCapital, rules.incorporation.baseCapitalThreshold)
  );

  const extraCapital = Math.max(0, capital - rules.incorporation.baseCapitalThreshold);
  const extraSlabs = Math.ceil(extraCapital / rules.incorporation.incrementStep);
  const incrementTotal = extraSlabs * rules.incorporation.incrementFee;

  const onlineIncorpFee = rules.incorporation.onlineBaseFee + incrementTotal;
  const physicalIncorpFee = rules.incorporation.physicalBaseFee + incrementTotal;

  const onlineNameFee = includeNameReservation ? rules.nameReservation.online : 0;
  const physicalNameFee = includeNameReservation ? rules.nameReservation.physical : 0;

  const onlineTotal = onlineIncorpFee + onlineNameFee;
  const physicalTotal = physicalIncorpFee + physicalNameFee;

  const isOnline = submissionMode !== 'physical';

  return {
    authorizedCapital: roundPkr(capital),
    submissionMode: isOnline ? 'online' : 'physical',
    includeNameReservation,
    extraCapitalSlabs: extraSlabs,
    nameReservationFee: roundPkr(isOnline ? onlineNameFee : physicalNameFee),
    incorporationFee: roundPkr(isOnline ? onlineIncorpFee : physicalIncorpFee),
    totalGovernmentFee: roundPkr(isOnline ? onlineTotal : physicalTotal),
    comparison: {
      onlineTotal: roundPkr(onlineTotal),
      physicalTotal: roundPkr(physicalTotal),
      onlineSavings: roundPkr(physicalTotal - onlineTotal)
    }
  };
}
