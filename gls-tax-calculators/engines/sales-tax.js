import { DEFAULT_SALES_TAX_RULES } from './default-rules.js';
import { roundDecimals, roundPkr, toNonNegativeNumber } from './utils.js';

/**
 * Calculates Pakistan Federal GST (FBR 18% / +4% Further Tax) and Provincial
 * Sales Tax on Services (PRA, SRB, KPRA, BRA, ICT), in both Add and Remove modes.
 */
export function calculateSalesTax(
  {
    amount = 0,
    mode = 'add', // 'add' (tax-exclusive -> inclusive) | 'remove' (tax-inclusive -> exclusive)
    presetId = 'fbr-gst-18',
    customRate = null // optional decimal e.g. 0.16 for 16%
  },
  rules = DEFAULT_SALES_TAX_RULES
) {
  const safeAmount = toNonNegativeNumber(amount, 0);
  const preset = rules.presets.find((p) => p.id === presetId) || rules.presets[0];

  const baseRate = customRate !== null && customRate !== ''
    ? toNonNegativeNumber(customRate, 0)
    : preset.rate;
  const furtherTaxRate = customRate !== null && customRate !== '' ? 0 : (preset.furtherTax || 0);
  const totalRate = baseRate + furtherTaxRate;

  let netAmount = 0;
  let grossAmount = 0;
  let baseTaxAmount = 0;
  let furtherTaxAmount = 0;

  if (mode === 'remove') {
    grossAmount = safeAmount;
    netAmount = totalRate > 0 ? safeAmount / (1 + totalRate) : safeAmount;
    baseTaxAmount = netAmount * baseRate;
    furtherTaxAmount = netAmount * furtherTaxRate;
  } else {
    netAmount = safeAmount;
    baseTaxAmount = netAmount * baseRate;
    furtherTaxAmount = netAmount * furtherTaxRate;
    grossAmount = netAmount + baseTaxAmount + furtherTaxAmount;
  }

  const totalTaxAmount = baseTaxAmount + furtherTaxAmount;

  return {
    mode,
    presetId: customRate !== null && customRate !== '' ? 'custom' : preset.id,
    label: customRate !== null && customRate !== '' ? `Custom Rate (${roundDecimals(baseRate * 100, 2)}%)` : preset.label,
    authority: customRate !== null && customRate !== '' ? 'Custom' : preset.authority,
    baseRate: roundDecimals(baseRate, 4),
    furtherTaxRate: roundDecimals(furtherTaxRate, 4),
    totalRate: roundDecimals(totalRate, 4),
    netAmount: roundPkr(netAmount),
    baseTaxAmount: roundPkr(baseTaxAmount),
    furtherTaxAmount: roundPkr(furtherTaxAmount),
    totalTaxAmount: roundPkr(totalTaxAmount),
    grossAmount: roundPkr(grossAmount)
  };
}
