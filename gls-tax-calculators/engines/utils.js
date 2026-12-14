/**
 * Shared math, slab lookup, and PKR formatting utilities for GLS Tax Calculators.
 */

export function toNonNegativeNumber(value, fallback = 0) {
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) return fallback;
  return num;
}

export function roundPkr(value) {
  return Math.round(Number(value) || 0);
}

export function roundDecimals(value, decimals = 2) {
  const factor = 10 ** decimals;
  return Math.round((Number(value) || 0) * factor) / factor;
}

export function formatPkr(amount) {
  const rounded = roundPkr(amount);
  return `Rs. ${rounded.toLocaleString('en-PK')}`;
}

export function formatPercent(rate, decimals = 2) {
  return `${roundDecimals((Number(rate) || 0) * 100, decimals)}%`;
}

/**
 * Computes progressive slab tax for a given annual income and sorted slab array.
 * Each slab: { min, max (number|null), fixed, rate }.
 */
export function computeSlabTax(income, slabs) {
  const safeIncome = toNonNegativeNumber(income, 0);
  if (!Array.isArray(slabs) || slabs.length === 0) {
    throw new Error('Tax slabs array is required.');
  }

  let matchedIndex = 0;
  for (let i = 0; i < slabs.length; i += 1) {
    const slab = slabs[i];
    const aboveMin = i === 0 ? safeIncome >= slab.min : safeIncome > slab.min;
    const withinMax = slab.max === null || safeIncome <= slab.max;
    if (aboveMin && withinMax) {
      matchedIndex = i;
      break;
    }
  }

  const activeSlab = slabs[matchedIndex];
  const taxableExcess = Math.max(0, safeIncome - activeSlab.min);
  const tax = activeSlab.fixed + taxableExcess * activeSlab.rate;

  return {
    tax,
    slabIndex: matchedIndex,
    slab: activeSlab,
    taxableExcess
  };
}
