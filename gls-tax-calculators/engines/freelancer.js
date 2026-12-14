import { roundDecimals, roundPkr, toNonNegativeNumber } from './utils.js';

const PLATFORM_DEFAULT_FEES = {
  direct: 0,
  fiverr: 0.20,
  upwork: 0.10
};

/**
 * Calculates Pakistani Freelancer / IT Exporter net PKR take-home under Section 154A.
 * Compares PSEB-registered (0.25% final tax) vs Non-PSEB (1% final tax).
 */
export function calculateFreelancerTax({
  amountUsd = 0,
  exchangeRate = 278,
  platform = 'direct', // 'direct' | 'fiverr' | 'upwork' | 'custom'
  customPlatformFeePct = 0, // percentage e.g. 5 for 5%
  withdrawalFeeUsd = 0,
  fxSpreadPct = 0, // bank/Payoneer FX spread percentage e.g. 2 for 2%
  isPsebRegistered = true,
  isFiler = true
}) {
  const grossUsd = toNonNegativeNumber(amountUsd, 0);
  const rate = toNonNegativeNumber(exchangeRate, 278);
  const withdrawalFee = toNonNegativeNumber(withdrawalFeeUsd, 0);
  const spreadDecimal = toNonNegativeNumber(fxSpreadPct, 0) / 100;

  const platformFeeDecimal =
    platform === 'custom'
      ? toNonNegativeNumber(customPlatformFeePct, 0) / 100
      : (PLATFORM_DEFAULT_FEES[platform] ?? 0);

  const platformFeeUsd = grossUsd * platformFeeDecimal;
  const remittedUsd = Math.max(0, grossUsd - platformFeeUsd - withdrawalFee);

  const effectiveExchangeRate = rate * (1 - spreadDecimal);
  const grossPkr = remittedUsd * effectiveExchangeRate;

  // Section 154A rates
  const taxRate = isFiler ? (isPsebRegistered ? 0.0025 : 0.01) : 0.02;
  const taxPkr = grossPkr * taxRate;
  const netPkr = grossPkr - taxPkr;

  const nonPsebFilerTax = grossPkr * 0.01;
  const psebSavingsPkr = isFiler && isPsebRegistered ? nonPsebFilerTax - taxPkr : 0;

  return {
    platform,
    grossUsd: roundDecimals(grossUsd, 2),
    platformFeeUsd: roundDecimals(platformFeeUsd, 2),
    withdrawalFeeUsd: roundDecimals(withdrawalFee, 2),
    remittedUsd: roundDecimals(remittedUsd, 2),
    exchangeRate: roundDecimals(rate, 2),
    effectiveExchangeRate: roundDecimals(effectiveExchangeRate, 2),
    grossPkr: roundPkr(grossPkr),
    isPsebRegistered,
    isFiler,
    taxRate: roundDecimals(taxRate, 4),
    taxPkr: roundPkr(taxPkr),
    netPkr: roundPkr(netPkr),
    psebSavingsPkr: roundPkr(psebSavingsPkr)
  };
}
