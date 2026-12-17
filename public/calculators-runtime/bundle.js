/* Auto-bundled classic browser build (50 Calculators + Line Icons + Related Links + Full Guides + Urdu Nastaliq) */
(function (global) {
  'use strict';
// --- engines\utils.js ---
/**
 * Shared math, slab lookup, and PKR formatting utilities for GLS Tax Calculators.
 */

function toNonNegativeNumber(value, fallback = 0) {
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) return fallback;
  return num;
}

function roundPkr(value) {
  return Math.round(Number(value) || 0);
}

function roundDecimals(value, decimals = 2) {
  const factor = 10 ** decimals;
  return Math.round((Number(value) || 0) * factor) / factor;
}

function formatPkr(amount) {
  const rounded = roundPkr(amount);
  return `Rs. ${rounded.toLocaleString('en-PK')}`;
}

function formatPercent(rate, decimals = 2) {
  return `${roundDecimals((Number(rate) || 0) * 100, decimals)}%`;
}

/**
 * Computes progressive slab tax for a given annual income and sorted slab array.
 * Each slab: { min, max (number|null), fixed, rate }.
 */
function computeSlabTax(income, slabs) {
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

// --- engines\default-rules.js ---
/**
 * Embedded default statutory rules mirroring `data/*.json` so engines work
 * in any browser, bundler, React/Next.js app, or Node environment with zero config.
 *
 * When updating annual Finance Act rates, update `data/*.json` and sync here
 * (verified automatically by `tests/engines.test.js`).
 */

const DEFAULT_SALARY_RULES = {
  salaryThresholdRatio: 0.75,
  years: {
    '2026-27': {
      label: 'FY 2026-27 (Tax Year 2027)',
      financeAct: 'Finance Act 2026',
      surcharge: null,
      slabs: [
        { min: 0, max: 600000, fixed: 0, rate: 0 },
        { min: 600000, max: 1200000, fixed: 0, rate: 0.01 },
        { min: 1200000, max: 2200000, fixed: 6000, rate: 0.11 },
        { min: 2200000, max: 3200000, fixed: 116000, rate: 0.20 },
        { min: 3200000, max: 4100000, fixed: 316000, rate: 0.25 },
        { min: 4100000, max: 5600000, fixed: 541000, rate: 0.29 },
        { min: 5600000, max: 7000000, fixed: 976000, rate: 0.32 },
        { min: 7000000, max: null, fixed: 1424000, rate: 0.35 }
      ]
    },
    '2025-26': {
      label: 'FY 2025-26 (Tax Year 2026)',
      financeAct: 'Finance Act 2025',
      surcharge: { section: '4AB', threshold: 10000000, rate: 0.09 },
      slabs: [
        { min: 0, max: 600000, fixed: 0, rate: 0 },
        { min: 600000, max: 1200000, fixed: 0, rate: 0.01 },
        { min: 1200000, max: 2200000, fixed: 6000, rate: 0.11 },
        { min: 2200000, max: 3200000, fixed: 116000, rate: 0.23 },
        { min: 3200000, max: 4100000, fixed: 346000, rate: 0.30 },
        { min: 4100000, max: null, fixed: 616000, rate: 0.35 }
      ]
    },
    '2024-25': {
      label: 'FY 2024-25 (Tax Year 2025)',
      financeAct: 'Finance Act 2024',
      surcharge: { section: '4AB', threshold: 10000000, rate: 0.10 },
      slabs: [
        { min: 0, max: 600000, fixed: 0, rate: 0 },
        { min: 600000, max: 1200000, fixed: 0, rate: 0.05 },
        { min: 1200000, max: 2200000, fixed: 30000, rate: 0.15 },
        { min: 2200000, max: 3200000, fixed: 180000, rate: 0.25 },
        { min: 3200000, max: 4100000, fixed: 430000, rate: 0.30 },
        { min: 4100000, max: null, fixed: 700000, rate: 0.35 }
      ]
    },
    '2023-24': {
      label: 'FY 2023-24 (Tax Year 2024)',
      financeAct: 'Finance Act 2023',
      surcharge: null,
      slabs: [
        { min: 0, max: 600000, fixed: 0, rate: 0 },
        { min: 600000, max: 1200000, fixed: 0, rate: 0.025 },
        { min: 1200000, max: 2400000, fixed: 15000, rate: 0.125 },
        { min: 2400000, max: 3600000, fixed: 165000, rate: 0.225 },
        { min: 3600000, max: 6000000, fixed: 435000, rate: 0.275 },
        { min: 6000000, max: null, fixed: 1095000, rate: 0.35 }
      ]
    },
    '2022-23': {
      label: 'FY 2022-23 (Tax Year 2023)',
      financeAct: 'Finance Act 2022',
      surcharge: null,
      slabs: [
        { min: 0, max: 600000, fixed: 0, rate: 0 },
        { min: 600000, max: 1200000, fixed: 0, rate: 0.025 },
        { min: 1200000, max: 2400000, fixed: 15000, rate: 0.125 },
        { min: 2400000, max: 3600000, fixed: 165000, rate: 0.20 },
        { min: 3600000, max: 6000000, fixed: 405000, rate: 0.25 },
        { min: 6000000, max: 12000000, fixed: 1005000, rate: 0.325 },
        { min: 12000000, max: null, fixed: 2955000, rate: 0.35 }
      ]
    },
    '2021-22': {
      label: 'FY 2021-22 (Tax Year 2022)',
      financeAct: 'Finance Act 2021',
      surcharge: null,
      slabs: [
        { min: 0, max: 600000, fixed: 0, rate: 0 },
        { min: 600000, max: 1200000, fixed: 0, rate: 0.05 },
        { min: 1200000, max: 1800000, fixed: 30000, rate: 0.10 },
        { min: 1800000, max: 2500000, fixed: 90000, rate: 0.15 },
        { min: 2500000, max: 3500000, fixed: 195000, rate: 0.175 },
        { min: 3500000, max: 5000000, fixed: 370000, rate: 0.20 },
        { min: 5000000, max: 8000000, fixed: 670000, rate: 0.225 },
        { min: 8000000, max: 12000000, fixed: 1345000, rate: 0.25 },
        { min: 12000000, max: 30000000, fixed: 2345000, rate: 0.275 },
        { min: 30000000, max: 50000000, fixed: 7295000, rate: 0.30 },
        { min: 50000000, max: 75000000, fixed: 13295000, rate: 0.325 },
        { min: 75000000, max: null, fixed: 21420000, rate: 0.35 }
      ]
    }
  }
};

const DEFAULT_BUSINESS_RULES = {
  years: {
    '2026-27': {
      label: 'FY 2026-27 (Tax Year 2027)',
      financeAct: 'Finance Act 2026',
      professionalAopMaxRate: 0.40,
      surcharge: { section: '4AB', threshold: 10000000, rate: 0.10 },
      slabs: [
        { min: 0, max: 600000, fixed: 0, rate: 0 },
        { min: 600000, max: 1200000, fixed: 0, rate: 0.15 },
        { min: 1200000, max: 1600000, fixed: 90000, rate: 0.20 },
        { min: 1600000, max: 3200000, fixed: 170000, rate: 0.30 },
        { min: 3200000, max: 5600000, fixed: 650000, rate: 0.40 },
        { min: 5600000, max: null, fixed: 1610000, rate: 0.45 }
      ]
    },
    '2025-26': {
      label: 'FY 2025-26 (Tax Year 2026)',
      financeAct: 'Finance Act 2025',
      professionalAopMaxRate: 0.40,
      surcharge: { section: '4AB', threshold: 10000000, rate: 0.10 },
      slabs: [
        { min: 0, max: 600000, fixed: 0, rate: 0 },
        { min: 600000, max: 1200000, fixed: 0, rate: 0.15 },
        { min: 1200000, max: 1600000, fixed: 90000, rate: 0.20 },
        { min: 1600000, max: 3200000, fixed: 170000, rate: 0.30 },
        { min: 3200000, max: 5600000, fixed: 650000, rate: 0.40 },
        { min: 5600000, max: null, fixed: 1610000, rate: 0.45 }
      ]
    }
  }
};

const DEFAULT_PROPERTY_RULES = {
  historicalComparison: {
    '2025-26': {
      label: 'FY 2025-26 (Finance Act 2025 — Prior Tiered Filer Rates)',
      buyer236KFilerSlabs: [
        { maxValue: 50000000, rate: 0.015, label: '1.5% (Up to Rs. 50M)' },
        { maxValue: 100000000, rate: 0.02, label: '2.0% (Rs. 50M – 100M)' },
        { maxValue: null, rate: 0.025, label: '2.5% (Above Rs. 100M)' }
      ],
      seller236CFilerSlabs: [
        { maxValue: 50000000, rate: 0.045, label: '4.5% (Up to Rs. 50M)' },
        { maxValue: 100000000, rate: 0.05, label: '5.0% (Rs. 50M – 100M)' },
        { maxValue: null, rate: 0.055, label: '5.5% (Above Rs. 100M)' }
      ]
    }
  },
  federal: {
    section236K_buyer: {
      filer: { flatRate: 0.0125, label: '1.25% (ATL Filer — FA 2026 Flat)' },
      overseas: { flatRate: 0.0125, label: '1.25% (Overseas NICOP/POC <183 days)' },
      nonFilerSlabs: [
        { maxValue: 50000000, rate: 0.105, label: '10.5% (Up to Rs. 50M)' },
        { maxValue: 100000000, rate: 0.145, label: '14.5% (Rs. 50M – 100M)' },
        { maxValue: null, rate: 0.185, label: '18.5% (Above Rs. 100M)' }
      ]
    },
    section236C_seller: {
      filer: { flatRate: 0.0275, label: '2.75% (ATL Filer — FA 2026 Flat)' },
      overseas: { flatRate: 0.0275, label: '2.75% (Overseas NICOP/POC <183 days)' },
      nonFiler: { flatRate: 0.115, label: '11.5% (Non-Filer)' }
    }
  },
  provinces: {
    punjab: {
      label: 'Punjab',
      urban: { stampDuty: 0.01, cvt: 0.0, tip: 0.01, registrationFee: 0.001, plraFixedFee: 3300 },
      rural: { stampDuty: 0.01, cvt: 0.0, tip: 0.01, registrationFee: 0.001, plraFixedFee: 3300 }
    },
    islamabad: {
      label: 'Islamabad (ICT)',
      urban: { stampDuty: 0.01, cvt: 0.02, tip: 0.0, registrationFee: 0.001, plraFixedFee: 0 },
      rural: { stampDuty: 0.01, cvt: 0.02, tip: 0.0, registrationFee: 0.001, plraFixedFee: 0 }
    },
    sindh: {
      label: 'Sindh',
      urban: { stampDuty: 0.02, cvt: 0.02, tip: 0.0, registrationFee: 0.01, plraFixedFee: 0 },
      rural: { stampDuty: 0.02, cvt: 0.02, tip: 0.0, registrationFee: 0.01, plraFixedFee: 0 }
    },
    kpk: {
      label: 'Khyber Pakhtunkhwa',
      urban: { stampDuty: 0.01, cvt: 0.01, tip: 0.01, registrationFee: 0.005, plraFixedFee: 0 },
      rural: { stampDuty: 0.01, cvt: 0.0, tip: 0.01, registrationFee: 0.005, plraFixedFee: 0 }
    }
  }
};

const DEFAULT_WITHHOLDING_RULES = {
  sections: [
    { id: '153-1-a-company', section: '153(1)(a)', category: 'Goods', label: 'Supply of Goods — Company', mode: 'flat', filerRate: 0.05, nonFilerRate: 0.10, nature: 'Minimum Tax' },
    { id: '153-1-a-ind-aop', section: '153(1)(a)', category: 'Goods', label: 'Supply of Goods — Individual / AOP', mode: 'flat', filerRate: 0.055, nonFilerRate: 0.11, nature: 'Minimum Tax' },
    { id: '153-1-a-commodities', section: '153(1)(a)', category: 'Goods', label: 'Sale of Rice, Cottonseed & Edible Oils', mode: 'flat', filerRate: 0.015, nonFilerRate: 0.03, nature: 'Minimum Tax' },
    { id: '153-1-a-toll-co', section: '153(1)(a)', category: 'Goods', label: 'Toll Manufacturing — Company', mode: 'flat', filerRate: 0.09, nonFilerRate: 0.18, nature: 'Minimum Tax' },
    { id: '153-1-a-toll-ind', section: '153(1)(a)', category: 'Goods', label: 'Toll Manufacturing — Individual / AOP', mode: 'flat', filerRate: 0.11, nonFilerRate: 0.22, nature: 'Minimum Tax' },
    { id: '153-1-b-it-transport', section: '153(1)(b)', category: 'Services', label: 'IT & IT-Enabled Services (ITeS)', mode: 'flat', filerRate: 0.04, nonFilerRate: 0.08, nature: 'Minimum Tax' },
    { id: '153-1-b-listed', section: '153(1)(b)', category: 'Services', label: 'Listed Services (Transport, Courier, Hotel, Security, Car Rental)', mode: 'flat', filerRate: 0.07, nonFilerRate: 0.14, nature: 'Minimum Tax (Raised in FA 2026)' },
    { id: '153-1-b-professionals', section: '153(1)(b)', category: 'Services', label: 'Independent Professionals (Lawyer, Doctor, Architect, CA, Dev)', mode: 'flat', filerRate: 0.15, nonFilerRate: 0.30, nature: 'Minimum Tax (New FA 2026 line)' },
    { id: '153-1-b-advertising', section: '153(1)(b)', category: 'Services', label: 'Electronic & Print Media Advertising', mode: 'flat', filerRate: 0.015, nonFilerRate: 0.03, nature: 'Minimum Tax' },
    { id: '153-1-b-company', section: '153(1)(b)', category: 'Services', label: 'General / Any Other Services', mode: 'flat', filerRate: 0.14, nonFilerRate: 0.28, nature: 'Minimum Tax (Cut from 15% in FA 2026)' },
    { id: '153-1-c-company', section: '153(1)(c)', category: 'Contracts', label: 'Execution of Contracts — Company', mode: 'flat', filerRate: 0.075, nonFilerRate: 0.15, nature: 'Minimum Tax' },
    { id: '153-1-c-ind-aop', section: '153(1)(c)', category: 'Contracts', label: 'Execution of Contracts — Individual / AOP', mode: 'flat', filerRate: 0.08, nonFilerRate: 0.16, nature: 'Minimum Tax' },
    { id: '153-2A-card', section: '153(2A)', category: 'E-Commerce', label: 'Online Sale Paid via Card / Wallet / Bank', mode: 'flat', filerRate: 0.01, nonFilerRate: 0.02, nature: 'Final (Adjustable if turnover > Rs. 200M)' },
    { id: '153-2A-cod', section: '153(2A)', category: 'E-Commerce', label: 'Online Sale Paid via Cash on Delivery (COD)', mode: 'flat', filerRate: 0.02, nonFilerRate: 0.04, nature: 'Final (Adjustable if turnover > Rs. 200M)' },
    { id: '154-goods-export', section: '154', category: 'Exports', label: 'Export of Goods (Realized Proceeds)', mode: 'flat', filerRate: 0.0125, nonFilerRate: 0.0125, nature: 'Minimum Tax' },
    { id: '154A-pseb', section: '154A', category: 'Exports', label: 'Export of IT & ITeS Services (PSEB Registered — Extended to TY 2029)', mode: 'flat', filerRate: 0.0025, nonFilerRate: 0.0025, nature: 'Final Tax (subject to PSEB & ATL compliance)' },
    { id: '154A-other', section: '154A', category: 'Exports', label: 'Export of Services (Non-PSEB / General)', mode: 'flat', filerRate: 0.01, nonFilerRate: 0.01, nature: 'Final Tax' },
    { id: '154B-digital', section: '154B', category: 'Digital', label: 'YouTube, Facebook, TikTok & Digital Platform Income', mode: 'flat', filerRate: 0.05, nonFilerRate: 0.10, nature: 'Minimum Tax' },
    { id: '155-company', section: '155', category: 'Rent', label: 'Rent of Immovable Property — Company Landlord', mode: 'flat', filerRate: 0.15, nonFilerRate: 0.30, nature: 'Adjustable' },
    {
      id: '155-ind-aop',
      section: '155',
      category: 'Rent',
      label: 'Rent of Immovable Property — Individual / AOP (Annual Gross Rent)',
      mode: 'slab',
      nonFilerMultiplier: 2,
      slabs: [
        { min: 0, max: 300000, fixed: 0, rate: 0 },
        { min: 300000, max: 600000, fixed: 0, rate: 0.05 },
        { min: 600000, max: 2000000, fixed: 15000, rate: 0.10 },
        { min: 2000000, max: null, fixed: 155000, rate: 0.25 }
      ],
      nature: 'Adjustable (deducted by prescribed tenant)'
    },
    { id: '231AB-cash', section: '231AB', category: 'Banking', label: 'Cash Withdrawal from Bank (Aggregate > Rs. 50,000 / Day)', mode: 'threshold_flat', threshold: 50000, filerRate: 0, nonFilerRate: 0.008, nature: 'Adjustable (Non-Filers only on full amount > Rs. 50,000/day)' },
    { id: '233-brokerage', section: '233', category: 'Commission', label: 'Brokerage & Commission (General)', mode: 'flat', filerRate: 0.12, nonFilerRate: 0.24, nature: 'Minimum Tax' },
    { id: '233-ad-agent', section: '233', category: 'Commission', label: 'Advertising Agent Commission', mode: 'flat', filerRate: 0.10, nonFilerRate: 0.20, nature: 'Minimum Tax' },
    { id: '235-home-elec', section: '235', category: 'Utilities', label: 'Domestic Electricity Bill (>= Rs. 25,000 / Month)', mode: 'threshold_flat', threshold: 24999, filerRate: 0, nonFilerRate: 0.075, nature: 'Adjustable / Minimum (Non-Filers only)' },
    { id: '236-telecom', section: '236', category: 'Telecom', label: 'Mobile Load, Prepaid Card & Internet Bills', mode: 'flat', filerRate: 0.15, nonFilerRate: 0.15, nature: 'Adjustable Advance Tax' },
    { id: '236A-auction-goods', section: '236A', category: 'Auctions', label: 'Purchase of Goods at Public Auction', mode: 'flat', filerRate: 0.10, nonFilerRate: 0.20, nature: 'Adjustable' },
    { id: '236A-auction-prop', section: '236A', category: 'Auctions', label: 'Purchase of Property at Public Auction', mode: 'flat', filerRate: 0.05, nonFilerRate: 0.10, nature: 'Adjustable' },
    { id: '236C-property-sale', section: '236C', category: 'Property', label: 'Sale / Transfer of Immovable Property (Seller)', mode: 'flat', filerRate: 0.0275, nonFilerRate: 0.115, nature: 'Adjustable / Depends' },
    { id: '236CB-wedding', section: '236CB', category: 'Events', label: 'Wedding Hall, Marquee or Function Bill', mode: 'flat', filerRate: 0.10, nonFilerRate: 0.20, nature: 'Adjustable' },
    { id: '236K-property-purchase', section: '236K', category: 'Property', label: 'Purchase of Immovable Property (Buyer — Up to Rs. 50M)', mode: 'flat', filerRate: 0.0125, nonFilerRate: 0.105, nature: 'Adjustable Advance Tax' },
    { id: '236Y-foreign-card', section: '236Y', category: 'Banking', label: 'International Payments via Debit / Credit Card', mode: 'flat', filerRate: 0.005, nonFilerRate: 0.01, nature: 'Adjustable' }
  ]
};

const DEFAULT_SALES_TAX_RULES = {
  presets: [
    { id: 'fbr-gst-18', label: 'FBR Standard GST (Goods)', authority: 'FBR', rate: 0.18, furtherTax: 0 },
    { id: 'fbr-unreg-22', label: 'FBR GST + 4% Further Tax (Unregistered Buyer)', authority: 'FBR', rate: 0.18, furtherTax: 0.04 },
    { id: 'pra-16', label: 'Punjab Sales Tax on Services (PRA Standard)', authority: 'PRA', rate: 0.16, furtherTax: 0 },
    { id: 'srb-15', label: 'Sindh Sales Tax on Services (SRB Standard)', authority: 'SRB', rate: 0.15, furtherTax: 0 },
    { id: 'kpra-15', label: 'KP Sales Tax on Services (KPRA Standard)', authority: 'KPRA', rate: 0.15, furtherTax: 0 },
    { id: 'bra-15', label: 'Balochistan Sales Tax on Services (BRA Standard)', authority: 'BRA', rate: 0.15, furtherTax: 0 },
    { id: 'ict-15', label: 'Islamabad Sales Tax on Services (ICT Standard)', authority: 'ICT / FBR', rate: 0.15, furtherTax: 0 },
    { id: 'telecom-195', label: 'Telecom / Internet Services Sales Tax', authority: 'Provincial / ICT', rate: 0.195, furtherTax: 0 }
  ]
};

const DEFAULT_SUPER_TAX_RULES = {
  specifiedSectors: [
    { id: 'general', label: 'General Sector (Companies, AOPs, Individuals)' },
    { id: 'banking', label: 'Banking Company' },
    { id: 'oil_gas_ep', label: 'Oil & Gas Exploration & Production (E&P)' },
    { id: 'fertilizer', label: 'Fertilizer Manufacturing' }
  ],
  years: {
    '2026-27': {
      label: 'FY 2026-27 (Tax Year 2027)',
      financeAct: 'Finance Act 2026',
      generalThreshold: 500000000,
      generalRate: 0.08,
      specifiedThreshold: 150000000,
      specifiedRate: 0.10
    },
    '2025-26': {
      label: 'FY 2025-26 (Tax Year 2026)',
      financeAct: 'Finance Act 2025',
      specifiedThreshold: 150000000,
      specifiedRate: 0.10,
      generalBands: [
        { min: 0, max: 150000000, rate: 0 },
        { min: 150000000, max: 200000000, rate: 0.01 },
        { min: 200000000, max: 250000000, rate: 0.015 },
        { min: 250000000, max: 300000000, rate: 0.025 },
        { min: 300000000, max: 350000000, rate: 0.035 },
        { min: 350000000, max: 400000000, rate: 0.055 },
        { min: 400000000, max: 500000000, rate: 0.075 },
        { min: 500000000, max: null, rate: 0.10 }
      ]
    }
  }
};

const DEFAULT_SECP_RULES = {
  nameReservation: { online: 1000, physical: 2000 },
  incorporation: {
    baseCapitalThreshold: 100000,
    incrementStep: 100000,
    incrementFee: 932,
    onlineBaseFee: 6655,
    physicalBaseFee: 12100
  }
};

const DEFAULT_IPO_RULES = {
  forms: {
    tm55_search: { code: 'TM-55', label: 'Preliminary Trademark Search (Optional)', feePerClass: 1000, stage: 'upfront' },
    tm1_application: { code: 'TM-1', label: 'Trademark Registration Application', feePerClass: 3000, stage: 'upfront' },
    tm11_certificate: { code: 'TM-11', label: 'Registration Certificate Issuance (Post-Publication)', feePerClass: 9000, stage: 'final' }
  }
};

const DEFAULT_PROPERTY_CGT_RULES = {
  postJuly2024: { filerFlatRate: 0.15, nonFilerMinRate: 0.15 },
  preJuly2024HoldingRates: {
    open_plot: [
      { maxYears: 1, rate: 0.15 },
      { maxYears: 2, rate: 0.125 },
      { maxYears: 3, rate: 0.10 },
      { maxYears: 4, rate: 0.075 },
      { maxYears: 5, rate: 0.05 },
      { maxYears: 6, rate: 0.025 },
      { maxYears: null, rate: 0 }
    ],
    constructed: [
      { maxYears: 1, rate: 0.15 },
      { maxYears: 2, rate: 0.10 },
      { maxYears: 3, rate: 0.075 },
      { maxYears: 4, rate: 0.05 },
      { maxYears: null, rate: 0 }
    ],
    flat: [
      { maxYears: 1, rate: 0.15 },
      { maxYears: 2, rate: 0.075 },
      { maxYears: null, rate: 0 }
    ]
  }
};

const DEFAULT_RENTAL_RULES = {
  repairAllowanceRatio: 0.20,
  pagriAnnualShareRatio: 0.10,
  companyCorporateTaxRate: 0.29
};

const DEFAULT_PTA_RULES = {
  defaultExchangeRate: 278,
  salesTaxLowRate: 0.18,
  salesTaxHighRate: 0.25,
  salesTaxHighThresholdUsd: 500,
  cnicAcdRate: 0.04,
  usdSlabs: [
    { maxUsd: 30, customsDuty: 100, regulatoryDuty: 300, whtFiler: 70, mobileLevy: 0 },
    { maxUsd: 100, customsDuty: 200, regulatoryDuty: 3000, whtFiler: 930, mobileLevy: 0 },
    { maxUsd: 200, customsDuty: 600, regulatoryDuty: 7500, whtFiler: 970, mobileLevy: 0 },
    { maxUsd: 350, customsDuty: 1800, regulatoryDuty: 11000, whtFiler: 5000, mobileLevy: 0 },
    { maxUsd: 500, customsDuty: 4000, regulatoryDuty: 15000, whtFiler: 11500, mobileLevy: 0 },
    { maxUsd: 700, customsDuty: 8000, regulatoryDuty: 22000, whtFiler: 11500, mobileLevy: 1000 },
    { maxUsd: null, customsDuty: 16000, regulatoryDuty: 25000, whtFiler: 11500, mobileLevy: 2000 }
  ],
  devicePresets: [
    { id: 'custom', label: 'Custom Phone (Enter USD Value)', usd: 500 },
    { id: 'iphone-17-pro-max', label: 'Apple iPhone 17 Pro Max', usd: 1199 },
    { id: 'iphone-16-pro-max', label: 'Apple iPhone 16 Pro Max', usd: 1099 },
    { id: 'iphone-16-pro', label: 'Apple iPhone 16 Pro', usd: 949 },
    { id: 'iphone-16', label: 'Apple iPhone 16', usd: 749 },
    { id: 'iphone-15-pro-max', label: 'Apple iPhone 15 Pro Max', usd: 899 },
    { id: 'iphone-15', label: 'Apple iPhone 15', usd: 629 },
    { id: 'iphone-14-pro', label: 'Apple iPhone 14 Pro', usd: 649 },
    { id: 'iphone-13', label: 'Apple iPhone 13', usd: 420 },
    { id: 'samsung-s26-ultra', label: 'Samsung Galaxy S26 Ultra', usd: 1199 },
    { id: 'samsung-s25-ultra', label: 'Samsung Galaxy S25 Ultra', usd: 1050 },
    { id: 'samsung-s24-ultra', label: 'Samsung Galaxy S24 Ultra', usd: 850 },
    { id: 'samsung-z-fold6', label: 'Samsung Galaxy Z Fold6', usd: 1350 },
    { id: 'pixel-10-pro', label: 'Google Pixel 10 Pro', usd: 949 },
    { id: 'pixel-9-pro', label: 'Google Pixel 9 Pro', usd: 799 },
    { id: 'pixel-8', label: 'Google Pixel 8', usd: 450 },
    { id: 'oneplus-13', label: 'OnePlus 13', usd: 799 },
    { id: 'oneplus-12', label: 'OnePlus 12', usd: 580 }
  ]
};

// --- engines\urdu-labels.js ---
/**
 * Bilingual Urdu (Nastaliq) metadata for all 31 GLS Calculators.
 * Mirrors the English + Noto Nastaliq Urdu presentation style used on qaaf.com.pk.
 */

const URDU_UI_STRINGS = {
  brandTitleUr: 'گیٹ لیگل سلوشن — پاکستان ٹیکس و قانونی کیلکولیٹرز',
  consultBtnUr: 'گیٹ لیگل سلوشن سے مشورہ کریں',
  firmDescUr: 'گیٹ لیگل سلوشن — کارپوریٹ و ٹیکس لاء فرم، علامہ اقبال ٹاؤن، لاہور',
  disclaimerUr:
    'یہ حسابات پاکستان کے فنانس ایکٹ 2024–2026، ایف بی آر، ایس ای سی پی، آئی پی او پاکستان اور صوبائی قوانین کے مطابق صرف معلوماتی مقاصد کے لیے ہیں۔ باقاعدہ ٹیکس فائلنگ یا قانونی کارروائی کے لیے گیٹ لیگل سلوشن سے رابطہ کریں۔',
  portalTabs: {
    'tax-legal': { en: 'Tax, Corporate & Legal', ur: 'ٹیکس، کارپوریٹ اور قانونی' },
    'property-portal': { en: 'Property & Construction', ur: 'پراپرٹی، کنسٹرکشن اور زمین' },
    'utility-bills': { en: 'Utility Bills & Solar', ur: 'بجلی، گیس اور سولر بلز' },
    'daily-life': { en: 'Daily Life, Docs & Money', ur: 'روزمرہ، دستاویزات، گاڑیاں اور پیسے' }
  },
  categories: {
    'income-tax': { en: 'Income & Personal Tax', ur: 'انکم ٹیکس اور ذاتی ٹیکس' },
    'corporate-wht': { en: 'Corporate, Sales & Withholding Tax', ur: 'کارپوریٹ، سیلز اور ودہولڈنگ ٹیکس' },
    'registrations-docs': { en: 'Corporate & IP Registrations', ur: 'کمپنی اور ٹریڈ مارک رجسٹریشن' },
    'customs-pta': { en: 'Customs & PTA Taxes', ur: 'کسٹمز اور پی ٹی اے ٹیکس' },
    'labor-hr': { en: 'Labor Law, HR & Pension', ur: 'لیبر لاء، ایچ آر اور پنشن' },
    'legal-islamic': { en: 'Islamic Law & Litigation', ur: 'وراثت، کورٹ فیس اور زکوٰۃ' },
    'property-tax': { en: 'Property Tax & Stamp Duty', ur: 'پراپرٹی ٹیکس اور اسٹامپ ڈیوٹی' },
    'property-land-build': { en: 'Land Units & House Construction', ur: 'زمین کی پیمائش اور گھر کی تعمیر' },
    'utility-bills': { en: 'Electricity, Gas & Solar Bills', ur: 'بجلی، گیس اور سولر بل کیلکولیٹرز' },
    'daily-vehicles': { en: 'Cars, Bikes, Tolls & Fuel', ur: 'گاڑیاں، موٹر وے ٹول، چالان اور پیٹرول' },
    'daily-docs': { en: 'Passport, NADRA, Licence & Visas', ur: 'پاسپورٹ، نادرا، لائسنس اور ویزا فیس' },
    'daily-money': { en: 'Gold, IBAN, Inflation & Calendars', ur: 'سونا، آئی بین، مہنگائی، تاریخ اور الفاظ' }
  },
  calculators: {
    salary: { titleUr: 'تنخواہ پر انکم ٹیکس کیلکولیٹر', subtitleUr: 'فنانس ایکٹ 2026-27 کے مطابق ماہانہ اور سالانہ تنخواہ کا ٹیکس اور گزشتہ سال سے موازنہ' },
    net2gross: { titleUr: 'نیٹ سے گراس تنخواہ کیلکولیٹر', subtitleUr: 'اپنی مطلوبہ نیٹ تنخواہ کے لیے درکار کل گراس سیلری اور ٹیکس کٹوتی معلوم کریں' },
    business: { titleUr: 'کاروبار اور اے او پی انکم ٹیکس کیلکولیٹر', subtitleUr: 'سول پروپرائیٹر اور پارٹنرشپ (AOP) منافع پر ٹیکس، 75% رول اور 10% سرچارج کا حساب' },
    property: { titleUr: 'پراپرٹی ٹرانسفر ٹیکس (سیکشن 236C اور 236K)', subtitleUr: 'خریدار و فروخت کنندہ کا ایف بی آر ٹیکس، اوورسیز رعایت، اسٹامپ ڈیوٹی اور سی وی ٹی' },
    wht: { titleUr: 'ودہولڈنگ ٹیکس کیلکولیٹر (فائلر بمقابلہ نان فائلر)', subtitleUr: 'سامان، سروسز، کانٹریکٹس، کرایہ، ایکسپورٹ اور کیش نکلوانے پر ٹیکس کٹوتی' },
    gst: { titleUr: 'سیلز ٹیکس (جی ایس ٹی) اور صوبائی سروسز ٹیکس', subtitleUr: '18% جی ایس ٹی، 4% مزید ٹیکس اور پنجاب (PRA)، سندھ (SRB)، خیبرپختونخوا و اسلام آباد سروس ٹیکس' },
    supertax: { titleUr: 'سپر ٹیکس کیلکولیٹر (سیکشن 4C)', subtitleUr: '2026-27 اور 2025-26 میں بڑی کمپنیوں، بینکوں اور زیادہ آمدن پر سپر ٹیکس' },
    freelancer: { titleUr: 'فری لانسر اور آئی ٹی ایکسپورٹ ٹیکس (سیکشن 154A)', subtitleUr: 'پی ایس ای بی (0.25%) بمقابلہ عام 1% ٹیکس، فائیور/اپ ورک فیس اور کل پاکستانی روپے' },
    secp: { titleUr: 'ایس ای سی پی کمپنی رجسٹریشن فیس کیلکولیٹر', subtitleUr: 'آتھورائزڈ کیپیٹل کے مطابق آن لائن (eZfile) بمقابلہ فزیکل سرکاری چالان فیس' },
    trademark: { titleUr: 'آئی پی او پاکستان ٹریڈ مارک رجسٹریشن فیس', subtitleUr: 'برانڈ سرچ (TM-55)، درخواست (TM-1) اور سرٹیفکیٹ (TM-11) کی سرکاری فیس فی کلاس' },
    propertycgt: { titleUr: 'پراپرٹی کیپیٹل گینز ٹیکس (سیکشن 37(1A))', subtitleUr: 'جولائی 2024 سے پہلے اور بعد میں خریدی گئی جائیداد کے منافع پر ٹیکس اور 236C ایڈجسٹمنٹ' },
    rental: { titleUr: 'کرایہ کی آمدن پر ٹیکس (سیکشن 15 اور 155)', subtitleUr: '20% مرمت کی چھوٹ، پگڑی کا دسواں حصہ اور کرایہ دار کی جانب سے کٹوتی کا حساب' },
    pta: { titleUr: 'پی ٹی اے موبائل فون ٹیکس کیلکولیٹر', subtitleUr: 'پاسپورٹ بمقابلہ شناختی کارڈ (CNIC) پر موبائل رجسٹریشن ڈیوٹی اور سیلز ٹیکس کا تخمینہ' },
    customs: { titleUr: 'پاکستان کسٹمز ڈیوٹی اور امپورٹ ٹیکس کیلکولیٹر', subtitleUr: 'درآمدی سامان پر کسٹمز ڈیوٹی، ریگولیٹری ڈیوٹی، سیلز ٹیکس اور سیکشن 148 انکم ٹیکس' },
    vehicle: { titleUr: 'گاڑی کا ٹوکن ٹیکس اور رجسٹریشن/ٹرانسفر (231B/234)', subtitleUr: 'پنجاب، اسلام آباد، سندھ اور خیبرپختونخوا میں سالانہ ٹوکن ٹیکس اور ایڈوانس ٹیکس' },
    nonfiler: { titleUr: 'نان فائلر بمقابلہ فائلر سالانہ نقصان کیلکولیٹر', subtitleUr: 'جانیں نان فائلر رہنے کی وجہ سے پراپرٹی، گاڑی، کیش اور بینک منافع پر کتنا اضافی ٹیکس لگتا ہے' },
    sharescgt: { titleUr: 'اسٹاک مارکیٹ (PSX) شیئرز کیپیٹل گینز ٹیکس', subtitleUr: 'سیکشن 37A اور NCCPL کے مطابق خریداری کی تاریخ اور فائلر اسٹیٹس کے لحاظ سے ٹیکس' },
    depreciation: { titleUr: 'ٹیکس ڈیپریسیشن اور انیشل الاؤنس (تھرڈ شیڈول)', subtitleUr: 'عمارت، مشینری، گاڑیوں اور کمپیوٹر آلات پر پہلے سال کا ٹیکس ڈیپریسیشن الاؤنس' },
    proftax: { titleUr: 'پنجاب پروفیشنل ٹیکس کیلکولیٹر', subtitleUr: 'کمپنیوں، وکلاء، ڈاکٹرز، کنسلٹنٹس اور کاروباری مراکز کے لیے سالانہ پنجاب پروفیشنل ٹیکس' },
    ecommerce: { titleUr: 'دراز پرافٹ اور سمال شاپ کیپرز ٹیکس کیلکولیٹر', subtitleUr: 'دراز کمیشن، شپنگ اور ٹیکس کے بعد فی آرڈر منافع اور 1% شاپ کیپرز ٹیکس کا حساب' },
    stampduty: { titleUr: 'پنجاب ای اسٹامپ ڈیوٹی اور کرایہ نامہ اسٹامپ پیپر', subtitleUr: 'بیع نامہ (1%)، کرایہ نامہ (3.25%)، بیعانہ، مختارنامہ اور حلف نامہ کی اسٹامپ فیس' },
    punjabuipt: { titleUr: 'پنجاب ایکسائز پراپرٹی ٹیکس کیلکولیٹر (UIPT)', subtitleUr: 'محکمہ ایکسائز و ٹیکسیشن پنجاب کے ڈی سی ریٹ، ضلع/تحصیل، فلور پورشن اور کمرشل/رہائشی سلیبز کے مطابق' },
    annualproptax: { titleUr: 'سالانہ ایکسائز پراپرٹی ٹیکس (پنجاب و کراچی)', subtitleUr: 'سالانہ کرایہ ویلیو (ARV) کے مطابق ایکسائز پراپرٹی ٹیکس اور 5% بروقت ادائیگی رعایت' },
    landunits: { titleUr: 'زمین کی پیمائش کنورٹر (مرلہ، کنال، گز، ایکڑ، مربع)', subtitleUr: '225، 250 اور 272.25 مربع فٹ مرلہ معیارات کے مطابق فوری تبدیلی' },
    attestation: { titleUr: 'نادرا سکسیشن سرٹیفکیٹ، MOFA اپاسٹیل اور HEC فیس', subtitleUr: 'وراثتی سرٹیفکیٹ، وزارت خارجہ اپاسٹیل، ایچ ای سی ڈگری اور پولیس کریکٹر سرٹیفکیٹ فیس' },
    gratuity: { titleUr: 'پرائیویٹ سیکٹر گریجویٹی اور فائنل سیٹلمنٹ کیلکولیٹر', subtitleUr: 'اسٹینڈنگ آرڈرز کے مطابق 30 دن کی تنخواہ فی سال، نوٹس پے اور بقایا چھٹیوں کا حساب' },
    eobi: { titleUr: 'ای او بی آئی (EOBI) کنٹری بیوشن اور اوور ٹائم کیلکولیٹر', subtitleUr: '2026 کی کم از کم اجرت پر آجر (5%)، ملازم (1%) حصہ اور دگنا اوور ٹائم ریٹ' },
    pension: { titleUr: 'سرکاری پنشن اور کمیوٹیشن کیلکولیٹر', subtitleUr: 'مجموعی ماہانہ پنشن، 35% یکمشت کمیوٹیشن رقم اور خالص ماہانہ پنشن کا حساب' },
    amountwords: { titleUr: 'رقم کو انگریزی اور اردو الفاظ میں تبدیل کریں', subtitleUr: 'چیک، اسٹامپ پیپر اور قانونی معاہدوں کے لیے لاکھ/کروڑ اور اردو نستعلیق میں رقم' },
    wirasat: { titleUr: 'اسلامی قانونِ وراثت کیلکولیٹر (حصصِ وراثت)', subtitleUr: 'فقہ حنفی کے مطابق میاں/بیوی، والدین، بیٹوں اور بیٹیوں کے شرعی حصے اور رقم کی تقسیم' },
    courtfee: { titleUr: 'پاکستان سول کورٹ فیس کیلکولیٹر', subtitleUr: 'کورٹ فیس ایکٹ 1870 (پنجاب/اسلام آباد/سندھ) کے مطابق دیوانی دعویٰ پر 7.5% کورٹ فیس' },
    zakat: { titleUr: 'زکوٰۃ کیلکولیٹر (پاکستان نصابِ سونا و چاندی)', subtitleUr: 'نقدی، سونا، چاندی اور کاروباری مال میں سے واجب الادا قرض منہا کر کے 2.5% زکوٰۃ' },
    electax: { titleUr: 'بجلی بل ٹیکس سرٹیفکیٹ (سیکشن 235 — 12 ماہ)', subtitleUr: 'گھریلو، کمرشل اور انڈسٹریل بجلی کے 12 ماہ کے بلوں پر سیکشن 235 ٹیکس اور ایڈجسٹمنٹ' },
    domelec: { titleUr: 'گھریلو بجلی بل کیلکولیٹر (تمام 12 کمپنیاں)', subtitleUr: 'لیسكو، میپکو، آئیسکو اور کے الیکٹرک کا نیپرا یونیفارم ٹیرف، ایف پی اے، جی ایس ٹی اور نان فائلر ٹیکس' },
    commelec: { titleUr: 'کمرشل بجلی بل کیلکولیٹر (A-2 اور 4% مزید ٹیکس)', subtitleUr: 'دکانوں و دفاتر کا کمرشل بل، غیر رجسٹرڈ پر 4% فردر ٹیکس اور لازمی سیکشن 235 انکم ٹیکس' },
    gasbill: { titleUr: 'سوئی گیس بل کیلکولیٹر (SNGPL اور SSGC)', subtitleUr: 'اوگرا کے ریٹس کے مطابق hm3 اور GCV سے MMBTU، فکسڈ چارجز اور 18% جی ایس ٹی کا حساب' },
    solar: { titleUr: 'سولر نیٹ میٹرنگ بمقابلہ نیٹ بلنگ کیلکولیٹر', subtitleUr: 'فروری 2026 نیپرا ریگولیشنز (نیٹ بلنگ) اور پرانے نیٹ میٹرنگ معاہدے کی ماہانہ بچت اور پے بیک' },
    plotarea: { titleUr: 'پلاٹ رقبہ اور سوسائٹی سائز کیلکولیٹر', subtitleUr: 'باقاعدہ یا ٹیڑھے 4 اطراف والے پلاٹ کا رقبہ (مرلہ 225/250/272.25، کنال، گز) اور DHA/LDA پیمائش' },
    construction: { titleUr: 'گھر کی تعمیر اور گرے اسٹرکچر لاگت کیلکولیٹر', subtitleUr: '3، 5، 10 مرلہ اور 1 کنال گھر کی مکمل ٹرن کی یا گرے اسٹرکچر لاگت، اینٹیں، سیمنٹ اور سریا کا تخمینہ' },
    brickwall: { titleUr: 'دیوار کی اینٹیں، سیمنٹ اور ریت کیلکولیٹر', subtitleUr: '4.5، 9 یا 13.5 انچ دیوار کے لیے اینٹوں کی تعداد، سیمنٹ کے تھیلے، ریت اور لاگت معلوم کریں' },
    caronroad: { titleUr: 'نئی گاڑی آن روڈ قیمت اور موٹر سائیکل رجسٹریشن', subtitleUr: 'ایکس فیکٹری قیمت، سیکشن 231B (فائلر/نان فائلر)، رجسٹریشن، ٹوکن اور نمبر پلیٹ اخراجات' },
    tollchallan: { titleUr: 'موٹر وے ٹول ٹیکس اور پنجاب ٹریفک چالان فیس', subtitleUr: '2026 این ایچ اے موٹر وے ٹول (M-1 تا M-14، لاہور تا اسلام آباد) اور ٹریفک چالان جرمانے' },
    fuelcost: { titleUr: 'پیٹرول ایوریج اور سفر کے ایندھن کا خرچ', subtitleUr: 'فی لیٹر کلومیٹر (km/L)، سفر کی کل پیٹرول لاگت اور ماہانہ ایندھن بجٹ کا حساب' },
    passportid: { titleUr: 'پاکستان ای پاسپورٹ، نادرا شناختی کارڈ اور ڈرائیونگ لائسنس فیس', subtitleUr: 'نارمل/ارجنٹ ای پاسپورٹ، سمارٹ CNIC/NICOP/FRC/بے فارم اور پنجاب ڈرائیونگ لائسنس کی سرکاری فیس' },
    visafee: { titleUr: 'انٹرنیشنل ویزا فیس کیلکولیٹر (12 ممالک)', subtitleUr: 'برطانیہ، امریکہ، شینگن، کینیڈا، دبئی، عمرہ/سعودیہ، ترکی اور آسٹریلیا ویزا فیس پاکستانی روپے میں' },
    goldsilver: { titleUr: 'سونا، چاندی، تولہ/ماشہ/رتی اور من کنورٹر', subtitleUr: '24K، 22K، 21K اور 18K سونے و چاندی کی قیمت اور 40 کلو/روایتی من کی تبدیلی' },
    ibanwallet: { titleUr: 'پاکستان آئی بین (IBAN) جنریٹر اور جاز کیش/ایزی پیسہ فیس', subtitleUr: '17 پاکستانی بینکوں کا درست 24 ہندسوں والا IBAN بنائیں اور والٹ کیش آؤٹ چارجز معلوم کریں' },
    inflation: { titleUr: 'پاکستان مہنگائی (CPI Inflation) کیلکولیٹر 1990–2026', subtitleUr: 'ادارہ شماریات (PBS) کے مطابق 1990 سے 2026 تک پاکستانی روپے کی قوتِ خرید کا تاریخی موازنہ' },
    calendar: { titleUr: 'اسلامی ہجری اور دیسی (پنجابی) کیلنڈر کنورٹر', subtitleUr: 'انگریزی تاریخ کو اسلامی ہجری تاریخ اور پنجابی دیسی مہینے (چیت، بیساکھ، پوہ وغیرہ) میں تبدیل کریں' },
    domicile: { titleUr: 'پاکستان ڈومیسائل سرٹیفکیٹ فیس اور قانونی طریقہ کار', subtitleUr: 'پنجاب، اسلام آباد، خیبرپختونخوا اور کراچی کی سرکاری فیس، درکار دستاویزات، فارم P اور حلف نامہ رولز' }
  }
};

// --- engines\reference-guides.js ---
/**
 * Statutory Reference Guides, Historical Tax Rate Cards, Finance Act Diffs & Bilingual FAQs.
 * Mirrors `data/reference-guides.json` for zero-config browser & framework imports.
 */

const RELATED_CALCULATORS = {
  salary: ['net2gross', 'business', 'nonfiler', 'gratuity', 'eobi', 'electax'],
  net2gross: ['salary', 'business', 'gratuity', 'eobi', 'freelancer', 'nonfiler'],
  business: ['salary', 'wht', 'gst', 'supertax', 'depreciation', 'proftax'],
  nonfiler: ['property', 'vehicle', 'caronroad', 'wht', 'electax', 'domelec'],
  rental: ['property', 'stampduty', 'annualproptax', 'wht', 'propertycgt', 'business'],
  wht: ['business', 'nonfiler', 'gst', 'property', 'freelancer', 'electax'],
  gst: ['wht', 'commelec', 'ecommerce', 'business', 'customs', 'secp'],
  supertax: ['business', 'wht', 'depreciation', 'sharescgt', 'secp', 'gst'],
  freelancer: ['wht', 'salary', 'business', 'secp', 'ibanwallet', 'trademark'],
  sharescgt: ['propertycgt', 'nonfiler', 'wht', 'zakat', 'inflation', 'business'],
  depreciation: ['business', 'supertax', 'secp', 'gst', 'wht', 'proftax'],
  proftax: ['business', 'secp', 'stampduty', 'annualproptax', 'eobi', 'gst'],
  ecommerce: ['gst', 'wht', 'business', 'freelancer', 'secp', 'trademark'],
  secp: ['trademark', 'business', 'proftax', 'gst', 'wht', 'eobi'],
  trademark: ['secp', 'business', 'ecommerce', 'attestation', 'stampduty', 'courtfee'],
  pta: ['customs', 'nonfiler', 'passportid', 'visafee', 'wht', 'caronroad'],
  customs: ['pta', 'gst', 'wht', 'business', 'caronroad', 'secp'],
  gratuity: ['eobi', 'salary', 'net2gross', 'pension', 'amountwords', 'courtfee'],
  eobi: ['gratuity', 'salary', 'business', 'secp', 'pension', 'proftax'],
  pension: ['gratuity', 'salary', 'eobi', 'zakat', 'inflation', 'wirasat'],
  wirasat: ['attestation', 'property', 'stampduty', 'courtfee', 'zakat', 'domicile'],
  courtfee: ['stampduty', 'wirasat', 'property', 'attestation', 'amountwords', 'gratuity'],
  zakat: ['goldsilver', 'wirasat', 'sharescgt', 'inflation', 'salary', 'amountwords'],
  property: ['propertycgt', 'stampduty', 'annualproptax', 'landunits', 'nonfiler', 'rental'],
  propertycgt: ['property', 'stampduty', 'rental', 'nonfiler', 'landunits', 'wirasat'],
  stampduty: ['punjabuipt', 'property', 'rental', 'domicile', 'courtfee', 'attestation'],
  punjabuipt: ['annualproptax', 'property', 'stampduty', 'landunits', 'plotarea', 'rental'],
  annualproptax: ['punjabuipt', 'property', 'rental', 'stampduty', 'landunits', 'plotarea'],
  landunits: ['plotarea', 'construction', 'brickwall', 'property', 'stampduty', 'annualproptax'],
  plotarea: ['landunits', 'construction', 'brickwall', 'property', 'stampduty', 'annualproptax'],
  construction: ['brickwall', 'plotarea', 'landunits', 'property', 'stampduty', 'inflation'],
  brickwall: ['construction', 'plotarea', 'landunits', 'property', 'stampduty', 'amountwords'],
  electax: ['domelec', 'commelec', 'nonfiler', 'wht', 'salary', 'business'],
  domelec: ['electax', 'commelec', 'solar', 'gasbill', 'nonfiler', 'inflation'],
  commelec: ['electax', 'gst', 'domelec', 'solar', 'business', 'proftax'],
  gasbill: ['domelec', 'commelec', 'solar', 'electax', 'inflation', 'fuelcost'],
  solar: ['domelec', 'commelec', 'electax', 'gasbill', 'construction', 'inflation'],
  vehicle: ['caronroad', 'tollchallan', 'fuelcost', 'nonfiler', 'passportid', 'wht'],
  caronroad: ['vehicle', 'nonfiler', 'tollchallan', 'fuelcost', 'customs', 'wht'],
  tollchallan: ['fuelcost', 'vehicle', 'caronroad', 'passportid', 'courtfee', 'domicile'],
  fuelcost: ['tollchallan', 'vehicle', 'caronroad', 'inflation', 'domelec', 'gasbill'],
  domicile: ['passportid', 'attestation', 'stampduty', 'wirasat', 'visafee', 'tollchallan'],
  attestation: ['domicile', 'passportid', 'visafee', 'wirasat', 'stampduty', 'trademark'],
  passportid: ['domicile', 'visafee', 'attestation', 'pta', 'tollchallan', 'stampduty'],
  visafee: ['passportid', 'attestation', 'domicile', 'pta', 'fuelcost', 'inflation'],
  goldsilver: ['zakat', 'wirasat', 'inflation', 'amountwords', 'sharescgt', 'calendar'],
  ibanwallet: ['freelancer', 'amountwords', 'wht', 'nonfiler', 'ecommerce', 'business'],
  inflation: ['salary', 'property', 'goldsilver', 'zakat', 'fuelcost', 'construction'],
  calendar: ['zakat', 'wirasat', 'goldsilver', 'amountwords', 'pension', 'inflation'],
  amountwords: ['stampduty', 'property', 'courtfee', 'ibanwallet', 'zakat', 'wirasat']
};

const REFERENCE_GUIDES = {
  sources: [
    'Income Tax Ordinance, 2001 (First Schedule Part I–IV & Tenth Schedule)',
    'Finance Acts 2021, 2022, 2023, 2024, 2025 & 2026',
    'FBR Withholding Tax Rate Card (updated 30 June 2026)',
    'Sales Tax Act 1990 & Provincial Revenue Acts (PRA, SRB, KPRA, BRA)',
    'Companies Act 2017 (Seventh Schedule — SECP eZfile)',
    'Punjab Stamp Act, Court Fees Act 1870 & Standing Orders Ordinance'
  ],
  guides: {
    salary: {
      lawCitation: 'Income Tax Ordinance 2001 — First Schedule, Part I, Division I, Clause (1A) & Section 4AB',
      whatChangedEn: [
        'FY 2026-27 (Finance Act 2026): Salaried 9% surcharge above Rs. 10M completely abolished; expanded from 6 to 8 slabs (35% now starts only above Rs. 7M).',
        'FY 2025-26 (Finance Act 2025): Entry slab (Rs. 600k–1.2M) cut from 5% to 1%; surcharge lowered from 10% to 9%.',
        'FY 2024-25 (Finance Act 2024): Introduced 10% Sec 4AB surcharge above Rs. 10M.',
        'FY 2021-22 to 2023-24: No surcharge (12 slabs in 2021-22, 7 in 2022-23, 6 in 2023-24).'
      ],
      whatChangedUr: [
        'مالی سال 2026-27 (فنانس ایکٹ 2026): 1 کروڑ سے زائد تنخواہ پر 9% سرچارج مکمل ختم؛ سلیبز 6 سے بڑھا کر 8 کر دیے گئے اور 35% ریٹ اب صرف 70 لاکھ سے اوپر لگے گا۔',
        'مالی سال 2025-26: ابتدائی سلیب (6 سے 12 لاکھ) کا ریٹ 5% سے کم کر کے 1% اور سرچارج 10% سے 9% کیا گیا۔',
        'مالی سال 2024-25: 1 کروڑ سے زائد آمدن پر 10% سرچارج نافذ کیا گیا تھا، جبکہ 2021-22 تا 2023-24 کوئی سرچارج نہیں تھا۔'
      ],
      faqs: [
        {
          qEn: 'When do salaried tax slabs apply instead of business slabs?',
          qUr: 'تنخواہ دار (Salaried) سلیبز کب لاگو ہوتے ہیں؟',
          aEn: 'Only when salary exceeds 75% of total annual taxable income. At 75% or less, Business/Non-Salaried slabs apply to the entire income.',
          aUr: 'جب آپ کی تنخواہ کل سالانہ قابلِ ٹیکس آمدن کے 75% سے زیادہ ہو۔ اگر تنخواہ 75% یا اس سے کم ہو تو پوری آمدن پر بزنس سلیبز لاگو ہوتے ہیں۔'
        },
        {
          qEn: 'Why are 6 historical tax years (2021-22 to 2026-27) included?',
          qUr: 'پرانے 6 سالوں (2021-22 تا 2026-27) کے سلیبز کیوں شامل ہیں؟',
          aEn: 'Essential for late or revised FBR returns, salary arrears, employer tax certificates, and FBR audit notices.',
          aUr: 'پرانے یا ترمیم شدہ ایف بی آر ریٹرن فائل کرنے، بقایا جات (Arrears) اور ایف بی آر آڈٹ نوٹسز کے جواب کے لیے پرانے سالوں کا درست حساب ضروری ہوتا ہے۔'
        }
      ]
    },
    business: {
      lawCitation: 'Income Tax Ordinance 2001 — First Schedule, Part I, Division I, Clause (1), Sec 4AB & Sec 113',
      whatChangedEn: [
        'FY 2025-26 & 2026-27 slabs are identical: 0% up to Rs. 600k, scaling up to 45% above Rs. 5.6M (capped at 40% for Professional Firm AOPs like law/CA firms).',
        'Section 4AB 10% Surcharge above Rs. 10M still applies to Business Individuals & AOPs in FY 2026-27.',
        'Section 113 Minimum Turnover Tax (1.25% general) applies when turnover >= Rs. 100M (excess carries forward up to 3 years).'
      ],
      whatChangedUr: [
        'کاروباری افراد اور اے او پی کے لیے 2025-26 اور 2026-27 کے سلیبز یکساں ہیں (زیادہ سے زیادہ 45%، لیکن وکلاء اور سی اے کی پروفیشنل فرمز کے لیے 40% کیپ)۔',
        '1 کروڑ سے زائد کاروباری آمدن پر 10% سرچارج 2026-27 میں بھی برقرار ہے۔',
        '10 کروڑ یا زائد سالانہ ٹرن اوور پر سیکشن 113 کے تحت 1.25% کم از کم ٹرن اوور ٹیکس لاگو ہوتا ہے۔'
      ],
      faqs: [
        {
          qEn: 'Do partners pay tax again on AOP profit share?',
          qUr: 'کیا پارٹنرشپ (AOP) کے منافع پر پارٹنرز کو دوبارہ ٹیکس دینا پڑتا ہے؟',
          aEn: 'No — under Section 92, once the AOP pays tax, partners’ share is exempt (unless turnover >= Rs. 300M without audited financials).',
          aUr: 'نہیں — سیکشن 92 کے تحت جب اے او پی اپنا ٹیکس ادا کر دے تو پارٹنرز کا حصہ دوبارہ ٹیکس سے مستثنیٰ ہے۔'
        }
      ]
    },
    punjabuipt: {
      lawCitation: 'Punjab Urban Immovable Property Tax Act, 1958 (amended via Punjab Finance Act 2024/2025 — DC Valuation Capital Slabs)',
      whatChangedEn: [
        'Punjab shifted Urban Immovable Property Tax (UIPT) from old Annual Rental Value (ARV) tables to DC Valuation Table (Capital Value) slabs across all 38 districts.',
        'Residential Exemption: Residential properties with Total DC Value up to Rs. 5,000,000 are 100% exempt (0%). Commercial properties have no Rs. 5M exemption (0.07% applies).',
        'DC Value Slabs: Rs. 5M–10M = 0.07% (0.0007), Rs. 10M–25M = 0.08% (0.0008), Above Rs. 25M = 0.09% (0.0009).',
        'Special Valuation Multipliers: Star Hotels are assessed at 3× DC value, Non-Star Hotels at 2× DC value, Guest Houses/Motels at 1×, and Graveyards are 100% exempt.',
        'Marla Standard: Lahore uses 225 Sq.Ft./Marla while other Punjab districts use 272.25 Sq.Ft./Marla for Ground Floor covered vs. open area split.'
      ],
      whatChangedUr: [
        'پنجاب حکومت نے اربن امووایبل پراپرٹی ٹیکس (UIPT) کو پرانے کرایہ سسٹم سے تبدیل کر کے تمام 38 اضلاع میں ڈی سی ریٹ (کیپیٹل ویلیو) سلیبز پر منتقل کر دیا ہے۔',
        'رہائشی چھوٹ: 50 لاکھ روپے تک کی کل ڈی سی ویلیو والی رہائشی جائیدادیں ٹیکس سے مکمل مستثنیٰ (0%) ہیں، جبکہ کمرشل پراپرٹی پر کم از کم 0.07% لاگو ہوتا ہے۔',
        'ٹیکس سلیبز: 50 لاکھ تا 1 کروڑ = 0.07%، 1 کروڑ تا 2.5 کروڑ = 0.08%، اور 2.5 کروڑ سے زائد پر 0.09% سالانہ ٹیکس لاگو ہوتا ہے۔',
        'خصوصی ریٹس: اسٹار ہوٹل پر 3 گنا اور نان اسٹار ہوٹل پر 2 گنا ویلیوایشن ملٹی پلائر لگتا ہے جبکہ قبرستان مکمل مستثنیٰ ہیں۔'
      ],
      faqs: [
        {
          qEn: 'How are mixed Residential + Commercial buildings (e.g. Ground Floor Shop + 1st Floor House) taxed?',
          qUr: 'مخلوط عمارت (گراؤنڈ فلور دکان اور اوپر گھر) پر پراپرٹی ٹیکس کیسے نکلتا ہے؟',
          aEn: 'Ground Floor portions carry the DC land value plus their structure value, while upper floors/basements carry structure value only. The tax rate slab is determined by Total Property Value and applied to both Residential and Commercial portions.',
          aUr: 'گراؤنڈ فلور کے حصے میں زمین اور تعمیر دونوں کی قیمت شامل ہوتی ہے جبکہ اوپری منزلوں یا بیسمنٹ میں صرف تعمیراتی قیمت شامل ہوتی ہے۔ ٹیکس سلیب کل پراپرٹی ویلیو کے مطابق طے ہوتا ہے۔'
        },
        {
          qEn: 'Where do I get my area’s DC Land Rate and Structure Rate?',
          qUr: 'اپنے علاقے کا ڈی سی لینڈ ریٹ اور اسٹرکچر ریٹ کہاں سے ملے گا؟',
          aEn: 'Check the latest District Collector (DC) Valuation Table notified by the Punjab Board of Revenue (e-Stamping / PLRA portal) for your Mouza/Block and enter the per-Marla land rate and per-Sq.Ft. structure rate here.',
          aUr: 'پنجاب بورڈ آف ریونیو (ای اسٹامپنگ پورٹل) کے تازہ ترین ڈی سی ویلیوایشن ٹیبل سے اپنے موضع/بلاک کا فی مرلہ لینڈ ریٹ اور فی مربع فٹ اسٹرکچر ریٹ دیکھ کر یہاں درج کریں۔'
        }
      ]
    },
    property: {
      lawCitation: 'Income Tax Ordinance 2001 — Sections 236K, 236C, 68, 7E (Omitted FA 2026) & Provincial Stamp Acts',
      whatChangedEn: [
        'FY 2026-27 (Finance Act 2026): Flattened Filer rates to 1.25% (236K) & 2.75% (236C), replacing 2025-26 progressive filer slabs (1.5%–2.5% / 4.5%–5.5%).',
        'Late-Filer tier removed; Section 7E (1% deemed rental income tax) OMITTED from Tax Year 2027; FED abolished in 2025-26.',
        'Valuation Rule: 236K/236C use max(Deed Price, FBR Sec 68 Value); Stamp Duty/CVT use max(Deed Price, DC Value).',
        'Overseas Pakistanis (NICOP/POC, <183 days in Pakistan) qualify for Filer rates via FBR portal verification.'
      ],
      whatChangedUr: [
        'فنانس ایکٹ 2026 میں فائلر کے لیے 236K (خریدار) فلیٹ 1.25% اور 236C (فروخت کنندہ) فلیٹ 2.75% کر دیا گیا ہے، اور لیٹ فائلر کیٹیگری ختم ہو گئی ہے۔',
        'سیکشن 7E (1% فرضی کرایہ ٹیکس) ٹیکس سال 2027 سے ختم اور FED پہلے ہی 2025-26 میں ختم ہو چکا ہے۔',
        'اوورسیز پاکستانی (NICOP/POC ہولڈرز جن کا قیام 183 دن سے کم ہو) فائلر ریٹ کے حقدار ہیں۔'
      ],
      faqs: [
        {
          qEn: 'How much did Finance Act 2026 reduce Filer property transfer taxes vs 2025-26?',
          qUr: '2026-27 میں 2025-26 کے مقابلے میں فائلر پراپرٹی ٹیکس کتنا کم ہوا؟',
          aEn: 'Buyer 236K dropped from 1.5%–2.5% down to flat 1.25%, and Seller 236C dropped from 4.5%–5.5% down to flat 2.75%.',
          aUr: 'خریدار کا 236K ٹیکس 1.5%–2.5% سے کم ہو کر فلیٹ 1.25%، اور فروخت کنندہ کا 236C ٹیکس 4.5%–5.5% سے کم ہو کر فلیٹ 2.75% ہو گیا ہے۔'
        }
      ]
    },
    wht: {
      lawCitation: 'Income Tax Ordinance 2001 — Sections 149, 153, 154, 154A, 154B, 155, 231AB, 233, 235, 236 & Tenth Schedule',
      whatChangedEn: [
        'Finance Act 2026 added a dedicated 15% ATL / 30% Non-ATL rate for Independent Professionals (lawyers, doctors, CAs, architects, software developers).',
        'General services reduced from 15% to 14% (ATL); listed services increased to 7% (ATL).',
        'PSEB IT export 0.25% final tax rate under Section 154A extended through Tax Year 2029.',
        'Tenth Schedule Rule 1 doubles (+100%) most non-ATL rates (+200% for Sec 231B vehicles).'
      ],
      whatChangedUr: [
        'فنانس ایکٹ 2026 میں آزاد پروفیشنلز (وکلاء، ڈاکٹرز، سی اے، آرکیٹیکٹس، سافٹ ویئر ڈویلپرز) کے لیے 15% فائلر اور 30% نان فائلر کی الگ کیٹیگری شامل کی گئی ہے۔',
        'عام سروسز کا ریٹ 15% سے کم ہو کر 14% جبکہ لسٹڈ سروسز کا 7% کر دیا گیا؛ پی ایس ای بی 0.25% ریٹ ٹیکس سال 2029 تک بڑھا دیا گیا ہے۔'
      ],
      faqs: [
        {
          qEn: 'What is the difference between Minimum, Final, and Adjustable WHT?',
          qUr: 'Minimum، Final اور Adjustable ودہولڈنگ ٹیکس میں کیا فرق ہے؟',
          aEn: 'Adjustable tax adjusts/refunds in your annual return; Minimum tax sets a non-refundable floor; Final tax discharges full liability on that stream.',
          aUr: 'Adjustable ٹیکس ریٹرن میں ایڈجسٹ یا ریفنڈ ہو سکتا ہے؛ Minimum ٹیکس کم از کم واجب الادا ہوتا ہے؛ Final ٹیکس اس آمدن پر حتمی ٹیکس ہوتا ہے۔'
        }
      ]
    },
    electax: {
      lawCitation: 'Income Tax Ordinance 2001 — Section 235, Section 235(4) & Tenth Schedule Rule 10',
      whatChangedEn: [
        'Company Consumers: 100% of Section 235 tax deducted on electricity bills is Adjustable against corporate tax.',
        'Individual / AOP (Commercial & Industrial): Monthly bill <= Rs. 30,000 = Minimum (non-refundable); > Rs. 30,000/month = Adjustable.',
        'Domestic Consumers: ATL Filers are 100% exempt; Non-Filers pay 7.5% on monthly bills >= Rs. 25,000.',
        'How to Retrieve Certificate: Open your DISCO portal (LESCO/IESCO/MEPCO/GEPCO/FESCO/PESCO/KE), select Tax Deduction Certificate, enter your 14-digit Reference Number (13-digit Account No. for KE), and download the Jul–Jun PDF for FBR IRIS (Helpline: 118).'
      ],
      whatChangedUr: [
        'کمپنی صارفین: بجلی کے بل پر کٹنے والا سیکشن 235 ٹیکس 100% ایڈجسٹ ایبل (Adjustable) ہوتا ہے۔',
        'انڈویجول / اے او پی (کمرشل و انڈسٹریل): ماہانہ 30,000 روپے تک کے بل پر سیکشن 235 منیمم، جبکہ 30,000 سے زائد بل پر ایڈجسٹ ایبل ہے۔',
        'گھریلو صارفین: ایکٹیو فائلر (ATL) مکمل مستثنیٰ ہیں؛ نان فائلر پر 25,000 یا زائد بل پر 7.5% انکم ٹیکس لاگو ہوتا ہے۔',
        'سرٹیفکیٹ حاصل کرنے کا طریقہ: اپنی بجلی کمپنی کے آفیشل پورٹل پر 14 ہندسوں کا ریفرنس نمبر درج کر کے جولائی تا جون کا سالانہ ٹیکس سرٹیفکیٹ ڈاؤن لوڈ کریں (ہیلپ لائن: 118)۔'
      ],
      faqs: [
        {
          qEn: 'Can a tenant claim Section 235 tax if the meter is in the landlord’s name?',
          qUr: 'اگر بجلی کا میٹر مالک مکان کے نام ہو تو کیا کرایہ دار سیکشن 235 ٹیکس کلیم کر سکتا ہے؟',
          aEn: 'Only if the tenant provides proof of actual payment (registered lease + paid bills) or updates their CNIC/NTN as occupier with the DISCO.',
          aUr: 'صرف اس صورت میں جب کرایہ دار باقاعدہ کرایہ نامے اور بل کی ادائیگی کے ثبوت فراہم کرے یا ڈسکو ریکارڈ میں اپنا CNIC/NTN بطور صارف اپڈیٹ کروائے۔'
        },
        {
          qEn: 'Does Commercial Section 235 tax stop if I become an ATL Filer?',
          qUr: 'کیا فائلر بننے سے کمرشل بجلی بل پر سیکشن 235 ٹیکس ختم ہو جاتا ہے؟',
          aEn: 'No — under Tenth Schedule Rule 10, Commercial & Industrial Sec 235 applies equally to Filers and Non-Filers, but Filers adjust it in their FBR return.',
          aUr: 'نہیں — کمرشل اور انڈسٹریل بل پر سیکشن 235 فائلر اور نان فائلر دونوں پر لاگو ہوتا ہے، لیکن فائلر اسے اپنے سالانہ ریٹرن میں ایڈجسٹ کر سکتے ہیں۔'
        }
      ]
    },
    domelec: {
      lawCitation: 'NEPRA National Uniform Tariff S.R.O. 279(I)/2026 & ITO 2001 Section 235',
      whatChangedEn: [
        'All 12 DISCOs (LESCO, IESCO, MEPCO, GEPCO, FESCO, PESCO, HESCO, SEPCO, QESCO, HAZECO, TESCO & K-Electric) share the identical NEPRA National Uniform Tariff.',
        'PTV Television Fee (Rs. 35/month) was abolished in July 2025.',
        'Protected Category Rule: Requires <= 200 units/month for 6 consecutive months; crossing 200 units once shifts you to Unprotected for 6 months.',
        'Surcharges & Taxes: FC Surcharge (Rs. 3.23 unprotected / Rs. 0.43 protected), QTA (Rs. 1.1948), FPA/FFCA (Rs. 2.86), 1.5% Electricity Duty, 18% GST, and 7.5% Non-Filer Sec 235 (>= Rs. 25,000).',
        'Duplicate Bill Check: Enter your 14-digit Reference Number on your DISCO/PITC portal (13-digit Account No. for KE; Helpline: 118).'
      ],
      whatChangedUr: [
        'پاکستان کی تمام 12 بجلی کمپنیوں (لیسكو، میپکو، آئیسکو، کے الیکٹرک وغیرہ) کا بنیادی نیپرا ٹیرف 100% یکساں ہے۔',
        'پی ٹی وی (TV) فیس جولائی 2025 سے مکمل ختم کر دی گئی ہے۔',
        'پروٹیکٹڈ کیٹیگری: مسلسل 6 ماہ تک 200 یا اس سے کم یونٹس استعمال کرنے پر ملتی ہے؛ ایک ماہ بھی 200 سے زیادہ یونٹ ہونے پر صارف 6 ماہ کے لیے اَن پروٹیکٹڈ ہو جاتا ہے۔',
        'ڈپلیکیٹ بل چیک کرنے کے لیے اپنی ڈسکو/PITC ویب سائٹ پر 14 ہندسوں کا ریفرنس نمبر درج کریں (ہیلپ لائن: 118)۔'
      ],
      faqs: [
        {
          qEn: 'How much is the Late Payment Surcharge (LPS)?',
          qUr: 'مقررہ تاریخ کے بعد بل جمع کروانے پر کتنا سرچارج لگتا ہے؟',
          aEn: '5% within 3 days after due date, and 10% after 3 days (on electricity charges excluding FPA and government taxes).',
          aUr: 'مقررہ تاریخ کے 3 دن کے اندر 5% اور 3 دن کے بعد 10% لیٹ پیمنٹ سرچارج لگتا ہے (ایف پی اے اور حکومتی ٹیکسوں کے بغیر بنیادی بل پر)۔'
        }
      ]
    },
    commelec: {
      lawCitation: 'NEPRA Commercial A-2 Uniform Tariff, Sales Tax Act 1990 s.3(1A) & ITO 2001 Section 235',
      whatChangedEn: [
        'Below 5 kW (A-2a): Flat Rs. 37.44/unit + Rs. 1,000 fixed charge per connection.',
        '5 kW & Above (A-2b/c): Peak Rs. 43.82 / Off-Peak Rs. 35.15 (or Single-rate Rs. 39.76) + Fixed Charge Rs. 1,250/kW on max(25% sanctioned load, MDI).',
        '4% Further Tax Penalty: Commercial meters without Sales Tax Registration (STRN) incur an extra 4% Further Tax every month.',
        'Mandatory Section 235 Income Tax: Rs. 0 (<=500), 10% (501–20,000), Rs. 1,950 + 12% (>20,000).'
      ],
      whatChangedUr: [
        '5 کلو واٹ سے کم لوڈ پر فلیٹ 37.44 روپے فی یونٹ + 1,000 روپے فکسڈ چارج؛ 5 کلو واٹ یا زائد پر پیک (43.82) / آف پیک (35.15) اور 1,250 روپے فی کلو واٹ فکسڈ چارج۔',
        'اگر کاروبار سیلز ٹیکس (STRN) میں رجسٹرڈ نہ ہو تو ہر ماہ 18% جی ایس ٹی کے علاوہ 4% مزید (Further) ٹیکس لگتا ہے۔',
        'کمرشل بل پر 20,000 روپے سے اوپر 1,950 روپے + 12% سیکشن 235 انکم ٹیکس لازمی کٹتا ہے۔'
      ],
      faqs: [
        {
          qEn: 'How can a business eliminate the 4% Further Tax on its commercial electricity bill?',
          qUr: 'دکان یا دفتر بجلی کے بل پر لگنے والے 4% مزید ٹیکس کو کیسے ختم کروا سکتا ہے؟',
          aEn: 'Register for FBR Sales Tax (STRN) and submit your STRN certificate to the local DISCO revenue office to update the meter master record.',
          aUr: 'ایف بی آر سے سیلز ٹیکس رجسٹریشن (STRN) حاصل کر کے اس کی کاپی اپنی بجلی کمپنی (DISCO) کے ریونیو آفس میں جمع کروائیں۔'
        }
      ]
    },
    gasbill: {
      lawCitation: 'OGRA Notified Natural Gas Domestic Tariff (SNGPL & SSGC) & Sales Tax Act 1990',
      whatChangedEn: [
        'MMBTU Formula: MMBTU = (hm3 × 100 ÷ 28.17385) × GCV ÷ 1,000.',
        'Protected Category: Applies when Nov–Feb winter average is <= 0.9 hm3/month (Fixed charge Rs. 600 vs Rs. 1,500 / Rs. 3,000 Non-Protected).',
        'Pro-Rata Scaling: Slab limits, Fixed Charges, and Meter Rent (Rs. 40) scale proportionally by billing days (days ÷ 30).',
        '1-Slab Benefit & Rounding: Applies up to 4 hm3 (above 4 hm3 all volume bills at Rs. 4,200/MMBTU). Adds 18% GST, rounds to Rs. 10, +10% after due date.',
        'Duplicate Bill & Helpline: Use your Consumer/Account Number on SNGPL or SSGC official web portals (Helpline: 1199).'
      ],
      whatChangedUr: [
        'گیس یونٹ فارمولہ: hm3 اور GCV سے MMBTU نکال کر اوگرا کے سلیب ریٹ لاگو کیے جاتے ہیں۔',
        'پروٹیکٹڈ صارفین (سردیوں کی اوسط 0.9 hm3 یا کم) پر فکسڈ چارج 600 روپے، جبکہ نان پروٹیکٹڈ پر 1,500 روپے (1.5 hm3 تک) یا 3,000 روپے لاگو ہوتا ہے۔',
        'میٹر کرایہ 40 روپے، جی ایس ٹی 18% اور مقررہ تاریخ کے بعد 10% لیٹ سرچارج لگتا ہے (SNGPL / SSGC ہیلپ لائن: 1199)۔'
      ],
      faqs: [
        {
          qEn: 'Why does a gas bill spike sharply above 4 hm3?',
          qUr: '4 hm3 سے زیادہ گیس استعمال کرنے پر بل اچانک اتنا زیادہ کیوں ہو جاتا ہے؟',
          aEn: 'Above 4 hm3, the 1-slab-back benefit is lost and the entire usage is billed at Rs. 4,200/MMBTU plus Rs. 3,000 fixed charge and 18% GST.',
          aUr: '4 hm3 سے تجاوز کرنے پر پچھلے سلیب کی رعایت ختم ہو جاتی ہے اور پوری کھپت پر 4,200 روپے فی MMBTU، 3,000 روپے فکسڈ چارجز اور 18% جی ایس ٹی لگتا ہے۔'
        }
      ]
    },
    solar: {
      lawCitation: 'NEPRA Prosumer Regulations 2026 (9 Feb 2026 — Net Billing) & S.R.O. 547(I)/2026 (Legacy Net Metering)',
      whatChangedEn: [
        'Net Billing (New Connections from 9 Feb 2026): Imports billed at Peak (Rs. 46.85) & Off-Peak (Rs. 34.53); solar exports credited separately at buyback rate (~Rs. 10/unit).',
        'Legacy Net Metering (S.R.O. 547(I)/2026): Exports offset Off-Peak 1:1 first, then Peak; net surplus credits at ~Rs. 26/unit.',
        'Fixed Load Charges: Rs. 675/kW applied on 50% of sanctioned load regardless of exports.',
        'Green Meter Steps: Install via an AEDB-certified vendor, submit net-metering/net-billing application to your DISCO, and sign the Distributed Generation Agreement.'
      ],
      whatChangedUr: [
        'نیٹ بلنگ (9 فروری 2026 سے نئے کنکشنز): درآمدی یونٹس پورے پیک (46.85) اور آف پیک (34.53) ریٹ پر چارج ہوتے ہیں جبکہ ایکسپورٹ یونٹس کا الگ بائی بیک کریڈٹ (~10 روپے فی یونٹ) ملتا ہے۔',
        'پرانا نیٹ میٹرنگ (S.R.O. 547(I)/2026 کے تحت محفوظ معاہدے): ایکسپورٹ یونٹس پہلے آف پیک اور پھر پیک امپورٹ یونٹس سے 1:1 منہا ہوتے ہیں اور اضافی یونٹس پر ~26 روپے کریڈٹ ملتا ہے۔',
        'گرین میٹر لگوانے کے لیے AEDB سرٹیفائیڈ وینڈر کے ذریعے اپنی ڈسکو میں درخواست اور ایگریمنٹ جمع کروایا جاتا ہے۔'
      ],
      faqs: [
        {
          qEn: 'Are existing Net Metering users moved onto the Feb 2026 Net Billing regime?',
          qUr: 'کیا پرانے سولر نیٹ میٹرنگ صارفین پر بھی فروری 2026 کا نیا نیٹ بلنگ نظام لاگو ہو گا؟',
          aEn: 'Existing licensed contracts stay protected under S.R.O. 547(I)/2026 until expiry; new connections from 9 Feb 2026 use Net Billing.',
          aUr: 'پرانے لائسنس یافتہ معاہدے S.R.O. 547(I)/2026 کے تحت اپنی موجودہ مدت مکمل ہونے تک محفوظ ہیں، جبکہ 9 فروری 2026 کے بعد نئی درخواستوں پر نیٹ بلنگ لاگو ہے۔'
        }
      ]
    },
    construction: {
      lawCitation: 'Lahore / Islamabad Market Construction Rates (2026) & DHA / LDA Building Bylaws',
      whatChangedEn: [
        '2026 Grey Structure Rate: Rs. 2,800 – Rs. 4,200/sq ft (covers excavation, foundation, Grade-60 steel, brickwork, lintel, RCC slab, plaster & basic conduits).',
        '2026 Complete Turnkey Rate: Rs. 6,500 – Rs. 10,200+/sq ft depending on local vs imported tiles, kitchen woodwork, and sanitary fixtures.',
        'DHA & Gated Society Margin: Projects in DHA/Bahria typically run 5–8% higher due to strict bylaws and material entry schedules.'
      ],
      whatChangedUr: [
        '2026 گرے اسٹرکچر ریٹ: 2,800 سے 4,200 روپے فی مربع فٹ (کھدائی، بنیاد، گریڈ 60 سریا، چنائی، لینٹر، پلستر اور پائپنگ شامل)۔',
        '2026 مکمل ٹرن کی ریٹ: 6,500 سے 10,200+ روپے فی مربع فٹ (ٹائلز، لکڑی اور سینٹری معیار کے مطابق)۔',
        'ٹھیکیدار سے معاہدہ کرتے وقت ہمیشہ تحریری BOQ (Bill of Quantities) اور مرحلہ وار ادائیگی کا قانونی معاہدہ کروائیں۔'
      ],
      faqs: [
        {
          qEn: 'Is construction cost calculated on plot area or covered area?',
          qUr: 'تعمیر کی لاگت پلاٹ کے رقبے پر نکلتی ہے یا کورڈ ایریا پر؟',
          aEn: 'Always on total covered area across all floors (e.g., a 5 Marla double-storey house has ~1,950 sq ft covered area on a 1,125 sq ft plot).',
          aUr: 'ہمیشہ تمام منزلوں کے مجموعی کورڈ ایریا پر نکلتی ہے (مثلاً 5 مرلہ ڈبل اسٹوری گھر کا کورڈ ایریا تقریباً 1,950 مربع فٹ ہوتا ہے)۔'
        }
      ]
    },
    passportid: {
      lawCitation: 'DGIP Ministry of Interior Mandatory e-Passport Tariff (2026), NADRA Pak-ID & Punjab Traffic Police',
      whatChangedEn: [
        'Mandatory e-Passport Transition: DGIP completely discontinued legacy Machine Readable Passports (MRP) for fresh ordinary applications.',
        'Ordinary e-Passport Fees (Normal / Urgent): 36-Page 5-Yr Rs. 9,000 / 15,000; 36-Page 10-Yr Rs. 13,500 / 22,500; 72-Page 5-Yr Rs. 16,500 / 27,000; 72-Page 10-Yr Rs. 24,750 / 40,500.',
        'NADRA Smart CNIC: Normal Rs. 750 (~31 days), Urgent Rs. 1,500 (~23 days), Executive Rs. 2,500 (~9 days); FRC Rs. 1,000 (single) / Rs. 2,000 (both); B-Form Rs. 50 / Rs. 500.'
      ],
      whatChangedUr: [
        'پاکستان میں نئے پاسپورٹ کے لیے ای پاسپورٹ (e-Passport) لازمی کر دیا گیا ہے: 36 صفحات 5 سال نارمل 9,000 اور ارجنٹ 15,000 روپے۔',
        'نادرا سمارٹ شناختی کارڈ: نارمل 750، ارجنٹ 1,500 اور ایگزیکٹو 2,500 روپے؛ FRC ایک ہزار (سنگل) یا دو ہزار (دونوں کیٹیگریز)۔',
        'درخواست آن لائن Pak-ID ایپ اور پاسپورٹ فیس آسان ایپ کے ذریعے ادا کی جا سکتی ہے۔'
      ],
      faqs: [
        {
          qEn: 'How much is Smart NICOP for Overseas Pakistanis?',
          qUr: 'اوورسیز پاکستانیز کے لیے سمارٹ NICOP کی فیس کتنی ہے؟',
          aEn: 'Zone A (US/UK/EU/CA/AU): $39 Normal, $57 Urgent, $75 Executive. Zone B (Gulf/Middle East): $20 Normal, $30 Urgent, $40 Executive.',
          aUr: 'زون A (امریکہ/برطانیہ/یورپ/کینیڈا): 39$ نارمل، 57$ ارجنٹ، 75$ ایگزیکٹو؛ زون B (خلیجی ممالک): 20$، 30$، 40$۔'
        }
      ]
    },
    tollchallan: {
      lawCitation: 'National Highway Authority (NHA) 2026 Motorway Tariff & Punjab Provincial Motor Vehicles Ordinance',
      whatChangedEn: [
        'M-2 (Lahore – Islamabad Full Length): Car Rs. 1,430 (Return Rs. 2,860), Wagon Rs. 2,390, Coaster Rs. 3,350, Bus Rs. 4,770, Truck Rs. 6,210, Articulated Trailer Rs. 7,980.',
        'M-Tag Requirement: Vehicles without M-Tag face higher cash-lane surcharges or restricted entry on M-1 and M-2.',
        'Punjab E-Challan: Verify via PSCA e-Challan portal using vehicle registration number and owner CNIC.'
      ],
      whatChangedUr: [
        'M-2 لاہور تا اسلام آباد یک طرفہ ٹول: کار 1,430 روپے (واپسی سمیت 2,860)، ویگن 2,390، کوسٹر 3,350، بس 4,770 اور ٹرک 6,210 روپے۔',
        'موٹر وے پر ایم ٹیگ (M-Tag) کے بغیر کیش لین پر اضافی چارجز یا داخلے پر پابندی ہو سکتی ہے۔'
      ],
      faqs: [
        {
          qEn: 'Does M-2 toll depend on entry and exit interchanges?',
          qUr: 'کیا M-2 ٹول انٹرچینج کے فاصلے کے حساب سے کم یا زیادہ ہوتا ہے؟',
          aEn: 'Yes — the Rs. 1,430 car rate is for the full 375 km Lahore–Islamabad journey; intermediate exits charge proportionally by distance.',
          aUr: 'جی ہاں — 1,430 روپے کار کا مکمل لاہور تا اسلام آباد ریٹ ہے؛ درمیانی انٹرچینجز پر فاصلے کے مطابق کم ٹول چارج ہوتا ہے۔'
        }
      ]
    },
    inflation: {
      lawCitation: 'Pakistan Bureau of Statistics (PBS) Historical Annual Consumer Price Index (CPI 1990–2026)',
      whatChangedEn: [
        'Covers 36 years of Pakistan PKR purchasing power (1990 to 2026) using PBS CPI series.',
        'Useful for legal damages valuation, long-term rent/lease escalation clauses, and historical property/salary comparisons.'
      ],
      whatChangedUr: [
        'پاکستان ادارہ شماریات (PBS) کے 1990 سے 2026 تک کے 36 سالہ CPI انڈیکس پر مبنی۔',
        'قانونی معاہدوں، کرایہ بڑھانے کی شقوں، اور پرانی پراپرٹی یا تنخواہ کی آج کی حقیقی قدر معلوم کرنے کے لیے انتہائی مفید۔'
      ],
      faqs: [
        {
          qEn: 'How is historical purchasing power calculated?',
          qUr: 'پرانی رقم کی آج کی قیمت کیسے نکالی جاتی ہے؟',
          aEn: 'Formula: Equivalent Value = Original Amount × (CPI of Target Year ÷ CPI of Starting Year).',
          aUr: 'فارمولہ: آج کی رقم = پرانی رقم × (موجودہ سال کا CPI ÷ پرانے سال کا CPI)۔'
        }
      ]
    },
    domicile: {
      lawCitation: 'Pakistan Citizenship Rules 1952 (Rule 23 — Form P & Form P-I), Punjab e-Khidmat Markaz, ICT Administration, KP RTPS & Commissioner Karachi',
      whatChangedEn: [
        'Governing Law (Rule 23, Pakistan Citizenship Rules 1952): Requires at least 1 year of ordinary residence in the district with intent to reside permanently. Applied on Form P with sworn affidavit; issued on Form P-I.',
        'Punjab Procedure (Rs. 200): Prepare originals/copies (CNIC or B-Form + parent CNIC, residence proof, sworn affidavit on e-Stamp paper). Apply in person at district e-Khidmat Markaz; Rs. 200 DC challan is paid online during application.',
        'Islamabad / ICT Procedure (Rs. 200, ~7 days): CNIC must be >= 1 year old + >= 1-year-old ICT residence proof (allotment letter, registry, lease + owner CNIC, or UC certificate) + utility bill + NOC if CNIC has a second address elsewhere. Appear in person at ICT Citizen Facilitation Centre.',
        'Khyber Pakhtunkhwa Procedure (Rs. 220, 5–7 working days): Deposit Rs. 200 at National Bank (NBP) + Rs. 20 application form. Submit attested form, affidavit, 2 photos, matric certificate & parents’ CNICs at DC Office; verified via Patwari and Police Station.',
        'Sindh / Karachi Procedure (Rs. 600, 3 working days): Apply and pay Rs. 600 at Commissioner Karachi Domicile/PRC counter (request an itemised receipt).',
        'Required Documents Checklist: Original CNIC (or B-Form + parents’ CNICs), permanent address/residence proof & utility bill, sworn affidavit on e-Stamp paper (Form P), 2 passport photos, educational certificate (Matric), and District NOC if changing districts / dual CNIC address.'
      ],
      whatChangedUr: [
        'قانونی بنیاد (پاکستان سٹیزن شپ رولز 1952، رول 23): ڈومیسائل کے لیے اس ضلع میں کم از کم 1 سال مستقل رہائش ضروری ہے؛ درخواست فارم P اور حلف نامے پر دی جاتی ہے اور سرٹیفکیٹ فارم P-I پر جاری ہوتا ہے۔',
        'پنجاب کا طریقہ کار (200 روپے): اصل شناختی کارڈ / بے فارم، والد کا شناختی کارڈ، رہائش کا ثبوت اور ای اسٹامپ حلف نامہ لے کر ضلعی ای خدمت مرکز (e-Khidmat Markaz) جائیں؛ 200 روپے سرکاری فیس آن لائن جمع ہوتی ہے۔',
        'اسلام آباد کا طریقہ کار (200 روپے، 7 دن): کم از کم 1 سال پرانا شناختی کارڈ اور 1 سال پرانا رہائشی ثبوت (الائٹمنٹ/رجسٹری/کرایہ نامہ مع مالک شناختی کارڈ + یوٹیلیٹی بل) اور اگر دوسرا پتہ کسی اور ضلع کا ہو تو NOC کے ساتھ ICT سٹیزن فیسلیٹیشن سینٹر میں خود پیش ہوں۔',
        'خیبرپختونخوا (220 روپے، 5 تا 7 ورکنگ دن): نیشنل بینک میں 200 روپے چالان + 20 روپے فارم؛ DC آفس میں 2 تصاویر، میٹرک سند اور والدین کے شناختی کارڈ جمع کروائیں—پٹواری اور تھانے کی تصدیق کے بعد جاری ہوتا ہے۔',
        'سندھ / کراچی (600 روپے، 3 ورکنگ دن): کمشنر کراچی ڈومیسائل/PRC کاؤنٹر پر 600 روپے جمع کروا کر باقاعدہ رسید حاصل کریں۔'
      ],
      faqs: [
        {
          qEn: 'What is the domicile fee in Punjab?',
          qUr: 'پنجاب میں ڈومیسائل کی سرکاری فیس کتنی ہے؟',
          aEn: 'Rs. 200 per certificate, paid online when applying at an e-Khidmat Markaz. Stamp paper for the affidavit (Rs. 300+), attestation, photos, and copies are extra.',
          aUr: 'پنجاب میں سرکاری فیس 200 روپے فی سرٹیفکیٹ ہے جو ای خدمت مرکز میں آن لائن ادا کی جاتی ہے۔ ای اسٹامپ حلف نامہ، تصدیق اور کاپیاں الگ ہیں۔'
        },
        {
          qEn: 'What is the domicile fee in Islamabad and how long does it take?',
          qUr: 'اسلام آباد ڈومیسائل کی فیس اور مدت کیا ہے؟',
          aEn: 'Rs. 200 at the ICT Citizen Facilitation Centre, taking about 7 days. You must appear in person with original documents and >=1-year-old CNIC/residence proof.',
          aUr: 'اسلام آباد میں 200 روپے فیس ہے اور تقریباً 7 دن لگتے ہیں؛ اصل دستاویزات اور کم از کم 1 سال پرانے شناختی کارڈ و رہائشی ثبوت کے ساتھ خود پیش ہونا لازم ہے۔'
        },
        {
          qEn: 'How much is the domicile fee in KP and Karachi (Sindh)?',
          qUr: 'خیبرپختونخوا اور کراچی میں ڈومیسائل فیس کتنی ہے؟',
          aEn: 'KP: Rs. 200 NBP challan + Rs. 20 form (5–7 working days). Karachi (Sindh): Rs. 600 total charges at Commissioner Karachi counter (3 working days).',
          aUr: 'خیبرپختونخوا میں 200 روپے NBP چالان + 20 روپے فارم (5 تا 7 دن)، جبکہ کراچی میں 600 روپے (3 ورکنگ دن) ہیں۔'
        },
        {
          qEn: 'How long must I live in a district to obtain its domicile?',
          qUr: 'کسی ضلع کا ڈومیسائل بنوانے کے لیے وہاں کتنی مدت رہائش ضروری ہے؟',
          aEn: 'At least 1 year under Rule 23 of the Pakistan Citizenship Rules 1952, with permanent intent, supported by 1-year-old CNIC address, registry, or rent agreement.',
          aUr: 'پاکستان سٹیزن شپ رولز 1952 کے رول 23 کے تحت مستقل رہائش کی نیت کے ساتھ کم از کم 1 سال رہائش اور اس کا تحریری ثبوت ضروری ہے۔'
        }
      ]
    }
  }
};

// --- engines\icons.js ---
/**
 * Crisp, zero-dependency, offline-safe Line Icon SVG library (24x24, stroke 1.8)
 * paired with Lineicons v5.3 class names for seamless integration on getlegalsolution.com.
 */

const LINE_ICONS = {
  tax: {
    lni: 'lni-calculator-1',
    paths: '<rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="10" y2="10"/><line x1="14" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="10" y2="14"/><line x1="14" y1="14" x2="16" y2="14"/><line x1="8" y1="18" x2="16" y2="18"/>'
  },
  salary: {
    lni: 'lni-wallet-1',
    paths: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>'
  },
  business: {
    lni: 'lni-briefcase-1',
    paths: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="2" y1="12" x2="22" y2="12"/>'
  },
  property: {
    lni: 'lni-home-2',
    paths: '<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9 21v-6h6v6"/>'
  },
  construction: {
    lni: 'lni-hammer-1',
    paths: '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="9"/><line x1="15" y1="9" x2="15" y2="15"/><line x1="9" y1="15" x2="9" y2="21"/>'
  },
  ruler: {
    lni: 'lni-ruler-1',
    paths: '<path d="M21 6L6 21l-3-3L18 3l3 3z"/><line x1="14.5" y1="6.5" x2="16.5" y2="8.5"/><line x1="11.5" y1="9.5" x2="13.5" y2="11.5"/><line x1="8.5" y1="12.5" x2="10.5" y2="14.5"/>'
  },
  document: {
    lni: 'lni-file-multiple',
    paths: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/>'
  },
  bolt: {
    lni: 'lni-bolt-2',
    paths: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'
  },
  flame: {
    lni: 'lni-fire-1',
    paths: '<path d="M12 2c.5 3.5-3 5.5-3 9.5a5 5 0 0 0 10 0c0-3-2-5.5-3.5-7-.2 1.8-1.5 2.8-2.5 2.5C13.5 5.2 13 3.5 12 2z"/><path d="M10.5 15.5a2 2 0 0 0 3 0c0-1.5-1.5-2.5-1.5-4 0 1.5-1.5 2.5-1.5 4z"/>'
  },
  sun: {
    lni: 'lni-sun-1',
    paths: '<circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="6.34" y2="6.34"/><line x1="17.66" y1="17.66" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="6.34" y2="17.66"/><line x1="17.66" y1="6.34" x2="19.07" y2="4.93"/>'
  },
  car: {
    lni: 'lni-car-2',
    paths: '<path d="M5 17H3v-5l2-5h14l2 5v5h-2"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="17.5" r="2.5"/><line x1="10" y1="17" x2="14" y2="17"/><line x1="4" y1="12" x2="20" y2="12"/>'
  },
  globe: {
    lni: 'lni-globe-1',
    paths: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'
  },
  phone: {
    lni: 'lni-phone',
    paths: '<rect x="6" y="2" width="12" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>'
  },
  scales: {
    lni: 'lni-balance-scale',
    paths: '<line x1="12" y1="3" x2="12" y2="21"/><line x1="5" y1="7" x2="19" y2="7"/><path d="M5 7l-3 7h6l-3-7z"/><path d="M19 7l-3 7h6l-3-7z"/><line x1="8" y1="21" x2="16" y2="21"/>'
  },
  shield: {
    lni: 'lni-shield-2-check',
    paths: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>'
  },
  coin: {
    lni: 'lni-dollar-circle',
    paths: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9.5a2.5 2.5 0 0 0-2.5-2h-1a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-1a2.5 2.5 0 0 1-2.5-2"/><line x1="12" y1="6" x2="12" y2="7.5"/><line x1="12" y1="16.5" x2="12" y2="18"/>'
  },
  bank: {
    lni: 'lni-buildings-1',
    paths: '<polygon points="12 2 2 7 22 7 12 2"/><line x1="4" y1="22" x2="20" y2="22"/><line x1="6" y1="10" x2="6" y2="19"/><line x1="10" y1="10" x2="10" y2="19"/><line x1="14" y1="10" x2="14" y2="19"/><line x1="18" y1="10" x2="18" y2="19"/>'
  },
  chart: {
    lni: 'lni-bar-chart-4',
    paths: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>'
  },
  calendar: {
    lni: 'lni-calendar-days',
    paths: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>'
  },
  users: {
    lni: 'lni-user-multiple-4',
    paths: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'
  }
};

const PORTAL_ICON_MAP = {
  'tax-legal': 'scales',
  'property-portal': 'property',
  'utility-bills': 'bolt',
  'daily-life': 'globe'
};

const CALCULATOR_ICON_MAP = {
  salary: 'salary',
  net2gross: 'tax',
  business: 'business',
  nonfiler: 'shield',
  rental: 'property',
  wht: 'tax',
  gst: 'document',
  supertax: 'chart',
  freelancer: 'globe',
  sharescgt: 'chart',
  depreciation: 'business',
  proftax: 'document',
  ecommerce: 'coin',
  secp: 'bank',
  trademark: 'shield',
  pta: 'phone',
  customs: 'globe',
  gratuity: 'users',
  eobi: 'users',
  pension: 'salary',
  wirasat: 'scales',
  courtfee: 'scales',
  zakat: 'coin',
  property: 'property',
  propertycgt: 'chart',
  stampduty: 'document',
  punjabuipt: 'bank',
  annualproptax: 'property',
  landunits: 'ruler',
  plotarea: 'ruler',
  construction: 'construction',
  brickwall: 'construction',
  electax: 'bolt',
  domelec: 'bolt',
  commelec: 'bolt',
  gasbill: 'flame',
  solar: 'sun',
  vehicle: 'car',
  caronroad: 'car',
  tollchallan: 'car',
  fuelcost: 'flame',
  domicile: 'document',
  attestation: 'shield',
  passportid: 'globe',
  visafee: 'globe',
  goldsilver: 'coin',
  ibanwallet: 'bank',
  inflation: 'chart',
  calendar: 'calendar',
  amountwords: 'document'
};

function getLineIconSvg(iconKey, size = 18) {
  const def = LINE_ICONS[iconKey] || LINE_ICONS.tax;
  return (
    `<svg class="gls-line-icon" width="${size}" height="${size}" viewBox="0 0 24 24" ` +
    `fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">` +
    `${def.paths}</svg>`
  );
}

// --- engines\salary.js ---
/**
 * Calculates Pakistan FBR salaried income tax (with optional year-on-year comparison).
 */
function calculateSalaryTax(
  {
    amount = 0,
    period = 'monthly',
    taxYear = '2026-27',
    annualBonus = 0,
    monthsEmployed = 12,
    compareWithYear = null
  },
  rules = DEFAULT_SALARY_RULES
) {
  const yearConfig = rules.years[taxYear];
  if (!yearConfig) {
    throw new Error(`Unsupported salary tax year: ${taxYear}`);
  }

  const safeAmount = toNonNegativeNumber(amount, 0);
  const safeBonus = toNonNegativeNumber(annualBonus, 0);
  const months = Math.min(12, Math.max(1, Math.round(Number(monthsEmployed) || 12)));

  const annualTaxableIncome =
    period === 'yearly' ? safeAmount + safeBonus : safeAmount * months + safeBonus;

  const { tax: baseTax, slabIndex, slab, taxableExcess } = computeSlabTax(
    annualTaxableIncome,
    yearConfig.slabs
  );

  const surchargeApplies = Boolean(
    yearConfig.surcharge && annualTaxableIncome > yearConfig.surcharge.threshold
  );
  const surchargeAmount = surchargeApplies ? baseTax * yearConfig.surcharge.rate : 0;
  const annualTax = baseTax + surchargeAmount;

  const monthlyGross = annualTaxableIncome / months;
  const monthlyTax = annualTax / months;
  const annualTakeHome = annualTaxableIncome - annualTax;
  const monthlyTakeHome = annualTakeHome / months;

  const effectiveRate = annualTaxableIncome > 0 ? annualTax / annualTaxableIncome : 0;
  const marginalRate = surchargeApplies
    ? slab.rate * (1 + yearConfig.surcharge.rate)
    : slab.rate;

  let comparison = null;
  if (compareWithYear && compareWithYear !== taxYear && rules.years[compareWithYear]) {
    const other = calculateSalaryTax(
      {
        amount: safeAmount,
        period,
        taxYear: compareWithYear,
        annualBonus: safeBonus,
        monthsEmployed: months,
        compareWithYear: null
      },
      rules
    );
    comparison = {
      compareWithYear,
      otherAnnualTax: other.annualTax,
      otherMonthlyTax: other.monthlyTax,
      annualDifference: roundPkr(annualTax - other.annualTax),
      monthlyDifference: roundPkr(monthlyTax - other.monthlyTax)
    };
  }

  return {
    taxYear,
    label: yearConfig.label,
    financeAct: yearConfig.financeAct,
    monthsEmployed: months,
    annualTaxableIncome: roundPkr(annualTaxableIncome),
    monthlyGross: roundPkr(monthlyGross),
    baseAnnualTax: roundPkr(baseTax),
    surchargeApplies,
    surchargeRate: surchargeApplies ? yearConfig.surcharge.rate : 0,
    surchargeAmount: roundPkr(surchargeAmount),
    annualTax: roundPkr(annualTax),
    monthlyTax: roundPkr(monthlyTax),
    annualTakeHome: roundPkr(annualTakeHome),
    monthlyTakeHome: roundPkr(monthlyTakeHome),
    effectiveRate: roundDecimals(effectiveRate, 4),
    marginalRate: roundDecimals(marginalRate, 4),
    activeSlabIndex: slabIndex,
    activeSlab: slab,
    taxableExcess: roundPkr(taxableExcess),
    slabs: yearConfig.slabs,
    comparison
  };
}

/**
 * Reverse-calculates the required Gross Salary to achieve a desired Net Take-Home Pay.
 */
function solveNetToGross(
  { targetNet = 0, period = 'monthly', taxYear = '2026-27' },
  rules = DEFAULT_SALARY_RULES
) {
  const yearConfig = rules.years[taxYear];
  if (!yearConfig) {
    throw new Error(`Unsupported salary tax year: ${taxYear}`);
  }

  const safeNet = toNonNegativeNumber(targetNet, 0);
  const targetAnnualNet = period === 'yearly' ? safeNet : safeNet * 12;

  if (targetAnnualNet === 0) {
    return {
      taxYear,
      targetAnnualNet: 0,
      targetMonthlyNet: 0,
      requiredAnnualGross: 0,
      requiredMonthlyGross: 0,
      annualTax: 0,
      monthlyTax: 0,
      surchargeApplies: false
    };
  }

  // Binary search is exact, monotonic-safe around the Rs. 10M surcharge cliff, and converges in <60 steps.
  const evaluateNet = (gross) => {
    const { tax } = computeSlabTax(gross, yearConfig.slabs);
    const s = yearConfig.surcharge && gross > yearConfig.surcharge.threshold
      ? tax * yearConfig.surcharge.rate
      : 0;
    return gross - (tax + s);
  };

  let low = targetAnnualNet;
  let high = targetAnnualNet * 2 + 100000;
  while (evaluateNet(high) < targetAnnualNet) {
    high *= 2;
  }

  // Check if the target falls cleanly below the surcharge threshold first
  const threshold = yearConfig.surcharge ? yearConfig.surcharge.threshold : null;
  if (threshold && evaluateNet(threshold) >= targetAnnualNet) {
    high = threshold;
  } else if (threshold) {
    low = threshold + 1;
  }

  for (let i = 0; i < 70; i += 1) {
    const mid = (low + high) / 2;
    if (evaluateNet(mid) < targetAnnualNet) {
      low = mid;
    } else {
      high = mid;
    }
  }

  const solvedAnnualGross = Math.round(high);
  const verified = calculateSalaryTax(
    { amount: solvedAnnualGross, period: 'yearly', taxYear },
    rules
  );

  return {
    taxYear,
    label: yearConfig.label,
    targetAnnualNet: roundPkr(targetAnnualNet),
    targetMonthlyNet: roundPkr(targetAnnualNet / 12),
    requiredAnnualGross: verified.annualTaxableIncome,
    requiredMonthlyGross: roundPkr(verified.annualTaxableIncome / 12),
    annualTax: verified.annualTax,
    monthlyTax: verified.monthlyTax,
    surchargeApplies: verified.surchargeApplies,
    surchargeAmount: verified.surchargeAmount,
    effectiveRate: verified.effectiveRate,
    achievedAnnualNet: verified.annualTakeHome,
    achievedMonthlyNet: verified.monthlyTakeHome
  };
}

// --- engines\business.js ---
/**
 * Calculates Pakistan FBR Business Individual & AOP Income Tax.
 * Automatically checks the >75% salary rule for individuals and supports
 * the 40% cap for professional AOP firms (e.g. law/CA firms prohibited from incorporating).
 */
function calculateBusinessTax(
  {
    businessProfit = 0,
    salaryIncome = 0,
    otherIncome = 0,
    taxYear = '2026-27',
    entityType = 'individual', // 'individual' | 'aop'
    isProfessionalAop = false
  },
  businessRules = DEFAULT_BUSINESS_RULES,
  salaryRules = DEFAULT_SALARY_RULES
) {
  const yearConfig = businessRules.years[taxYear];
  if (!yearConfig) {
    throw new Error(`Unsupported business tax year: ${taxYear}`);
  }

  const profit = toNonNegativeNumber(businessProfit, 0);
  const salary = entityType === 'aop' ? 0 : toNonNegativeNumber(salaryIncome, 0);
  const other = toNonNegativeNumber(otherIncome, 0);
  const totalTaxableIncome = profit + salary + other;

  const salaryRatio = totalTaxableIncome > 0 ? salary / totalTaxableIncome : 0;
  const qualifiesForSalariedSlabs =
    entityType === 'individual' && salaryRatio > (salaryRules.salaryThresholdRatio || 0.75);

  if (qualifiesForSalariedSlabs) {
    const salariedResult = calculateSalaryTax(
      { amount: totalTaxableIncome, period: 'yearly', taxYear },
      salaryRules
    );
    return {
      taxYear,
      entityType,
      regimeApplied: 'salaried',
      regimeReason: 'Salary exceeds 75% of total taxable income — salaried slabs apply.',
      totalTaxableIncome: salariedResult.annualTaxableIncome,
      salarySharePercent: roundDecimals(salaryRatio * 100, 2),
      baseAnnualTax: salariedResult.baseAnnualTax,
      surchargeApplies: salariedResult.surchargeApplies,
      surchargeAmount: salariedResult.surchargeAmount,
      annualTax: salariedResult.annualTax,
      monthlyEquivalentTax: salariedResult.monthlyTax,
      netAfterTax: salariedResult.annualTakeHome,
      effectiveRate: salariedResult.effectiveRate,
      marginalRate: salariedResult.marginalRate,
      activeSlabIndex: salariedResult.activeSlabIndex,
      slabs: salariedResult.slabs
    };
  }

  const slabs = yearConfig.slabs.map((slab) => {
    if (entityType === 'aop' && isProfessionalAop && slab.rate > yearConfig.professionalAopMaxRate) {
      return { ...slab, rate: yearConfig.professionalAopMaxRate };
    }
    return slab;
  });

  const { tax: baseTax, slabIndex, slab } = computeSlabTax(totalTaxableIncome, slabs);
  const surchargeApplies = Boolean(
    yearConfig.surcharge && totalTaxableIncome > yearConfig.surcharge.threshold
  );
  const surchargeAmount = surchargeApplies ? baseTax * yearConfig.surcharge.rate : 0;
  const annualTax = baseTax + surchargeAmount;

  const effectiveRate = totalTaxableIncome > 0 ? annualTax / totalTaxableIncome : 0;
  const marginalRate = surchargeApplies
    ? slab.rate * (1 + yearConfig.surcharge.rate)
    : slab.rate;

  // Helpful comparison against salaried slabs for individual business owners
  const salariedComparison = calculateSalaryTax(
    { amount: totalTaxableIncome, period: 'yearly', taxYear },
    salaryRules
  );

  return {
    taxYear,
    label: yearConfig.label,
    financeAct: yearConfig.financeAct,
    entityType,
    isProfessionalAop: entityType === 'aop' && isProfessionalAop,
    regimeApplied: 'business_aop',
    regimeReason:
      entityType === 'aop'
        ? isProfessionalAop
          ? 'Professional AOP firm (top rate capped at 40%).'
          : 'Association of Persons (AOP) non-salaried slabs.'
        : 'Non-salaried business individual slabs (salary is 75% or less of total income).',
    totalTaxableIncome: roundPkr(totalTaxableIncome),
    salarySharePercent: roundDecimals(salaryRatio * 100, 2),
    baseAnnualTax: roundPkr(baseTax),
    surchargeApplies,
    surchargeRate: surchargeApplies ? yearConfig.surcharge.rate : 0,
    surchargeAmount: roundPkr(surchargeAmount),
    annualTax: roundPkr(annualTax),
    monthlyEquivalentTax: roundPkr(annualTax / 12),
    netAfterTax: roundPkr(totalTaxableIncome - annualTax),
    effectiveRate: roundDecimals(effectiveRate, 4),
    marginalRate: roundDecimals(marginalRate, 4),
    activeSlabIndex: slabIndex,
    slabs,
    comparisonWithSalaried: {
      salariedAnnualTax: salariedComparison.annualTax,
      extraTaxVsSalaried: roundPkr(annualTax - salariedComparison.annualTax)
    }
  };
}

// --- engines\property.js ---
/**
 * Calculates Pakistan FBR Property Transfer Taxes (Buyer Sec 236K, Seller Sec 236C)
 * alongside provincial Stamp Duty, CVT, TIP, Registration Fee, and PLRA charges.
 */
function calculatePropertyTransferTax(
  {
    declaredPrice = 0,
    fbrValue = 0,
    dcValue = 0,
    taxYear = '2026-27', // '2026-27' | '2025-26'
    province = 'punjab', // 'punjab' | 'islamabad' | 'sindh' | 'kpk'
    area = 'urban',      // 'urban' | 'rural'
    buyerStatus = 'filer',  // 'filer' | 'non_filer' | 'overseas'
    sellerStatus = 'filer'  // 'filer' | 'non_filer' | 'overseas'
  },
  rules = DEFAULT_PROPERTY_RULES
) {
  const price = toNonNegativeNumber(declaredPrice, 0);
  const fbr = toNonNegativeNumber(fbrValue, 0);
  const dc = toNonNegativeNumber(dcValue, 0);

  // Federal 236K & 236C apply on the highest of Declared Price, FBR Value, or DC Value
  const federalBaseValue = Math.max(price, fbr, dc);
  // Provincial levies typically use DC valuation or declared price (whichever is higher)
  const provincialBaseValue = Math.max(price, dc);

  const provinceConfig = rules.provinces[province];
  if (!provinceConfig) {
    throw new Error(`Unsupported province: ${province}`);
  }
  const areaRates = provinceConfig[area] || provinceConfig.urban;

  const prior2025 = rules.historicalComparison && rules.historicalComparison['2025-26'];
  const findValSlab = (slabs, val) =>
    slabs.find((s) => s.maxValue === null || val <= s.maxValue) || slabs[slabs.length - 1];

  // Buyer Sec 236K
  let buyer236KRate = 0;
  let buyer236KLabel = '';
  const kRules = rules.federal.section236K_buyer;
  if (taxYear === '2025-26' && prior2025 && (buyerStatus === 'filer' || buyerStatus === 'overseas')) {
    const s = findValSlab(prior2025.buyer236KFilerSlabs, federalBaseValue);
    buyer236KRate = s.rate;
    buyer236KLabel = `${s.label} (FY 2025-26)`;
  } else if (buyerStatus === 'filer') {
    buyer236KRate = kRules.filer.flatRate;
    buyer236KLabel = kRules.filer.label;
  } else if (buyerStatus === 'overseas') {
    buyer236KRate = kRules.overseas.flatRate;
    buyer236KLabel = kRules.overseas.label;
  } else {
    const slab = findValSlab(kRules.nonFilerSlabs, federalBaseValue);
    buyer236KRate = slab.rate;
    buyer236KLabel = slab.label;
  }

  // Seller Sec 236C
  const cRules = rules.federal.section236C_seller;
  let seller236CRate = 0;
  let seller236CLabel = '';
  if (taxYear === '2025-26' && prior2025 && (sellerStatus === 'filer' || sellerStatus === 'overseas')) {
    const s = findValSlab(prior2025.seller236CFilerSlabs, federalBaseValue);
    seller236CRate = s.rate;
    seller236CLabel = `${s.label} (FY 2025-26)`;
  } else if (sellerStatus === 'filer') {
    seller236CRate = cRules.filer.flatRate;
    seller236CLabel = cRules.filer.label;
  } else if (sellerStatus === 'overseas') {
    seller236CRate = cRules.overseas.flatRate;
    seller236CLabel = cRules.overseas.label;
  } else {
    seller236CRate = cRules.nonFiler.flatRate;
    seller236CLabel = cRules.nonFiler.label;
  }

  const buyer236KAmount = federalBaseValue * buyer236KRate;
  const seller236CAmount = federalBaseValue * seller236CRate;

  const stampDuty = provincialBaseValue * areaRates.stampDuty;
  const cvt = provincialBaseValue * areaRates.cvt;
  const tip = provincialBaseValue * areaRates.tip;
  const registrationFee = provincialBaseValue * areaRates.registrationFee;
  const plraFixedFee = federalBaseValue > 0 ? areaRates.plraFixedFee : 0;

  const buyerTotal =
    buyer236KAmount + stampDuty + cvt + tip + registrationFee + plraFixedFee;
  const sellerTotal = seller236CAmount;
  const combinedTotal = buyerTotal + sellerTotal;

  return {
    province: provinceConfig.label,
    area,
    federalBaseValue: roundPkr(federalBaseValue),
    provincialBaseValue: roundPkr(provincialBaseValue),
    buyer: {
      status: buyerStatus,
      section236K: {
        rate: buyer236KRate,
        label: buyer236KLabel,
        amount: roundPkr(buyer236KAmount)
      },
      stampDuty: { rate: areaRates.stampDuty, amount: roundPkr(stampDuty) },
      cvt: { rate: areaRates.cvt, amount: roundPkr(cvt) },
      tip: { rate: areaRates.tip, amount: roundPkr(tip) },
      registrationFee: { rate: areaRates.registrationFee, amount: roundPkr(registrationFee) },
      plraFixedFee: roundPkr(plraFixedFee),
      total: roundPkr(buyerTotal),
      effectivePercent: federalBaseValue > 0 ? roundDecimals((buyerTotal / federalBaseValue) * 100, 2) : 0
    },
    seller: {
      status: sellerStatus,
      section236C: {
        rate: seller236CRate,
        label: seller236CLabel,
        amount: roundPkr(seller236CAmount)
      },
      total: roundPkr(sellerTotal),
      effectivePercent: federalBaseValue > 0 ? roundDecimals((sellerTotal / federalBaseValue) * 100, 2) : 0
    },
    combinedTotal: roundPkr(combinedTotal)
  };
}

// --- engines\withholding.js ---
function computeForStatus(sectionDef, amount, isFiler) {
  if (sectionDef.mode === 'flat') {
    const rate = isFiler ? sectionDef.filerRate : sectionDef.nonFilerRate;
    return { tax: amount * rate, effectiveRate: rate };
  }

  if (sectionDef.mode === 'threshold_flat') {
    if (amount <= sectionDef.threshold) {
      return { tax: 0, effectiveRate: 0 };
    }
    const rate = isFiler ? sectionDef.filerRate : sectionDef.nonFilerRate;
    return { tax: amount * rate, effectiveRate: rate };
  }

  if (sectionDef.mode === 'slab') {
    const { tax: filerTax } = computeSlabTax(amount, sectionDef.slabs);
    const multiplier = isFiler ? 1 : (sectionDef.nonFilerMultiplier || 2);
    const finalTax = filerTax * multiplier;
    return {
      tax: finalTax,
      effectiveRate: amount > 0 ? finalTax / amount : 0
    };
  }

  throw new Error(`Unsupported withholding mode: ${sectionDef.mode}`);
}

/**
 * Calculates Pakistan FBR Withholding Tax deduction for ATL Filers vs Non-Filers.
 */
function calculateWithholdingTax(
  { sectionId = '153-1-a-company', amount = 0, isFiler = true },
  rules = DEFAULT_WITHHOLDING_RULES
) {
  const sectionDef = rules.sections.find((s) => s.id === sectionId);
  if (!sectionDef) {
    throw new Error(`Unknown withholding sectionId: ${sectionId}`);
  }

  const grossAmount = toNonNegativeNumber(amount, 0);
  const filerCalc = computeForStatus(sectionDef, grossAmount, true);
  const nonFilerCalc = computeForStatus(sectionDef, grossAmount, false);

  const selected = isFiler ? filerCalc : nonFilerCalc;

  return {
    sectionId: sectionDef.id,
    section: sectionDef.section,
    category: sectionDef.category,
    label: sectionDef.label,
    nature: sectionDef.nature,
    isFiler,
    grossAmount: roundPkr(grossAmount),
    taxToDeduct: roundPkr(selected.tax),
    netPayable: roundPkr(grossAmount - selected.tax),
    effectiveRate: roundDecimals(selected.effectiveRate, 4),
    comparison: {
      filerTax: roundPkr(filerCalc.tax),
      filerRate: roundDecimals(filerCalc.effectiveRate, 4),
      nonFilerTax: roundPkr(nonFilerCalc.tax),
      nonFilerRate: roundDecimals(nonFilerCalc.effectiveRate, 4),
      nonFilerExtraCost: roundPkr(nonFilerCalc.tax - filerCalc.tax)
    }
  };
}

// --- engines\sales-tax.js ---
/**
 * Calculates Pakistan Federal GST (FBR 18% / +4% Further Tax) and Provincial
 * Sales Tax on Services (PRA, SRB, KPRA, BRA, ICT), in both Add and Remove modes.
 */
function calculateSalesTax(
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

// --- engines\super-tax.js ---
function computeSuperTaxForYear(income, taxYear, sector, isQualifyingExporter, rules) {
  const yearConfig = rules.years[taxYear];
  if (!yearConfig) {
    throw new Error(`Unsupported Super Tax year: ${taxYear}`);
  }

  const isSpecifiedSector = sector !== 'general';
  let rate = 0;
  let ruleApplied = 'Below threshold (Exempt)';

  if (taxYear === '2026-27' && isQualifyingExporter) {
    rate = 0;
    ruleApplied = 'Exempt (Exporter with >80% realized export turnover)';
  } else if (isSpecifiedSector) {
    if (income > yearConfig.specifiedThreshold) {
      rate = yearConfig.specifiedRate;
      ruleApplied = `Specified sector (${sector}) flat ${roundDecimals(rate * 100, 1)}% above Rs. 150M`;
    }
  } else if (taxYear === '2026-27') {
    if (income > yearConfig.generalThreshold) {
      rate = yearConfig.generalRate;
      ruleApplied = `General sector flat ${roundDecimals(rate * 100, 1)}% above Rs. 500M`;
    } else {
      ruleApplied = 'Exempt under Finance Act 2026 (up to Rs. 500M)';
    }
  } else {
    // FY 2025-26 full-income rate bands
    const band =
      yearConfig.generalBands.find(
        (b, idx) =>
          (idx === 0 ? income >= b.min : income > b.min) &&
          (b.max === null || income <= b.max)
      ) || yearConfig.generalBands[0];
    rate = band.rate;
    ruleApplied =
      rate === 0
        ? 'Exempt (up to Rs. 150M)'
        : `FY 2025-26 Section 4C band (${roundDecimals(rate * 100, 1)}% on entire Section 4C income)`;
  }

  // Note: Section 4C Super Tax is non-marginal — applies on the ENTIRE Section 4C income.
  const superTax = income * rate;
  return { rate, superTax, ruleApplied, label: yearConfig.label, financeAct: yearConfig.financeAct };
}

/**
 * Calculates Pakistan Super Tax under Section 4C of the Income Tax Ordinance, 2001.
 */
function calculateSuperTax(
  {
    section4cIncome = 0,
    taxYear = '2026-27',
    sector = 'general', // 'general' | 'banking' | 'oil_gas_ep' | 'fertilizer'
    isQualifyingExporter = false,
    normalIncomeTax = 0
  },
  rules = DEFAULT_SUPER_TAX_RULES
) {
  const income = toNonNegativeNumber(section4cIncome, 0);
  const normalTax = toNonNegativeNumber(normalIncomeTax, 0);

  const current = computeSuperTaxForYear(income, taxYear, sector, isQualifyingExporter, rules);
  const otherYear = taxYear === '2026-27' ? '2025-26' : '2026-27';
  const prior = computeSuperTaxForYear(income, otherYear, sector, isQualifyingExporter, rules);

  return {
    taxYear,
    label: current.label,
    financeAct: current.financeAct,
    sector,
    section4cIncome: roundPkr(income),
    applicableRate: roundDecimals(current.rate, 4),
    superTax: roundPkr(current.superTax),
    normalIncomeTax: roundPkr(normalTax),
    combinedTax: roundPkr(current.superTax + normalTax),
    ruleApplied: current.ruleApplied,
    comparison: {
      compareYear: otherYear,
      otherSuperTax: roundPkr(prior.superTax),
      difference: roundPkr(current.superTax - prior.superTax)
    }
  };
}

// --- engines\freelancer.js ---
const PLATFORM_DEFAULT_FEES = {
  direct: 0,
  fiverr: 0.20,
  upwork: 0.10
};

/**
 * Calculates Pakistani Freelancer / IT Exporter net PKR take-home under Section 154A.
 * Compares PSEB-registered (0.25% final tax) vs Non-PSEB (1% final tax).
 */
function calculateFreelancerTax({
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

// --- engines\secp.js ---
/**
 * Calculates SECP Company Incorporation & Name Reservation Government Fees
 * under the Seventh Schedule of the Companies Act, 2017 (Online eZfile vs Physical).
 */
function calculateSecpFee(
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

// --- engines\trademark.js ---
/**
 * Calculates IPO-Pakistan Official Trademark Registration Government Fees
 * (TM-55 Optional Search, TM-1 Application, TM-11 Registration Certificate).
 */
function calculateTrademarkFee(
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

// --- engines\property-cgt.js ---
/**
 * Calculates Capital Gains Tax (CGT) on Immovable Property under Section 37(1A).
 * Supports both post-July-2024 flat/slab regime and pre-July-2024 holding period schedules,
 * with optional Section 236C advance tax credit set-off.
 */
function calculatePropertyCgt(
  {
    purchasePrice = 0,
    salePrice = 0,
    allowableExpenses = 0,
    acquiredPeriod = 'on_or_after_july_2024', // 'on_or_after_july_2024' | 'before_july_2024'
    propertyType = 'open_plot', // 'open_plot' | 'constructed' | 'flat'
    holdingYears = 1,
    isFiler = true,
    section236CPaid = 0
  },
  cgtRules = DEFAULT_PROPERTY_CGT_RULES,
  businessRules = DEFAULT_BUSINESS_RULES
) {
  const cost = toNonNegativeNumber(purchasePrice, 0);
  const proceeds = toNonNegativeNumber(salePrice, 0);
  const expenses = toNonNegativeNumber(allowableExpenses, 0);
  const credit236C = toNonNegativeNumber(section236CPaid, 0);

  const capitalGain = Math.max(0, proceeds - cost - expenses);
  let cgtAmount = 0;
  let effectiveRate = 0;
  let ruleApplied = '';

  if (capitalGain === 0) {
    ruleApplied = 'No taxable capital gain (sale price does not exceed cost + expenses).';
  } else if (acquiredPeriod === 'on_or_after_july_2024') {
    if (isFiler) {
      effectiveRate = cgtRules.postJuly2024.filerFlatRate;
      cgtAmount = capitalGain * effectiveRate;
      ruleApplied = 'Acquired on/after 1 July 2024 — Flat 15% CGT for ATL Filers (no holding exemption).';
    } else {
      const slabs = businessRules.years['2026-27'].slabs;
      const { tax: slabTax } = computeSlabTax(capitalGain, slabs);
      const minFloorTax = capitalGain * cgtRules.postJuly2024.nonFilerMinRate;
      cgtAmount = Math.max(slabTax, minFloorTax);
      effectiveRate = cgtAmount / capitalGain;
      ruleApplied =
        slabTax > minFloorTax
          ? 'Acquired on/after 1 July 2024 — Non-Filer taxed under normal business slabs (exceeds 15% floor).'
          : 'Acquired on/after 1 July 2024 — Non-Filer minimum 15% floor applied.';
    }
  } else {
    const schedule =
      cgtRules.preJuly2024HoldingRates[propertyType] || cgtRules.preJuly2024HoldingRates.open_plot;
    const yrs = toNonNegativeNumber(holdingYears, 1);
    const band =
      schedule.find((b) => b.maxYears === null || yrs <= b.maxYears) ||
      schedule[schedule.length - 1];
    effectiveRate = band.rate;
    cgtAmount = capitalGain * effectiveRate;
    ruleApplied =
      effectiveRate === 0
        ? `Acquired before 1 July 2024 (${propertyType.replace('_', ' ')}, ${yrs} yrs held) — Exempt (0%).`
        : `Acquired before 1 July 2024 (${propertyType.replace('_', ' ')}, ${yrs} yrs held) — ${roundDecimals(effectiveRate * 100, 1)}% holding-period rate.`;
  }

  const netPayableAfter236C = cgtAmount - credit236C;

  return {
    acquiredPeriod,
    propertyType,
    isFiler,
    purchasePrice: roundPkr(cost),
    salePrice: roundPkr(proceeds),
    allowableExpenses: roundPkr(expenses),
    capitalGain: roundPkr(capitalGain),
    effectiveRate: roundDecimals(effectiveRate, 4),
    cgtAmount: roundPkr(cgtAmount),
    section236CCredit: roundPkr(credit236C),
    netPayableWithReturn: roundPkr(Math.max(0, netPayableAfter236C)),
    refundableExcess236C: roundPkr(Math.max(0, -netPayableAfter236C)),
    ruleApplied
  };
}

// --- engines\rental.js ---
/**
 * Calculates Pakistan Rental Income Tax (Section 15, 15A, 16) with optional
 * Section 155 tenant withholding tax deduction & credit reconciliation.
 */
function calculateRentalIncomeTax(
  {
    rentAmount = 0,
    period = 'monthly', // 'monthly' | 'yearly'
    ownerType = 'individual_aop', // 'individual_aop' | 'company'
    taxYear = '2026-27',
    jointOwnershipPct = 100,
    nonAdjustableAdvance = 0, // pagri/advance -> 1/10th added annually under Sec 16
    otherAllowableDeductions = 0, // property tax, insurance, mortgage interest, etc.
    tenantDeducts155 = false,
    isFiler = true
  },
  rentalRules = DEFAULT_RENTAL_RULES,
  businessRules = DEFAULT_BUSINESS_RULES,
  whtRules = DEFAULT_WITHHOLDING_RULES
) {
  const safeRent = toNonNegativeNumber(rentAmount, 0);
  const pagri = toNonNegativeNumber(nonAdjustableAdvance, 0);
  const extraDeductions = toNonNegativeNumber(otherAllowableDeductions, 0);
  const shareRatio = Math.min(100, Math.max(1, Number(jointOwnershipPct) || 100)) / 100;

  const annualBaseRent = period === 'monthly' ? safeRent * 12 : safeRent;
  const annualPagriAddition = pagri * rentalRules.pagriAnnualShareRatio;
  const totalPropertyGrossRent = annualBaseRent + annualPagriAddition;
  const ownerGrossRent = totalPropertyGrossRent * shareRatio;

  // Section 15A: 1/5th (20%) repair allowance on gross rent
  const repairAllowance = ownerGrossRent * rentalRules.repairAllowanceRatio;
  const totalDeductions = repairAllowance + extraDeductions * shareRatio;
  const taxableRentalIncome = Math.max(0, ownerGrossRent - totalDeductions);

  let annualTax = 0;
  let surchargeAmount = 0;

  if (ownerType === 'company') {
    annualTax = taxableRentalIncome * rentalRules.companyCorporateTaxRate;
  } else {
    const yearConfig = businessRules.years[taxYear] || businessRules.years['2026-27'];
    const { tax: baseTax } = computeSlabTax(taxableRentalIncome, yearConfig.slabs);
    if (yearConfig.surcharge && taxableRentalIncome > yearConfig.surcharge.threshold) {
      surchargeAmount = baseTax * yearConfig.surcharge.rate;
    }
    annualTax = baseTax + surchargeAmount;
  }

  let section155Deducted = 0;
  if (tenantDeducts155) {
    const sectionId = ownerType === 'company' ? '155-company' : '155-ind-aop';
    const wht = calculateWithholdingTax(
      { sectionId, amount: ownerGrossRent, isFiler },
      whtRules
    );
    section155Deducted = wht.taxToDeduct;
  }

  const netBalance = annualTax - section155Deducted;

  return {
    taxYear,
    ownerType,
    isFiler,
    jointOwnershipPct: roundDecimals(shareRatio * 100, 1),
    annualBaseRent: roundPkr(annualBaseRent),
    annualPagriAddition: roundPkr(annualPagriAddition),
    ownerGrossRent: roundPkr(ownerGrossRent),
    repairAllowance: roundPkr(repairAllowance),
    totalDeductions: roundPkr(totalDeductions),
    taxableRentalIncome: roundPkr(taxableRentalIncome),
    surchargeAmount: roundPkr(surchargeAmount),
    annualTax: roundPkr(annualTax),
    monthlyEquivalentTax: roundPkr(annualTax / 12),
    effectiveRateOnGross: ownerGrossRent > 0 ? roundDecimals(annualTax / ownerGrossRent, 4) : 0,
    section155Deducted: roundPkr(section155Deducted),
    balancePayable: roundPkr(Math.max(0, netBalance)),
    adjustableCredit: roundPkr(Math.max(0, -netBalance))
  };
}

// --- engines\pta-phone.js ---
function computePtaForRoute(usdValue, exchangeRate, route, isFiler, rules) {
  const customsValuePkr = usdValue * exchangeRate;
  const slab =
    rules.usdSlabs.find((s) => s.maxUsd === null || usdValue <= s.maxUsd) ||
    rules.usdSlabs[rules.usdSlabs.length - 1];

  const isPassport = route === 'passport';
  const customsDuty = usdValue > 0 ? slab.customsDuty : 0;
  const regulatoryDuty = usdValue > 0 ? slab.regulatoryDuty : 0;
  const acd = !isPassport && usdValue > 0 ? customsValuePkr * rules.cnicAcdRate : 0;

  const salesTaxRate =
    usdValue > rules.salesTaxHighThresholdUsd ? rules.salesTaxHighRate : rules.salesTaxLowRate;
  const salesTaxBase = customsValuePkr + customsDuty + regulatoryDuty + acd;
  const salesTax = usdValue > 0 ? salesTaxBase * salesTaxRate : 0;

  const whtIncomeTax =
    !isPassport && usdValue > 0 ? slab.whtFiler * (isFiler ? 1 : 2) : 0;
  const mobileLevy = usdValue > 0 ? slab.mobileLevy : 0;

  const totalTax =
    customsDuty + regulatoryDuty + acd + salesTax + whtIncomeTax + mobileLevy;

  return {
    customsValuePkr: roundPkr(customsValuePkr),
    customsDuty: roundPkr(customsDuty),
    regulatoryDuty: roundPkr(regulatoryDuty),
    additionalCustomsDuty: roundPkr(acd),
    salesTaxRate,
    salesTax: roundPkr(salesTax),
    withholdingIncomeTax: roundPkr(whtIncomeTax),
    mobileLevy: roundPkr(mobileLevy),
    totalTax: roundPkr(totalTax)
  };
}

/**
 * Estimates PTA / FBR Mobile Device Registration Tax (Passport vs CNIC, Filer vs Non-Filer).
 */
function calculatePtaPhoneTax(
  {
    customsValueUsd = 500,
    exchangeRate = 278,
    route = 'passport', // 'passport' | 'cnic'
    isFiler = true,
    deviceName = 'Custom Phone'
  },
  rules = DEFAULT_PTA_RULES
) {
  const usd = toNonNegativeNumber(customsValueUsd, 0);
  const rate = toNonNegativeNumber(exchangeRate, rules.defaultExchangeRate);

  const passportCalc = computePtaForRoute(usd, rate, 'passport', isFiler, rules);
  const cnicCalc = computePtaForRoute(usd, rate, 'cnic', isFiler, rules);
  const selected = route === 'passport' ? passportCalc : cnicCalc;

  return {
    deviceName,
    customsValueUsd: roundDecimals(usd, 2),
    exchangeRate: roundDecimals(rate, 2),
    route,
    isFiler,
    ...selected,
    comparison: {
      passportTotal: passportCalc.totalTax,
      cnicTotal: cnicCalc.totalTax,
      passportSavings: roundPkr(cnicCalc.totalTax - passportCalc.totalTax)
    }
  };
}

// --- engines\phase3-customs-vehicle.js ---
const DEFAULT_PHASE3_RULES = {
  customsPresets: [
    { id: 'electronics', label: 'Electronics / Appliances', cd: 0.20, rd: 0.05, acd: 0.06, st: 0.18, vat: 0.03, whtFiler: 0.06 },
    { id: 'machinery', label: 'Industrial Machinery / Plant', cd: 0.03, rd: 0.0, acd: 0.02, st: 0.18, vat: 0.03, whtFiler: 0.02 },
    { id: 'raw_material', label: 'Industrial Raw Materials', cd: 0.11, rd: 0.0, acd: 0.02, st: 0.18, vat: 0.03, whtFiler: 0.02 },
    { id: 'consumer_goods', label: 'General Commercial Goods', cd: 0.20, rd: 0.10, acd: 0.06, st: 0.18, vat: 0.03, whtFiler: 0.06 },
    { id: 'auto_parts', label: 'Auto Parts & Accessories', cd: 0.20, rd: 0.15, acd: 0.07, st: 0.18, vat: 0.03, whtFiler: 0.06 }
  ],
  vehicleSlabs: [
    { id: 'upto_1000', label: 'Up to 1000 cc', sec234Filer: 800, sec234NonFiler: 1600, tokenBase: { punjab: 1800, islamabad: 1500, sindh: 1500, kpk: 1500 }, sec231BRateFiler: 0.005, sec231BRateNonFiler: 0.015 },
    { id: '1001_1300', label: '1001 cc – 1300 cc', sec234Filer: 1500, sec234NonFiler: 3000, tokenBase: { punjab: 3000, islamabad: 2500, sindh: 2400, kpk: 2200 }, sec231BRateFiler: 0.01, sec231BRateNonFiler: 0.03 },
    { id: '1301_1500', label: '1301 cc – 1500 cc', sec234Filer: 2500, sec234NonFiler: 5000, tokenBase: { punjab: 4500, islamabad: 4000, sindh: 3600, kpk: 3500 }, sec231BRateFiler: 0.015, sec231BRateNonFiler: 0.045 },
    { id: '1501_2000', label: '1501 cc – 2000 cc', sec234Filer: 4500, sec234NonFiler: 9000, tokenBase: { punjab: 7500, islamabad: 6500, sindh: 6000, kpk: 5500 }, sec231BRateFiler: 0.02, sec231BRateNonFiler: 0.06 },
    { id: '2001_2500', label: '2001 cc – 2500 cc', sec234Filer: 6000, sec234NonFiler: 12000, tokenBase: { punjab: 12000, islamabad: 10000, sindh: 9500, kpk: 9000 }, sec231BRateFiler: 0.06, sec231BRateNonFiler: 0.18 },
    { id: 'above_2500', label: 'Above 2500 cc', sec234Filer: 10000, sec234NonFiler: 20000, tokenBase: { punjab: 18000, islamabad: 15000, sindh: 14000, kpk: 13000 }, sec231BRateFiler: 0.08, sec231BRateNonFiler: 0.24 }
  ]
};

/**
 * Calculates Pakistan cascading import Customs Duty & Taxes (CD -> RD -> ACD -> ST -> VAT -> Sec 148).
 */
function calculateCustomsDuty(
  {
    cifValueUsd = 5000,
    exchangeRate = 278,
    presetId = 'electronics',
    isCommercialImporter = true,
    isFiler = true
  },
  rules = DEFAULT_PHASE3_RULES
) {
  const usd = toNonNegativeNumber(cifValueUsd, 0);
  const rate = toNonNegativeNumber(exchangeRate, 278);
  const preset = rules.customsPresets.find((p) => p.id === presetId) || rules.customsPresets[0];

  const cifPkr = usd * rate;
  const customsDuty = cifPkr * preset.cd;
  const regulatoryDuty = cifPkr * preset.rd;
  const acd = cifPkr * preset.acd;

  const dutyPaidValue = cifPkr + customsDuty + regulatoryDuty + acd;
  const salesTax = dutyPaidValue * preset.st;
  const valueAdditionTax = isCommercialImporter ? dutyPaidValue * preset.vat : 0;

  const whtRate = isFiler ? preset.whtFiler : preset.whtFiler * 2;
  const incomeTaxBase = dutyPaidValue + salesTax + valueAdditionTax;
  const incomeTaxSec148 = incomeTaxBase * whtRate;

  const totalDutiesAndTaxes =
    customsDuty + regulatoryDuty + acd + salesTax + valueAdditionTax + incomeTaxSec148;
  const totalLandedCost = cifPkr + totalDutiesAndTaxes;

  return {
    presetLabel: preset.label,
    cifPkr: roundPkr(cifPkr),
    customsDuty: roundPkr(customsDuty),
    regulatoryDuty: roundPkr(regulatoryDuty),
    acd: roundPkr(acd),
    salesTax: roundPkr(salesTax),
    valueAdditionTax: roundPkr(valueAdditionTax),
    incomeTaxSec148: roundPkr(incomeTaxSec148),
    whtRate: roundDecimals(whtRate, 4),
    totalDutiesAndTaxes: roundPkr(totalDutiesAndTaxes),
    totalLandedCost: roundPkr(totalLandedCost),
    effectiveTaxBurdenPct: cifPkr > 0 ? roundDecimals((totalDutiesAndTaxes / cifPkr) * 100, 2) : 0
  };
}

/**
 * Calculates annual provincial Motor Vehicle Token Tax + Sec 234 Advance Tax,
 * plus optional Sec 231B Advance Tax on purchase/registration.
 */
function calculateVehicleTax(
  {
    engineSlabId = '1301_1500',
    province = 'punjab', // 'punjab' | 'islamabad' | 'sindh' | 'kpk'
    isFiler = true,
    vehicleInvoiceValue = 4500000
  },
  rules = DEFAULT_PHASE3_RULES
) {
  const slab = rules.vehicleSlabs.find((s) => s.id === engineSlabId) || rules.vehicleSlabs[0];
  const invoice = toNonNegativeNumber(vehicleInvoiceValue, 0);

  const provincialToken = slab.tokenBase[province] || slab.tokenBase.punjab;
  const sec234Tax = isFiler ? slab.sec234Filer : slab.sec234NonFiler;
  const totalAnnualToken = provincialToken + sec234Tax;

  const sec231BRate = isFiler ? slab.sec231BRateFiler : slab.sec231BRateNonFiler;
  const sec231BTax = invoice * sec231BRate;

  const filerAnnual = provincialToken + slab.sec234Filer;
  const nonFilerAnnual = provincialToken + slab.sec234NonFiler;
  const filer231B = invoice * slab.sec231BRateFiler;
  const nonFiler231B = invoice * slab.sec231BRateNonFiler;

  return {
    engineSlab: slab.label,
    province,
    isFiler,
    provincialToken: roundPkr(provincialToken),
    sec234Tax: roundPkr(sec234Tax),
    totalAnnualToken: roundPkr(totalAnnualToken),
    sec231BRate: roundDecimals(sec231BRate, 4),
    sec231BTax: roundPkr(sec231BTax),
    comparison: {
      extraNonFilerAnnualToken: roundPkr(nonFilerAnnual - filerAnnual),
      extraNonFiler231B: roundPkr(nonFiler231B - filer231B)
    }
  };
}

// --- engines\group-a-tax-extended.js ---
const DEFAULT_GROUP_A_RULES = {
  sharesCgt: {
    before_2013: { filer: 0, nonFiler: 0 },
    '2013_to_2022': { filer: 0.125, nonFiler: 0.25 },
    '2022_to_2024': [
      { maxYears: 1, filer: 0.15, nonFiler: 0.30 },
      { maxYears: 2, filer: 0.125, nonFiler: 0.25 },
      { maxYears: 3, filer: 0.10, nonFiler: 0.20 },
      { maxYears: 4, filer: 0.075, nonFiler: 0.15 },
      { maxYears: 5, filer: 0.05, nonFiler: 0.10 },
      { maxYears: 6, filer: 0.025, nonFiler: 0.05 },
      { maxYears: null, filer: 0, nonFiler: 0 }
    ],
    on_or_after_2024: { filer: 0.15, nonFiler: 0.30 }
  },
  depreciationThirdSchedule: [
    { id: 'building', label: 'Building (All Types)', normalRate: 0.10, initialAllowanceRate: 0 },
    { id: 'furniture', label: 'Furniture & Fittings', normalRate: 0.15, initialAllowanceRate: 0 },
    { id: 'plant_machinery', label: 'Plant & Machinery (25% Initial Allowance)', normalRate: 0.15, initialAllowanceRate: 0.25 },
    { id: 'motor_vehicles', label: 'Motor Vehicles (Non-Plying for Hire)', normalRate: 0.15, initialAllowanceRate: 0 },
    { id: 'computers_it', label: 'Computer Hardware & IT Equipment', normalRate: 0.30, initialAllowanceRate: 0.25 },
    { id: 'mineral_oil', label: 'Below-Ground Installations (Mineral Oil)', normalRate: 1.00, initialAllowanceRate: 0 }
  ],
  punjabProfessionalTax: [
    { id: 'company_small', label: 'Company (Paid-up Capital up to Rs. 5M)', annualFee: 5000 },
    { id: 'company_mid', label: 'Company (Paid-up Capital Rs. 5M – 50M)', annualFee: 20000 },
    { id: 'company_large', label: 'Company (Paid-up Capital Rs. 50M – 200M)', annualFee: 50000 },
    { id: 'company_xl', label: 'Company (Paid-up Capital above Rs. 200M)', annualFee: 100000 },
    { id: 'professional_firm', label: 'Lawyers, Doctors, CAs, Consultants & Architects', annualFee: 2000 },
    { id: 'shop_commercial', label: 'Commercial Shop / Establishment (Municipal Area)', annualFee: 2000 },
    { id: 'factory_small', label: 'Factory / Industrial Unit (10–25 Employees)', annualFee: 5000 },
    { id: 'import_export', label: 'Import / Export / Wholesale Business', annualFee: 5000 }
  ]
};

/**
 * Calculates total annual extra tax cost paid by a Non-Filer vs an ATL Filer
 * across Property, Car, Cash Withdrawal, Bank Profit, and Dividend transactions.
 */
function calculateNonFilerImpact({
  propertyPurchase = 15000000,
  carPurchase = 4000000,
  annualCashWithdrawalsOver50k = 2000000,
  annualBankProfit = 500000,
  annualDividends = 200000
}) {
  const prop = toNonNegativeNumber(propertyPurchase, 0);
  const car = toNonNegativeNumber(carPurchase, 0);
  const cash = toNonNegativeNumber(annualCashWithdrawalsOver50k, 0);
  const bank = toNonNegativeNumber(annualBankProfit, 0);
  const div = toNonNegativeNumber(annualDividends, 0);

  const items = [
    { label: 'Property Purchase (Sec 236K: 1.25% vs 10.5%)', filer: prop * 0.0125, nonFiler: prop * 0.105 },
    { label: 'Car Registration (Sec 231B: ~1.5% vs 4.5%)', filer: car * 0.015, nonFiler: car * 0.045 },
    { label: 'Bank Cash Withdrawals >50k/day (Sec 231AB: 0% vs 0.8%)', filer: 0, nonFiler: cash * 0.008 },
    { label: 'Bank Profit on Debt (Sec 151: 15% vs 30%)', filer: bank * 0.15, nonFiler: bank * 0.30 },
    { label: 'Dividends (Sec 150: 15% vs 30%)', filer: div * 0.15, nonFiler: div * 0.30 }
  ].map((it) => ({
    label: it.label,
    filerTax: roundPkr(it.filer),
    nonFilerTax: roundPkr(it.nonFiler),
    extraPenalty: roundPkr(it.nonFiler - it.filer)
  }));

  const totalFilerTax = items.reduce((s, x) => s + x.filerTax, 0);
  const totalNonFilerTax = items.reduce((s, x) => s + x.nonFilerTax, 0);

  return {
    items,
    totalFilerTax: roundPkr(totalFilerTax),
    totalNonFilerTax: roundPkr(totalNonFilerTax),
    totalExtraNonFilerLoss: roundPkr(totalNonFilerTax - totalFilerTax)
  };
}

/**
 * Calculates PSX Listed Shares Capital Gains Tax (Section 37A / NCCPL).
 */
function calculateSharesCgt(
  {
    purchaseCost = 1000000,
    saleProceeds = 1400000,
    brokerageExpenses = 5000,
    acquisitionBand = 'on_or_after_2024', // 'on_or_after_2024' | '2022_to_2024' | '2013_to_2022' | 'before_2013'
    holdingYears = 1,
    isFiler = true
  },
  rules = DEFAULT_GROUP_A_RULES
) {
  const cost = toNonNegativeNumber(purchaseCost, 0);
  const proceeds = toNonNegativeNumber(saleProceeds, 0);
  const exp = toNonNegativeNumber(brokerageExpenses, 0);
  const netGain = Math.max(0, proceeds - cost - exp);

  let filerRate = 0.15;
  let nonFilerRate = 0.30;

  if (acquisitionBand === 'before_2013') {
    filerRate = 0;
    nonFilerRate = 0;
  } else if (acquisitionBand === '2013_to_2022') {
    filerRate = rules.sharesCgt['2013_to_2022'].filer;
    nonFilerRate = rules.sharesCgt['2013_to_2022'].nonFiler;
  } else if (acquisitionBand === '2022_to_2024') {
    const yrs = toNonNegativeNumber(holdingYears, 1);
    const band =
      rules.sharesCgt['2022_to_2024'].find((b) => b.maxYears === null || yrs <= b.maxYears) ||
      rules.sharesCgt['2022_to_2024'][rules.sharesCgt['2022_to_2024'].length - 1];
    filerRate = band.filer;
    nonFilerRate = band.nonFiler;
  } else {
    filerRate = rules.sharesCgt.on_or_after_2024.filer;
    nonFilerRate = rules.sharesCgt.on_or_after_2024.nonFiler;
  }

  const applicableRate = isFiler ? filerRate : nonFilerRate;
  const cgtAmount = netGain * applicableRate;

  return {
    acquisitionBand,
    isFiler,
    netGain: roundPkr(netGain),
    applicableRate: roundDecimals(applicableRate, 4),
    cgtAmount: roundPkr(cgtAmount),
    netProfitAfterTax: roundPkr(netGain - cgtAmount),
    filerTax: roundPkr(netGain * filerRate),
    nonFilerTax: roundPkr(netGain * nonFilerRate)
  };
}

/**
 * Calculates Third Schedule Tax Depreciation & Section 23 Initial Allowance.
 */
function calculateTaxDepreciation(
  {
    assetClassId = 'plant_machinery',
    assetCost = 2000000,
    isNewEligibleAsset = true
  },
  rules = DEFAULT_GROUP_A_RULES
) {
  const cost = toNonNegativeNumber(assetCost, 0);
  const cls =
    rules.depreciationThirdSchedule.find((a) => a.id === assetClassId) ||
    rules.depreciationThirdSchedule[0];

  const initialAllowance = isNewEligibleAsset ? cost * cls.initialAllowanceRate : 0;
  const remainingForNormalDep = cost - initialAllowance;
  const normalDepreciation = remainingForNormalDep * cls.normalRate;
  const totalYear1Allowance = initialAllowance + normalDepreciation;
  const closingWdv = cost - totalYear1Allowance;

  return {
    assetLabel: cls.label,
    assetCost: roundPkr(cost),
    initialAllowanceRate: cls.initialAllowanceRate,
    initialAllowance: roundPkr(initialAllowance),
    normalRate: cls.normalRate,
    normalDepreciation: roundPkr(normalDepreciation),
    totalYear1Allowance: roundPkr(totalYear1Allowance),
    closingWdv: roundPkr(closingWdv)
  };
}

/**
 * Calculates Punjab Professional Tax across categories and arrears years.
 */
function calculateProfessionalTax(
  { categoryId = 'professional_firm', numberOfYears = 1 },
  rules = DEFAULT_GROUP_A_RULES
) {
  const cat =
    rules.punjabProfessionalTax.find((c) => c.id === categoryId) ||
    rules.punjabProfessionalTax[0];
  const years = Math.max(1, Math.round(Number(numberOfYears) || 1));

  return {
    categoryLabel: cat.label,
    annualFee: roundPkr(cat.annualFee),
    numberOfYears: years,
    totalPayable: roundPkr(cat.annualFee * years)
  };
}

/**
 * Calculates Daraz E-Commerce order profit & FBR 1% Small Shopkeepers Turnover Tax comparison.
 */
function calculateEcommerceTax({
  sellingPrice = 5000,
  productCost = 2800,
  commissionPct = 12,
  shippingAndPackaging = 250,
  isRegisteredForGst = false,
  annualTurnover = 12000000
}) {
  const price = toNonNegativeNumber(sellingPrice, 0);
  const cost = toNonNegativeNumber(productCost, 0);
  const commRate = toNonNegativeNumber(commissionPct, 0) / 100;
  const ship = toNonNegativeNumber(shippingAndPackaging, 0);
  const turnover = toNonNegativeNumber(annualTurnover, 0);

  const commissionFee = price * commRate;
  const paymentHandlingFee = price * 0.02;
  const gstOnCommission = (commissionFee + paymentHandlingFee) * 0.16;
  const onlineSalesTax = isRegisteredForGst ? price * 0.18 : price * 0.02;
  const totalDeductions = commissionFee + paymentHandlingFee + gstOnCommission + ship + onlineSalesTax;
  const netProfitPerOrder = price - cost - totalDeductions;
  const profitMarginPct = price > 0 ? (netProfitPerOrder / price) * 100 : 0;
  const shopkeepers1PctTax = turnover * 0.01;

  return {
    sellingPrice: roundPkr(price),
    commissionFee: roundPkr(commissionFee),
    paymentHandlingFee: roundPkr(paymentHandlingFee),
    gstOnCommission: roundPkr(gstOnCommission),
    onlineSalesTax: roundPkr(onlineSalesTax),
    totalDeductions: roundPkr(totalDeductions),
    netProfitPerOrder: roundPkr(netProfitPerOrder),
    profitMarginPct: roundDecimals(profitMarginPct, 2),
    shopkeepers1PctAnnualTax: roundPkr(shopkeepers1PctTax)
  };
}

// --- engines\group-b-property-legal.js ---
const DEFAULT_GROUP_B_RULES = {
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
function calculateStampDuty(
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
function calculateAnnualPropertyTax({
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
function convertLandUnits(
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
function calculateAttestationFees(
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

// --- engines\punjab-uipt.js ---
/**
 * Official Punjab Excise, Taxation & Narcotics Control Department
 * UIPT (Urban Immovable Property Tax) Calculator Engine & Reference Tables.
 * Mirrors the Punjab UIPT DC-Value Capital Tax Slabs (Punjab Finance Act 2024/2025+).
 */

const PUNJAB_UIPT_DISTRICTS = [{"id":"10","name":"Attock","marlaSqFt":272.25,"tehsils":[{"id":"1010","name":"Attock"},{"id":"1060","name":"Fateh Jang"},{"id":"1050","name":"Hassan Abdal"},{"id":"1090","name":"Hazro"},{"id":"1011","name":"Jand"},{"id":"1070","name":"Pindi Geb"}]},{"id":"340","name":"BahawalNagar","marlaSqFt":272.25,"tehsils":[{"id":"2460","name":"BahawalNagar"},{"id":"2490","name":"Chishtian"},{"id":"2470","name":"Fort Abbas"},{"id":"2480","name":"HaroonAbad"},{"id":"2450","name":"MinchinAbad"}]},{"id":"330","name":"Bahawalpur","marlaSqFt":272.25,"tehsils":[{"id":"2430","name":"Ahmad Pur East"},{"id":"2390","name":"Bahawalpur"},{"id":"2380","name":"Hasil Pur"},{"id":"2440","name":"KhairPur TameWali"},{"id":"2420","name":"Yazman"}]},{"id":"60","name":"Bhakkar","marlaSqFt":272.25,"tehsils":[{"id":"1390","name":"Bhakkar"},{"id":"1420","name":"Darya Khan"}]},{"id":"40","name":"Chakwal","marlaSqFt":272.25,"tehsils":[{"id":"1280","name":"Chakwal"},{"id":"1300","name":"Choa Saiden Shah"},{"id":"1310","name":"Kallar Kahar"},{"id":"1290","name":"Talagang"}]},{"id":"101","name":"CHINIOT","marlaSqFt":272.25,"tehsils":[{"id":"1553","name":"Bhawana"},{"id":"1551","name":"CHINIOT"},{"id":"1554","name":"Lalian"}]},{"id":"290","name":"Dera Ghazi Khan","marlaSqFt":272.25,"tehsils":[{"id":"2240","name":"Dera Gazi Khan"},{"id":"2550","name":"Kot Chutta"},{"id":"2250","name":"Tausna Sharif"}]},{"id":"90","name":"Faisalabad","marlaSqFt":272.25,"tehsils":[{"id":"1520","name":"Chak Jhumra"},{"id":"1500","name":"Dijkot"},{"id":"1490","name":"Faisalabad"},{"id":"1530","name":"Jaranwala"},{"id":"1550","name":"Khurarianwala"},{"id":"1540","name":"Samundri"},{"id":"1510","name":"Tandliawala"}]},{"id":"120","name":"Gujranwala","marlaSqFt":272.25,"tehsils":[{"id":"1630","name":"Gujranwala"},{"id":"1670","name":"Kamonki"},{"id":"2570","name":"NOWSHERA VIRKAN"},{"id":"1650","name":"Qila Dedar Singh"}]},{"id":"140","name":"Gujrat","marlaSqFt":272.25,"tehsils":[{"id":"1710","name":"Gujrat"},{"id":"1741","name":"Jala Pur Jattan"},{"id":"1720","name":"Kharian"},{"id":"1740","name":"Sarai Alamgir"}]},{"id":"130","name":"Hafizabad","marlaSqFt":272.25,"tehsils":[{"id":"1690","name":"Hafizabad"},{"id":"1700","name":"Pindi Bhattian"}]},{"id":"30","name":"Jehlum","marlaSqFt":272.25,"tehsils":[{"id":"1270","name":"Dina"},{"id":"1220","name":"Jhelum"},{"id":"2540","name":"Pind Dadan Khan"},{"id":"1221","name":"Sohawa"}]},{"id":"100","name":"Jhang","marlaSqFt":272.25,"tehsils":[{"id":"1570","name":"AhmedPur Sial"},{"id":"2590","name":"EIGHTEEN-HAZARI"},{"id":"1590","name":"Jhang"},{"id":"1560","name":"ShorKot City"}]},{"id":"190","name":"Kasur","marlaSqFt":272.25,"tehsils":[{"id":"1900","name":"Chunian"},{"id":"1890","name":"Kasur"},{"id":"1920","name":"Kot Radha Krishan"},{"id":"1910","name":"Pattoki"}]},{"id":"280","name":"Khanewal","marlaSqFt":272.25,"tehsils":[{"id":"2210","name":"Jehanian"},{"id":"2230","name":"KabirWala"},{"id":"2200","name":"Khanewal"},{"id":"2220","name":"Mian Channu"}]},{"id":"70","name":"Khushab","marlaSqFt":272.25,"tehsils":[{"id":"1431","name":"Joharabad"},{"id":"1430","name":"Khushab"},{"id":"1440","name":"Nur Pur Thal"},{"id":"1450","name":"QuaidAbad"}]},{"id":"180","name":"Lahore","marlaSqFt":225,"tehsils":[{"id":"1850","name":"Lahore"}]},{"id":"310","name":"Layyah","marlaSqFt":272.25,"tehsils":[{"id":"2330","name":"Karor Laal Esan"},{"id":"2310","name":"Layyah"}]},{"id":"270","name":"Lodhran","marlaSqFt":272.25,"tehsils":[{"id":"2190","name":"DunyaPur"},{"id":"2180","name":"Kahror Pacca"},{"id":"2170","name":"Lodhran"}]},{"id":"150","name":"Mandi Bahauddin","marlaSqFt":272.25,"tehsils":[{"id":"1791","name":"Malikwal"},{"id":"1790","name":"Mandi Bahauddin"},{"id":"1792","name":"Phalia"}]},{"id":"80","name":"MianWali","marlaSqFt":272.25,"tehsils":[{"id":"1460","name":"MianWali"}]},{"id":"260","name":"Multan","marlaSqFt":272.25,"tehsils":[{"id":"2160","name":"Jalalpur Pir Wala"},{"id":"2120","name":"Multan"},{"id":"2150","name":"Shujabad"}]},{"id":"370","name":"Murree","marlaSqFt":272.25,"tehsils":[{"id":"1180","name":"Murree"}]},{"id":"320","name":"MuzaffarGarh","marlaSqFt":272.25,"tehsils":[{"id":"2350","name":"ALI Pur"},{"id":"2370","name":"Kot Addu"},{"id":"2360","name":"Kot Jatoi"},{"id":"2340","name":"Muzaffar Garh"}]},{"id":"220","name":"NanKanaSahib","marlaSqFt":272.25,"tehsils":[{"id":"2010","name":"NanKanaSahib"},{"id":"2020","name":"Sangla Hill"},{"id":"2030","name":"Shahkot"}]},{"id":"170","name":"Narowal","marlaSqFt":272.25,"tehsils":[{"id":"1830","name":"Narrowal"},{"id":"1840","name":"ShakarGarh"},{"id":"1841","name":"Zafarwal"}]},{"id":"200","name":"Okara","marlaSqFt":272.25,"tehsils":[{"id":"1950","name":"Depalpur"},{"id":"1930","name":"Okara"},{"id":"1960","name":"Renala Khurd"}]},{"id":"250","name":"PakPattan","marlaSqFt":272.25,"tehsils":[{"id":"2110","name":"ArifWala"},{"id":"2100","name":"PakPattan"}]},{"id":"350","name":"Rahim Yar Khan","marlaSqFt":272.25,"tehsils":[{"id":"2600","name":"KHAN BELA"},{"id":"2510","name":"Khan Pur"},{"id":"2520","name":"LiaquatPur"},{"id":"2500","name":"Rahim Yaar Khan"},{"id":"2530","name":"SadiqaBad"}]},{"id":"300","name":"RajanPur","marlaSqFt":272.25,"tehsils":[{"id":"2290","name":"JamPur"},{"id":"2270","name":"RajanPur"},{"id":"2280","name":"Rojhan"}]},{"id":"20","name":"Rawalpindi","marlaSqFt":272.25,"tehsils":[{"id":"1210","name":"GujarKhan"},{"id":"1170","name":"Kallar Syedan"},{"id":"1100","name":"Rawalpindi"},{"id":"1130","name":"Taxila"}]},{"id":"240","name":"Sahiwal","marlaSqFt":272.25,"tehsils":[{"id":"2090","name":"Chichawatni"},{"id":"2091","name":"Iqbal Nagar"},{"id":"2040","name":"Sahiwal"}]},{"id":"50","name":"Sargodha","marlaSqFt":272.25,"tehsils":[{"id":"1350","name":"Bhalwal"},{"id":"1751","name":"Bhera"},{"id":"1380","name":"Kot Momin"},{"id":"1370","name":"Sahiwal"},{"id":"1320","name":"Sargodha"},{"id":"1360","name":"Shahpur"},{"id":"1340","name":"Sillanwali"}]},{"id":"210","name":"SheikhuPura","marlaSqFt":272.25,"tehsils":[{"id":"1980","name":"Ferozewala"},{"id":"1990","name":"Muridkay"},{"id":"2001","name":"Safdarabad"},{"id":"2000","name":"SharaqPur"},{"id":"1970","name":"SheikuPura"}]},{"id":"160","name":"Sialkot","marlaSqFt":272.25,"tehsils":[{"id":"1750","name":"Daska"},{"id":"1760","name":"Pasrur"},{"id":"1770","name":"Sambrial"},{"id":"1780","name":"Sialkot"}]},{"id":"110","name":"Toba Tek Singh","marlaSqFt":272.25,"tehsils":[{"id":"1620","name":"Gojra"},{"id":"1610","name":"Kamalia"},{"id":"1631","name":"Pir Mahal"},{"id":"1600","name":"Toba Tek Singh"}]},{"id":"230","name":"Vehari","marlaSqFt":272.25,"tehsils":[{"id":"2060","name":"BureWala"},{"id":"2070","name":"Mailsi"},{"id":"2050","name":"Vehari"}]},{"id":"360","name":"Wazirabad","marlaSqFt":272.25,"tehsils":[{"id":"1640","name":"Ali Pur Chatha"},{"id":"1660","name":"Wazirabad"}]}];

const PUNJAB_UIPT_PROPERTY_TYPES = [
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

const PUNJAB_UIPT_BUILDING_TYPES = [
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

const DEFAULT_PUNJAB_UIPT_RULES = {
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
const PUNJAB_UIPT_DC_RATE_DIRECTORY = [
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
function calculatePunjabUiptTax(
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

// --- engines\group-c-labor-hr.js ---
const DEFAULT_GROUP_C_RULES = {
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
function calculateGratuitySettlement(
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
function calculateEobiAndOvertime(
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
function calculateGovtPension(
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

// --- engines\group-d-legal-edge.js ---
const DEFAULT_GROUP_D_RULES = {
  courtFee: {
    punjab: { label: 'Punjab (Civil / Money Suits)', exemptUpTo: 25000, adValoremRate: 0.075, maxCap: 15000 },
    islamabad: { label: 'Islamabad (ICT)', exemptUpTo: 25000, adValoremRate: 0.075, maxCap: 15000 },
    sindh: { label: 'Sindh (Civil)', exemptUpTo: 25000, adValoremRate: 0.075, maxCap: 15000 }
  },
  zakat: {
    rate: 0.025,
    goldNisabTola: 7.5,
    silverNisabTola: 52.5,
    defaultGoldPerTolaPkr: 280000,
    defaultSilverPerTolaPkr: 3400
  }
};

const EN_ONES = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const EN_TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

const UR_NUMS = [
  'صفر', 'ایک', 'دو', 'تین', 'چار', 'پانچ', 'چھ', 'سات', 'آٹھ', 'نو',
  'دس', 'گیارہ', 'بارہ', 'تیرہ', 'چودہ', 'پندرہ', 'سولہ', 'سترہ', 'اٹھارہ', 'انیس',
  'بیس', 'اکیس', 'بائیس', 'تئیس', 'چوبیس', 'پچیس', 'چھبیس', 'ستائیس', 'اٹھائیس', 'انتیس',
  'تیس', 'اکتیس', 'بتیس', 'تینتیس', 'چونتیس', 'پینتیس', 'چھتیس', 'سینتیس', 'اڑتیس', 'انتالیس',
  'چالیس', 'اکتالیس', 'بیالیس', 'تینتالیس', 'چوالیس', 'پینتالیس', 'چھیالیس', 'سینتالیس', 'اڑتالیس', 'انچاس',
  'پچاس', 'اکیاون', 'باون', 'ترپن', 'چون', 'پچپن', 'چھپن', 'ستاون', 'اٹھاون', 'انسٹھ',
  'ساٹھ', 'اکسٹھ', 'باسٹھ', 'تریسٹھ', 'چونسٹھ', 'پینسٹھ', 'چھیاسٹھ', 'سڑسٹھ', 'اڑسٹھ', 'انہتر',
  'ستر', 'اکہتر', 'بہتر', 'تہتر', 'چوہتر', 'پچھتر', 'چھہتر', 'ستتر', 'اٹھہتر', 'اناسی',
  'اسی', 'اکیاسی', 'بیاسی', 'تراسی', 'چوراسی', 'پچاسی', 'چھیاسی', 'ستاسی', 'اٹھاسی', 'نواسی',
  'نوے', 'اکانوے', 'بانوے', 'ترانوے', 'چورانوے', 'پچانوے', 'چھیانوے', 'ستانوے', 'اٹھانوے', 'ننانوے'
];

function twoDigitsEn(n) {
  if (n < 20) return EN_ONES[n];
  return EN_TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + EN_ONES[n % 10] : '');
}

function threeDigitsEn(n) {
  const h = Math.floor(n / 100);
  const rem = n % 100;
  return (h ? EN_ONES[h] + ' Hundred' + (rem ? ' ' : '') : '') + (rem ? twoDigitsEn(rem) : '');
}

function toPakistaniEnglishWords(num) {
  const n = Math.floor(num);
  if (n === 0) return 'Zero Rupees Only';
  const arab = Math.floor(n / 1000000000);
  const crore = Math.floor((n % 1000000000) / 10000000);
  const lakh = Math.floor((n % 10000000) / 100000);
  const thousand = Math.floor((n % 100000) / 1000);
  const rest = n % 1000;
  const parts = [];
  if (arab) parts.push(threeDigitsEn(arab) + ' Arab');
  if (crore) parts.push(twoDigitsEn(crore) + ' Crore');
  if (lakh) parts.push(twoDigitsEn(lakh) + ' Lakh');
  if (thousand) parts.push(twoDigitsEn(thousand) + ' Thousand');
  if (rest) parts.push(threeDigitsEn(rest));
  return parts.join(' ') + ' Rupees Only';
}

function toUrduWords(num) {
  const n = Math.floor(num);
  if (n === 0) return 'صفر روپے فقط';
  const arab = Math.floor(n / 1000000000);
  const crore = Math.floor((n % 1000000000) / 10000000);
  const lakh = Math.floor((n % 10000000) / 100000);
  const thousand = Math.floor((n % 100000) / 1000);
  const hundred = Math.floor((n % 1000) / 100);
  const rem = n % 100;
  const parts = [];
  if (arab) parts.push((arab < 100 ? UR_NUMS[arab] : arab) + ' ارب');
  if (crore) parts.push(UR_NUMS[crore] + ' کروڑ');
  if (lakh) parts.push(UR_NUMS[lakh] + ' لاکھ');
  if (thousand) parts.push(UR_NUMS[thousand] + ' ہزار');
  if (hundred) parts.push(UR_NUMS[hundred] + ' سو');
  if (rem) parts.push(UR_NUMS[rem]);
  return parts.join(' ') + ' روپے فقط';
}

/**
 * Converts PKR numbers into English (Pakistani Lakh/Crore) & Urdu Nastaliq words for cheques & deeds.
 */
function convertAmountInWords({ amount = 2575000 }) {
  const safe = Math.min(99999999999, Math.floor(toNonNegativeNumber(amount, 0)));
  return {
    amount: safe,
    englishPakistani: toPakistaniEnglishWords(safe),
    urduWords: toUrduWords(safe)
  };
}

/**
 * Calculates Sunni (Hanafi) Islamic Inheritance (Wirasat) distribution for core primary heirs
 * (Spouse, Father, Mother, Sons, Daughters) after funeral & debt deductions.
 */
function calculateWirasat({
  netEstate = 10000000,
  deceasedGender = 'male', // 'male' (leaves wives) | 'female' (leaves husband)
  spousesCount = 1, // 0-4 wives if male, 0-1 husband if female
  hasFather = true,
  hasMother = true,
  sons = 2,
  daughters = 1
}) {
  const estate = toNonNegativeNumber(netEstate, 0);
  const nSons = Math.max(0, Math.floor(Number(sons) || 0));
  const nDaughters = Math.max(0, Math.floor(Number(daughters) || 0));
  const hasChildren = nSons + nDaughters > 0;
  const nSpouses =
    deceasedGender === 'male'
      ? Math.min(4, Math.max(0, Math.floor(Number(spousesCount) || 0)))
      : Math.min(1, Math.max(0, Math.floor(Number(spousesCount) || 0)));

  const shares = [];
  let fixedTotal = 0;

  // Spouse fixed share
  if (nSpouses > 0) {
    const spouseShare =
      deceasedGender === 'male'
        ? hasChildren ? 1 / 8 : 1 / 4
        : hasChildren ? 1 / 4 : 1 / 2;
    shares.push({
      heir: deceasedGender === 'male' ? (nSpouses > 1 ? `Wives (${nSpouses} equal)` : 'Wife') : 'Husband',
      heirUr: deceasedGender === 'male' ? (nSpouses > 1 ? `بیویاں (${nSpouses})` : 'بیوی') : 'شوہر',
      count: nSpouses,
      fraction: deceasedGender === 'male' ? (hasChildren ? '1/8' : '1/4') : (hasChildren ? '1/4' : '1/2'),
      shareRatio: spouseShare
    });
    fixedTotal += spouseShare;
  }

  // Mother fixed share
  if (hasMother) {
    const motherShare = hasChildren ? 1 / 6 : 1 / 3;
    shares.push({
      heir: 'Mother',
      heirUr: 'والدہ',
      count: 1,
      fraction: hasChildren ? '1/6' : '1/3',
      shareRatio: motherShare
    });
    fixedTotal += motherShare;
  }

  // Father fixed share (when children exist; otherwise takes residue)
  let fatherFixed = 0;
  if (hasFather && hasChildren) {
    fatherFixed = 1 / 6;
    shares.push({
      heir: 'Father',
      heirUr: 'والد',
      count: 1,
      fraction: '1/6',
      shareRatio: fatherFixed
    });
    fixedTotal += fatherFixed;
  }

  // Daughters without sons take fixed share (1/2 for 1, 2/3 for 2+)
  if (nSons === 0 && nDaughters > 0) {
    const dShare = nDaughters === 1 ? 1 / 2 : 2 / 3;
    shares.push({
      heir: nDaughters === 1 ? 'Daughter' : `Daughters (${nDaughters})`,
      heirUr: nDaughters === 1 ? 'بیٹی' : `بیٹیاں (${nDaughters})`,
      count: nDaughters,
      fraction: nDaughters === 1 ? '1/2' : '2/3',
      shareRatio: dShare
    });
    fixedTotal += dShare;
  }

  // Residue (Asabah) or Awl (proportional adjustment if fixedTotal > 1)
  if (fixedTotal > 1) {
    // Awl proportional scaling
    shares.forEach((s) => { s.shareRatio = s.shareRatio / fixedTotal; });
  } else {
    const residue = Math.max(0, 1 - fixedTotal);
    if (residue > 0.0001) {
      if (nSons > 0) {
        const totalUnits = nSons * 2 + nDaughters;
        shares.push({
          heir: nSons === 1 ? 'Son (Residuary 2:1)' : `Sons (${nSons}, Residuary 2:1)`,
          heirUr: nSons === 1 ? 'بیٹا (عصبہ)' : `بیٹے (${nSons}، عصبہ)`,
          count: nSons,
          fraction: 'Residue',
          shareRatio: residue * ((nSons * 2) / totalUnits)
        });
        if (nDaughters > 0) {
          shares.push({
            heir: nDaughters === 1 ? 'Daughter (Residuary 2:1)' : `Daughters (${nDaughters}, Residuary 2:1)`,
            heirUr: nDaughters === 1 ? 'بیٹی (عصبہ)' : `بیٹیاں (${nDaughters}، عصبہ)`,
            count: nDaughters,
            fraction: 'Residue',
            shareRatio: residue * (nDaughters / totalUnits)
          });
        }
      } else if (hasFather) {
        const existingFather = shares.find((s) => s.heir === 'Father');
        if (existingFather) {
          existingFather.shareRatio += residue;
          existingFather.fraction = '1/6 + Residue';
        } else {
          shares.push({
            heir: 'Father (Residuary)',
            heirUr: 'والد (عصبہ)',
            count: 1,
            fraction: 'Residue',
            shareRatio: residue
          });
        }
      } else if (shares.length > 0) {
        // Radd (return remainder to blood heirs proportionally)
        const bloodHeirs = shares.filter((s) => s.heir !== 'Wife' && !s.heir.startsWith('Wives') && s.heir !== 'Husband');
        const bloodSum = bloodHeirs.reduce((sum, h) => sum + h.shareRatio, 0);
        if (bloodSum > 0) {
          bloodHeirs.forEach((h) => { h.shareRatio += residue * (h.shareRatio / bloodSum); });
        }
      }
    }
  }

  const distribution = shares.map((s) => {
    const totalAmount = estate * s.shareRatio;
    return {
      ...s,
      percent: roundDecimals(s.shareRatio * 100, 2),
      totalAmount: roundPkr(totalAmount),
      perHeirAmount: roundPkr(totalAmount / s.count)
    };
  });

  return {
    netEstate: roundPkr(estate),
    distribution,
    awlApplied: fixedTotal > 1
  };
}

/**
 * Calculates Pakistan Civil Court Fee (Court Fees Act 1870 — Punjab/ICT/Sindh ad valorem 7.5% capped).
 */
function calculateCourtFee(
  { suitValuation = 500000, province = 'punjab' },
  rules = DEFAULT_GROUP_D_RULES
) {
  const val = toNonNegativeNumber(suitValuation, 0);
  const cfg = rules.courtFee[province] || rules.courtFee.punjab;

  if (val <= cfg.exemptUpTo) {
    return {
      provinceLabel: cfg.label,
      suitValuation: roundPkr(val),
      courtFee: 0,
      isExempt: true,
      capApplied: false,
      note: `Suits valued up to Rs. ${cfg.exemptUpTo.toLocaleString('en-PK')} are exempt from ad valorem court fee.`
    };
  }

  const rawFee = val * cfg.adValoremRate;
  const capped = rawFee > cfg.maxCap;
  const finalFee = Math.min(rawFee, cfg.maxCap);

  return {
    provinceLabel: cfg.label,
    suitValuation: roundPkr(val),
    courtFee: roundPkr(finalFee),
    isExempt: false,
    capApplied: capped,
    note: capped
      ? `Statutory maximum cap of Rs. ${cfg.maxCap.toLocaleString('en-PK')} applied (7.5% ad valorem).`
      : 'Computed at 7.5% ad valorem under Court Fees Act, 1870.'
  };
}

/**
 * Calculates Zakat (2.5%) against Pakistan Silver (52.5 tola) or Gold (7.5 tola) Nisab.
 */
function calculateZakat(
  {
    cashAndBank = 500000,
    goldTola = 3,
    goldPricePerTola = 280000,
    silverTola = 0,
    silverPricePerTola = 3400,
    investmentsAndInventory = 0,
    deductibleLiabilities = 100000,
    nisabStandard = 'silver' // 'silver' (52.5 tola — recommended for mixed wealth) | 'gold' (7.5 tola)
  },
  rules = DEFAULT_GROUP_D_RULES
) {
  const cash = toNonNegativeNumber(cashAndBank, 0);
  const goldVal = toNonNegativeNumber(goldTola, 0) * toNonNegativeNumber(goldPricePerTola, rules.zakat.defaultGoldPerTolaPkr);
  const silverVal = toNonNegativeNumber(silverTola, 0) * toNonNegativeNumber(silverPricePerTola, rules.zakat.defaultSilverPerTolaPkr);
  const inv = toNonNegativeNumber(investmentsAndInventory, 0);
  const debt = toNonNegativeNumber(deductibleLiabilities, 0);

  const totalAssets = cash + goldVal + silverVal + inv;
  const netZakatableWealth = Math.max(0, totalAssets - debt);

  const nisabValue =
    nisabStandard === 'gold'
      ? rules.zakat.goldNisabTola * toNonNegativeNumber(goldPricePerTola, rules.zakat.defaultGoldPerTolaPkr)
      : rules.zakat.silverNisabTola * toNonNegativeNumber(silverPricePerTola, rules.zakat.defaultSilverPerTolaPkr);

  const isLiable = netZakatableWealth >= nisabValue;
  const zakatPayable = isLiable ? netZakatableWealth * rules.zakat.rate : 0;

  return {
    totalAssets: roundPkr(totalAssets),
    deductibleLiabilities: roundPkr(debt),
    netZakatableWealth: roundPkr(netZakatableWealth),
    nisabStandard,
    nisabThreshold: roundPkr(nisabValue),
    isLiable,
    zakatPayable: roundPkr(zakatPayable)
  };
}

// --- engines\utility-bills.js ---
const DEFAULT_UTILITY_BILLS_RULES = {
  discos: [
    'LESCO (Lahore)', 'IESCO (Islamabad)', 'MEPCO (Multan)', 'GEPCO (Gujranwala)',
    'FESCO (Faisalabad)', 'PESCO (Peshawar)', 'HESCO (Hyderabad)', 'SEPCO (Sukkur)',
    'QESCO (Quetta)', 'HAZECO (Hazara)', 'TESCO (Tribal)', 'K-Electric (Karachi)'
  ],
  domesticElectricity: {
    defaultFpa: 2.86,
    defaultQta: 1.1948,
    fcUnprotected: 3.23,
    fcProtected: 0.43,
    dutyRate: 0.015,
    gstRate: 0.18,
    nonFiler235Threshold: 25000,
    nonFiler235Rate: 0.075,
    lifelineRates: { upto50: 3.95, '51to100': 7.74 },
    protectedSlabs: [
      { max: 100, rate: 10.54, fixedPerKw: 200 },
      { max: 200, rate: 13.01, fixedPerKw: 300 }
    ],
    unprotectedSlabs: [
      { max: 100, rate: 22.44, fixedPerKw: 200 },
      { max: 200, rate: 28.91, fixedPerKw: 300 },
      { max: 300, rate: 33.10, fixedPerKw: 375 },
      { max: 400, rate: 37.99, fixedPerKw: 400 },
      { max: 500, rate: 40.20, fixedPerKw: 500 },
      { max: 600, rate: 41.62, fixedPerKw: 600 },
      { max: 700, rate: 42.76, fixedPerKw: 675 },
      { max: null, rate: 47.69, fixedPerKw: 675 }
    ]
  },
  commercialElectricity: {
    under5kwRate: 37.44,
    under5kwFixed: 1000,
    over5kwSingleRate: 39.76,
    over5kwPeakRate: 43.82,
    over5kwOffPeakRate: 35.15,
    over5kwFixedPerKw: 1250,
    furtherTaxRate: 0.04,
    fcRate: 3.23,
    gstRate: 0.18
  },
  gasOgra: {
    defaultGcv: 942,
    meterRent30Days: 40,
    gstRate: 0.18,
    protectedFixed30Days: 600,
    nonProtectedFixedLow: 1500,
    nonProtectedFixedHigh: 3000,
    protectedSlabs: [
      { maxHm3: 0.25, ratePerMmbtu: 200 },
      { maxHm3: 0.50, ratePerMmbtu: 250 },
      { maxHm3: 0.60, ratePerMmbtu: 300 },
      { maxHm3: 0.90, ratePerMmbtu: 350 }
    ],
    nonProtectedSlabs: [
      { maxHm3: 0.25, ratePerMmbtu: 500 },
      { maxHm3: 0.60, ratePerMmbtu: 850 },
      { maxHm3: 1.00, ratePerMmbtu: 1250 },
      { maxHm3: 1.50, ratePerMmbtu: 1450 },
      { maxHm3: 2.00, ratePerMmbtu: 1900 },
      { maxHm3: 3.00, ratePerMmbtu: 3300 },
      { maxHm3: 4.00, ratePerMmbtu: 3800 },
      { maxHm3: null, ratePerMmbtu: 4200 }
    ]
  },
  solar: {
    peakImportRate: 46.85,
    offPeakImportRate: 34.53,
    fixedPerHalfKw: 675,
    defaultNetBillingBuyback: 10,
    defaultNetMeteringBuyback: 26
  }
};

function computeSection235ForMonth(billBeforeTax, connectionType, isFiler) {
  const bill = toNonNegativeNumber(billBeforeTax, 0);
  if (connectionType === 'domestic') {
    if (isFiler || bill < 25000) return 0;
    return bill * 0.075;
  }
  if (bill <= 500) return 0;
  if (bill <= 20000) return bill * 0.10;
  // Commercial: Rs. 1,950 + 12% above Rs. 20,000; Industrial: Rs. 1,950 + 5% above Rs. 20,000
  const excessRate = connectionType === 'industrial' ? 0.05 : 0.12;
  return 1950 + (bill - 20000) * excessRate;
}

/**
 * 1. Calculates Section 235 Annual Electricity Bill Income Tax Certificate (12-Month Schedule)
 * and determines Minimum vs Adjustable status under Section 235(4).
 */
function calculateElectricityTaxCert({
  taxYear = '2026-27',
  connectionType = 'commercial', // 'domestic' | 'commercial' | 'industrial'
  consumerType = 'individual_aop', // 'individual_aop' | 'company'
  monthlyBillBeforeTax = 45000,
  isFiler = true,
  disco = 'LESCO (Lahore)'
}) {
  const bill = toNonNegativeNumber(monthlyBillBeforeTax, 0);
  const monthlySec235 = computeSection235ForMonth(bill, connectionType, isFiler);
  const annualSec235 = monthlySec235 * 12;

  let taxNature = 'Adjustable';
  if (connectionType === 'domestic' && monthlySec235 === 0) {
    taxNature = 'Exempt (ATL Filer or bill below Rs. 25,000)';
  } else if (consumerType === 'company') {
    taxNature = '100% Adjustable (Company — Sec 235(4))';
  } else if (connectionType !== 'domestic' && bill <= 30000) {
    taxNature = 'Minimum Tax (Non-refundable — Individual/AOP bill <= Rs. 30,000/mo)';
  } else {
    taxNature = 'Adjustable Tax Credit (Individual/AOP bill > Rs. 30,000/mo)';
  }

  return {
    taxYear,
    disco,
    connectionType,
    consumerType,
    isFiler,
    monthlyBillBeforeTax: roundPkr(bill),
    monthlySec235Tax: roundPkr(monthlySec235),
    annualSec235Tax: roundPkr(annualSec235),
    taxNature
  };
}

/**
 * 2. Calculates Pakistan Domestic Electricity Bill (NEPRA National Uniform Tariff — All 12 DISCOs).
 */
function calculateDomesticElectricityBill(
  {
    disco = 'LESCO (Lahore)',
    units = 350,
    consumerCategory = 'unprotected', // 'unprotected' | 'protected' | 'lifeline'
    sanctionedLoadKw = 2,
    fpaPerUnit = 2.86,
    qtaPerUnit = 1.1948,
    includeFcSurcharge = true,
    includeDuty = true,
    isFiler = true
  },
  rules = DEFAULT_UTILITY_BILLS_RULES
) {
  const r = rules.domesticElectricity;
  const kwh = toNonNegativeNumber(units, 0);
  const load = Math.max(1, toNonNegativeNumber(sanctionedLoadKw, 2));
  const fpaRate = Number(fpaPerUnit) || 0;
  const qtaRate = Number(qtaPerUnit) || 0;

  let energyCost = 0;
  let fixedCharges = 0;
  let fcRate = 0;

  if (consumerCategory === 'lifeline' && kwh <= 100) {
    energyCost = kwh <= 50 ? kwh * r.lifelineRates.upto50 : kwh * r.lifelineRates['51to100'];
    fixedCharges = 0;
    fcRate = 0;
  } else if (consumerCategory === 'protected' && kwh <= 200) {
    // Protected gets 1-slab benefit: first 100 @ 10.54, remainder @ 13.01
    if (kwh <= 100) {
      energyCost = kwh * r.protectedSlabs[0].rate;
      fixedCharges = load * r.protectedSlabs[0].fixedPerKw;
    } else {
      energyCost = 100 * r.protectedSlabs[0].rate + (kwh - 100) * r.protectedSlabs[1].rate;
      fixedCharges = load * r.protectedSlabs[1].fixedPerKw;
    }
    fcRate = includeFcSurcharge ? r.fcProtected : 0;
  } else {
    const slab =
      r.unprotectedSlabs.find((s) => s.max === null || kwh <= s.max) ||
      r.unprotectedSlabs[r.unprotectedSlabs.length - 1];
    energyCost = kwh * slab.rate;
    fixedCharges = load * slab.fixedPerKw;
    fcRate = includeFcSurcharge ? r.fcUnprotected : 0;
  }

  const fcSurcharge = kwh * fcRate;
  const qtaAmount = kwh * qtaRate;
  const fpaAmount = kwh * fpaRate;
  const electricitySubtotal = energyCost + fcSurcharge + qtaAmount + fixedCharges + fpaAmount;

  const dutyOnEnergy = includeDuty ? (energyCost + qtaAmount) * r.dutyRate : 0;
  const dutyOnFpa = includeDuty ? fpaAmount * r.dutyRate : 0;
  const totalDuty = dutyOnEnergy + dutyOnFpa;

  const gstOnEnergy = (energyCost + fcSurcharge + qtaAmount + fixedCharges + dutyOnEnergy) * r.gstRate;
  const gstOnFpa = (fpaAmount + dutyOnFpa) * r.gstRate;
  const totalGst = gstOnEnergy + gstOnFpa;

  const billBeforeIncomeTax = electricitySubtotal + totalDuty + totalGst;
  const incomeTaxSec235 =
    !isFiler && billBeforeIncomeTax >= r.nonFiler235Threshold
      ? billBeforeIncomeTax * r.nonFiler235Rate
      : 0;

  const totalGovernmentCharges = totalDuty + totalGst + incomeTaxSec235;
  const totalPayable = billBeforeIncomeTax + incomeTaxSec235;
  const avgPerUnit = kwh > 0 ? totalPayable / kwh : 0;
  const lpsBase = energyCost + fcSurcharge + qtaAmount + fixedCharges;

  return {
    disco,
    units: kwh,
    consumerCategory,
    energyCost: roundPkr(energyCost),
    fcSurcharge: roundPkr(fcSurcharge),
    qtaAmount: roundPkr(qtaAmount),
    fixedCharges: roundPkr(fixedCharges),
    fpaAmount: roundPkr(fpaAmount),
    electricitySubtotal: roundPkr(electricitySubtotal),
    electricityDuty: roundPkr(totalDuty),
    salesTaxGst: roundPkr(totalGst),
    incomeTaxSec235: roundPkr(incomeTaxSec235),
    totalGovernmentCharges: roundPkr(totalGovernmentCharges),
    totalPayable: roundPkr(totalPayable),
    averagePerUnit: roundDecimals(avgPerUnit, 2),
    lateSurcharge5Pct: roundPkr(lpsBase * 0.05),
    lateSurcharge10Pct: roundPkr(lpsBase * 0.10)
  };
}

/**
 * 3. Calculates Commercial Electricity Bill (A-2 Tariff + 4% Further Tax + Mandatory Sec 235 Income Tax).
 */
function calculateCommercialElectricityBill(
  {
    disco = 'LESCO (Lahore)',
    sanctionedLoadKw = 4,
    units = 600,
    offPeakUnits = 0,
    isPeakOffPeakMeter = false,
    isRegisteredForGst = false,
    fpaPerUnit = 2.86,
    qtaPerUnit = 1.1948,
    includeDuty = false
  },
  rules = DEFAULT_UTILITY_BILLS_RULES
) {
  const c = rules.commercialElectricity;
  const load = Math.max(1, toNonNegativeNumber(sanctionedLoadKw, 4));
  const peakOrSingleUnits = toNonNegativeNumber(units, 0);
  const offPeak = isPeakOffPeakMeter && load >= 5 ? toNonNegativeNumber(offPeakUnits, 0) : 0;
  const totalUnits = peakOrSingleUnits + offPeak;

  let energyCost = 0;
  let fixedCharges = 0;

  if (load < 5) {
    energyCost = totalUnits * c.under5kwRate;
    fixedCharges = c.under5kwFixed;
  } else {
    fixedCharges = load * 0.25 * c.over5kwFixedPerKw; // minimum 25% of sanctioned load
    energyCost = isPeakOffPeakMeter
      ? peakOrSingleUnits * c.over5kwPeakRate + offPeak * c.over5kwOffPeakRate
      : totalUnits * c.over5kwSingleRate;
  }

  const fcSurcharge = totalUnits * c.fcRate;
  const qtaAmount = totalUnits * (Number(qtaPerUnit) || 0);
  const fpaAmount = totalUnits * (Number(fpaPerUnit) || 0);
  const electricitySubtotal = energyCost + fixedCharges + fcSurcharge + qtaAmount + fpaAmount;

  const duty = includeDuty ? (energyCost + qtaAmount + fpaAmount) * 0.015 : 0;
  const gstBase = electricitySubtotal + duty;
  const salesTaxGst = gstBase * c.gstRate;
  const furtherTax4Pct = !isRegisteredForGst ? gstBase * c.furtherTaxRate : 0;

  const billBefore235 = electricitySubtotal + duty + salesTaxGst + furtherTax4Pct;
  const incomeTaxSec235 = computeSection235ForMonth(billBefore235, 'commercial', true);
  const totalPayable = billBefore235 + incomeTaxSec235;

  return {
    disco,
    totalUnits,
    tariffTier: load < 5 ? 'A-2(a) Below 5 kW' : 'A-2(b/c) 5 kW & Above',
    energyCost: roundPkr(energyCost),
    fixedCharges: roundPkr(fixedCharges),
    adjustmentsAndFc: roundPkr(fcSurcharge + qtaAmount + fpaAmount),
    salesTaxGst: roundPkr(salesTaxGst),
    furtherTax4Pct: roundPkr(furtherTax4Pct),
    incomeTaxSec235: roundPkr(incomeTaxSec235),
    totalPayable: roundPkr(totalPayable),
    averagePerUnit: totalUnits > 0 ? roundDecimals(totalPayable / totalUnits, 2) : 0
  };
}

/**
 * 4. Calculates Pakistan Domestic Gas Bill (SNGPL / SSGC — OGRA Slabs, Pro-Rata Fixed Charges & 18% GST).
 */
function calculateGasBill(
  {
    company = 'SNGPL',
    hm3 = 1.2,
    consumerType = 'non_protected', // 'non_protected' | 'protected'
    gcv = 942,
    billingDays = 30
  },
  rules = DEFAULT_UTILITY_BILLS_RULES
) {
  const g = rules.gasOgra;
  const vol = toNonNegativeNumber(hm3, 0);
  const gcvVal = toNonNegativeNumber(gcv, g.defaultGcv);
  const days = Math.max(1, toNonNegativeNumber(billingDays, 30));
  const dayFactor = days / 30;

  // Formula: MMBTU = (hm3 * 100 / 28.17385) * GCV / 1000
  const mmbtu = ((vol * 100) / 28.17385) * (gcvVal / 1000);

  let gasCharges = 0;
  let fixedCharges = 0;
  let appliedRate = 0;

  if (consumerType === 'protected' && vol <= 0.9 * dayFactor) {
    const slabs = g.protectedSlabs;
    const matched = slabs.find((s) => vol <= s.maxHm3 * dayFactor) || slabs[slabs.length - 1];
    appliedRate = matched.ratePerMmbtu;
    gasCharges = mmbtu * appliedRate;
    fixedCharges = g.protectedFixed30Days * dayFactor;
  } else {
    const slabs = g.nonProtectedSlabs;
    const matched = slabs.find((s) => s.maxHm3 === null || vol <= s.maxHm3 * dayFactor) || slabs[slabs.length - 1];
    appliedRate = matched.ratePerMmbtu;
    gasCharges = mmbtu * appliedRate;
    fixedCharges = (vol <= 1.5 * dayFactor ? g.nonProtectedFixedLow : g.nonProtectedFixedHigh) * dayFactor;
  }

  const meterRent = g.meterRent30Days * dayFactor;
  const subtotal = gasCharges + fixedCharges + meterRent;
  const gst = subtotal * g.gstRate;
  const exactTotal = subtotal + gst;
  const payableWithinDueDate = Math.round(exactTotal / 10) * 10;

  return {
    company,
    hm3: roundDecimals(vol, 3),
    mmbtu: roundDecimals(mmbtu, 4),
    appliedRatePerMmbtu: appliedRate,
    gasCharges: roundPkr(gasCharges),
    fixedCharges: roundPkr(fixedCharges),
    meterRent: roundPkr(meterRent),
    gst: roundPkr(gst),
    totalPayable: payableWithinDueDate,
    afterDueDate: roundPkr(payableWithinDueDate * 1.10)
  };
}

/**
 * 5. Calculates Solar Net Billing (Feb 2026 NEPRA Prosumer Regs) vs Legacy Net Metering (S.R.O. 547(I)/2026).
 */
function calculateSolarNetMetering(
  {
    regime = 'net_billing', // 'net_billing' | 'net_metering'
    peakImported = 120,
    offPeakImported = 380,
    exportedUnits = 600,
    sanctionedLoadKw = 10,
    buybackRate = 10,
    systemCostPkr = 1400000
  },
  rules = DEFAULT_UTILITY_BILLS_RULES
) {
  const s = rules.solar;
  const peak = toNonNegativeNumber(peakImported, 0);
  const offPeak = toNonNegativeNumber(offPeakImported, 0);
  const exp = toNonNegativeNumber(exportedUnits, 0);
  const load = Math.max(1, toNonNegativeNumber(sanctionedLoadKw, 10));
  const bb = toNonNegativeNumber(buybackRate, regime === 'net_billing' ? s.defaultNetBillingBuyback : s.defaultNetMeteringBuyback);
  const sysCost = toNonNegativeNumber(systemCostPkr, 0);

  const fixedCharges = s.fixedPerHalfKw * (load * 0.5);
  const nonSolarBill = peak * s.peakImportRate + offPeak * s.offPeakImportRate + fixedCharges;

  let netBill = 0;
  let exportCredit = 0;

  if (regime === 'net_billing') {
    exportCredit = exp * bb;
    netBill = peak * s.peakImportRate + offPeak * s.offPeakImportRate + fixedCharges - exportCredit;
  } else {
    // Net metering: exports offset off-peak first, then peak; remaining surplus credited at buyback
    const offPeakRem = Math.max(0, offPeak - exp);
    const expAfterOffPeak = Math.max(0, exp - offPeak);
    const peakRem = Math.max(0, peak - expAfterOffPeak);
    const surplusUnits = Math.max(0, expAfterOffPeak - peak);
    exportCredit = surplusUnits * bb;
    netBill = peakRem * s.peakImportRate + offPeakRem * s.offPeakImportRate + fixedCharges - exportCredit;
  }

  const monthlySavings = nonSolarBill - netBill;
  const paybackYears = monthlySavings > 0 && sysCost > 0 ? sysCost / (monthlySavings * 12) : 0;

  return {
    regime,
    nonSolarMonthlyCost: roundPkr(nonSolarBill),
    fixedCharges: roundPkr(fixedCharges),
    exportCredit: roundPkr(exportCredit),
    netMonthlyBill: roundPkr(netBill), // negative = credit carried forward
    monthlySavings: roundPkr(monthlySavings),
    estimatedPaybackYears: roundDecimals(paybackYears, 1)
  };
}

// --- engines\property-construction.js ---
const DEFAULT_PROPERTY_CONSTRUCTION_RULES = {
  societyPlotPresets: [
    { id: '3m', label: '3 Marla (225 sq ft)', marla: 3, dim: '20 × 33.75 ft', plotSqFt: 675, typicalDoubleCoveredSqFt: 1200 },
    { id: '5m', label: '5 Marla (DHA / LDA)', marla: 5, dim: '25 × 45 ft', plotSqFt: 1125, typicalDoubleCoveredSqFt: 1950 },
    { id: '7m', label: '7 Marla', marla: 7, dim: '30 × 52.5 ft', plotSqFt: 1575, typicalDoubleCoveredSqFt: 2550 },
    { id: '10m', label: '10 Marla (DHA / LDA)', marla: 10, dim: '35 × 65 ft', plotSqFt: 2250, typicalDoubleCoveredSqFt: 3300 },
    { id: '1k', label: '1 Kanal (DHA / LDA)', marla: 20, dim: '50 × 90 ft', plotSqFt: 4500, typicalDoubleCoveredSqFt: 5200 },
    { id: '2k', label: '2 Kanal (DHA / LDA)', marla: 40, dim: '75 × 120 ft', plotSqFt: 9000, typicalDoubleCoveredSqFt: 8500 }
  ],
  constructionRatesPerSqFt: {
    grey_standard: { label: 'Grey Structure (Standard)', rate: 3200, type: 'grey' },
    grey_premium: { label: 'Grey Structure (A+ / DHA Spec)', rate: 3900, type: 'grey' },
    turnkey_standard: { label: 'Complete Turnkey (Standard)', rate: 6800, type: 'turnkey' },
    turnkey_aclass: { label: 'Complete Turnkey (A-Class)', rate: 8200, type: 'turnkey' },
    turnkey_luxury: { label: 'Complete Turnkey (Luxury / Imported)', rate: 10200, type: 'turnkey' }
  },
  materialPer1000SqFt: { bricks: 27000, cementBags: 320, steelTons: 1.9, sandCft: 1800, crushCft: 1100 },
  wallBricksPerSqFt: { '4.5': 4.5, '9': 9.0, '13.5': 13.5 }
};

/**
 * Calculates Regular or Irregular 4-Sided Plot Area in Sq Ft, Marla (225/250/272.25), Kanal, and Gaz.
 */
function calculatePlotArea({
  frontFt = 25,
  backFt = 25,
  leftFt = 45,
  rightFt = 45,
  marlaStandard = 225
}) {
  const f = toNonNegativeNumber(frontFt, 0);
  const b = toNonNegativeNumber(backFt, 0);
  const l = toNonNegativeNumber(leftFt, 0);
  const r = toNonNegativeNumber(rightFt, 0);
  const mStd = Number(marlaStandard) || 225;

  const avgWidth = (f + b) / 2;
  const avgLength = (l + r) / 2;
  const sqFt = avgWidth * avgLength;

  return {
    sqFt: roundDecimals(sqFt, 2),
    marlaStandard: mStd,
    marla: roundDecimals(sqFt / mStd, 3),
    kanal: roundDecimals(sqFt / (mStd * 20), 4),
    gaz: roundDecimals(sqFt / 9, 2),
    sqMeters: roundDecimals(sqFt / 10.7639104, 2),
    isIrregular: f !== b || l !== r
  };
}

/**
 * Calculates Pakistan House Construction Cost (Grey Structure or Complete Turnkey)
 * with itemized material quantities (bricks, cement bags, steel tons, sand, crush).
 */
function calculateHouseConstruction(
  {
    coveredAreaSqFt = 1950,
    qualityId = 'turnkey_aclass',
    customRatePerSqFt = 0,
    includeBasement = false,
    basementSqFt = 0
  },
  rules = DEFAULT_PROPERTY_CONSTRUCTION_RULES
) {
  const area = toNonNegativeNumber(coveredAreaSqFt, 0);
  const baseArea = includeBasement ? toNonNegativeNumber(basementSqFt, 0) : 0;
  const q = rules.constructionRatesPerSqFt[qualityId] || rules.constructionRatesPerSqFt.turnkey_aclass;
  const rate = customRatePerSqFt > 0 ? toNonNegativeNumber(customRatePerSqFt, q.rate) : q.rate;

  const mainCost = area * rate;
  // Basements run ~28% higher per sq ft due to excavation, retaining walls & waterproofing
  const basementCost = baseArea * (rate * 1.28);
  const totalCost = mainCost + basementCost;
  const totalArea = area + baseArea;
  const kFactor = totalArea / 1000;
  const m = rules.materialPer1000SqFt;

  return {
    qualityLabel: q.label,
    ratePerSqFt: roundPkr(rate),
    totalCoveredSqFt: roundPkr(totalArea),
    mainStructureCost: roundPkr(mainCost),
    basementCost: roundPkr(basementCost),
    totalEstimatedCost: roundPkr(totalCost),
    estimatedMaterials: {
      bricks: roundPkr(kFactor * m.bricks),
      cementBags: roundPkr(kFactor * m.cementBags),
      steelTons: roundDecimals(kFactor * m.steelTons, 2),
      sandCft: roundPkr(kFactor * m.sandCft),
      crushCft: roundPkr(kFactor * m.crushCft)
    }
  };
}

/**
 * Calculates Bricks, Cement Bags, Sand (cft) and Material Cost for 4.5", 9", or 13.5" Walls.
 */
function calculateBrickWall(
  {
    wallLengthFt = 40,
    wallHeightFt = 10,
    openingsSqFt = 35,
    thicknessInches = '9', // '4.5' | '9' | '13.5'
    pricePerBrick = 18,
    pricePerCementBag = 1450
  },
  rules = DEFAULT_PROPERTY_CONSTRUCTION_RULES
) {
  const grossArea = toNonNegativeNumber(wallLengthFt, 0) * toNonNegativeNumber(wallHeightFt, 0);
  const netArea = Math.max(0, grossArea - toNonNegativeNumber(openingsSqFt, 0));
  const bricksPerSqFt = rules.wallBricksPerSqFt[String(thicknessInches)] || 9.0;

  const totalBricks = Math.ceil(netArea * bricksPerSqFt * 1.05); // +5% wastage
  const thicknessFactor = Number(thicknessInches) / 9;
  const cementBags = Math.ceil(netArea * 0.045 * thicknessFactor);
  const sandCft = Math.ceil(netArea * 0.25 * thicknessFactor);
  const materialCost = totalBricks * toNonNegativeNumber(pricePerBrick, 18) + cementBags * toNonNegativeNumber(pricePerCementBag, 1450);

  return {
    grossAreaSqFt: roundDecimals(grossArea, 1),
    netWallAreaSqFt: roundDecimals(netArea, 1),
    thicknessInches: String(thicknessInches),
    totalBricks,
    cementBags,
    sandCft,
    estimatedMaterialCost: roundPkr(materialCost)
  };
}

// --- engines\daily-life.js ---
const DEFAULT_DAILY_LIFE_RULES = {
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
function calculateCarOnRoadAndBike({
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
function calculateMotorwayAndChallan(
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
function calculateFuelCost({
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
function calculatePassportAndLicence(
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
function calculateVisaFee(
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
function calculateGoldSilverUnits({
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

function generatePakistanIbanAndWallet(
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
function calculatePakistanInflation(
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

function convertIslamicDesiCalendar({ dateStr = '2026-12-13' }) {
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
function calculateDomicileFee(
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

  global.GLSTax = {
    toNonNegativeNumber, roundPkr, roundDecimals, formatPkr, formatPercent, computeSlabTax,
    URDU_UI_STRINGS, REFERENCE_GUIDES, RELATED_CALCULATORS,
    LINE_ICONS, PORTAL_ICON_MAP, CALCULATOR_ICON_MAP, getLineIconSvg,
    DEFAULT_SALARY_RULES, DEFAULT_BUSINESS_RULES, DEFAULT_PROPERTY_RULES,
    DEFAULT_WITHHOLDING_RULES, DEFAULT_SALES_TAX_RULES, DEFAULT_SUPER_TAX_RULES,
    DEFAULT_SECP_RULES, DEFAULT_IPO_RULES, DEFAULT_PROPERTY_CGT_RULES,
    DEFAULT_RENTAL_RULES, DEFAULT_PTA_RULES,
    DEFAULT_PHASE3_RULES, DEFAULT_GROUP_A_RULES, DEFAULT_GROUP_B_RULES,
    DEFAULT_GROUP_C_RULES, DEFAULT_GROUP_D_RULES, DEFAULT_UTILITY_BILLS_RULES,
    DEFAULT_PROPERTY_CONSTRUCTION_RULES, DEFAULT_DAILY_LIFE_RULES,
    PUNJAB_UIPT_DISTRICTS, PUNJAB_UIPT_PROPERTY_TYPES, PUNJAB_UIPT_BUILDING_TYPES, DEFAULT_PUNJAB_UIPT_RULES, PUNJAB_UIPT_DC_RATE_DIRECTORY,
    calculateSalaryTax, solveNetToGross, calculateBusinessTax, calculatePropertyTransferTax,
    calculateWithholdingTax, calculateSalesTax, calculateSuperTax, calculateFreelancerTax,
    calculateSecpFee, calculateTrademarkFee, calculatePropertyCgt, calculateRentalIncomeTax,
    calculatePtaPhoneTax,
    calculateCustomsDuty, calculateVehicleTax,
    calculateNonFilerImpact, calculateSharesCgt, calculateTaxDepreciation, calculateProfessionalTax, calculateEcommerceTax,
    calculateStampDuty, calculatePunjabUiptTax, calculateAnnualPropertyTax, convertLandUnits, calculateAttestationFees,
    calculateGratuitySettlement, calculateEobiAndOvertime, calculateGovtPension,
    convertAmountInWords, calculateWirasat, calculateCourtFee, calculateZakat,
    calculateElectricityTaxCert, calculateDomesticElectricityBill, calculateCommercialElectricityBill,
    calculateGasBill, calculateSolarNetMetering,
    calculatePlotArea, calculateHouseConstruction, calculateBrickWall,
    calculateCarOnRoadAndBike, calculateMotorwayAndChallan, calculateFuelCost,
    calculatePassportAndLicence, calculateVisaFee, calculateGoldSilverUnits,
    generatePakistanIbanAndWallet, calculatePakistanInflation, convertIslamicDesiCalendar,
    calculateDomicileFee
  };
})(window);
