/**
 * Embedded default statutory rules mirroring `data/*.json` so engines work
 * in any browser, bundler, React/Next.js app, or Node environment with zero config.
 *
 * When updating annual Finance Act rates, update `data/*.json` and sync here
 * (verified automatically by `tests/engines.test.js`).
 */

export const DEFAULT_SALARY_RULES = {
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

export const DEFAULT_BUSINESS_RULES = {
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

export const DEFAULT_PROPERTY_RULES = {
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

export const DEFAULT_WITHHOLDING_RULES = {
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

export const DEFAULT_SALES_TAX_RULES = {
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

export const DEFAULT_SUPER_TAX_RULES = {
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

export const DEFAULT_SECP_RULES = {
  nameReservation: { online: 1000, physical: 2000 },
  incorporation: {
    baseCapitalThreshold: 100000,
    incrementStep: 100000,
    incrementFee: 932,
    onlineBaseFee: 6655,
    physicalBaseFee: 12100
  }
};

export const DEFAULT_IPO_RULES = {
  forms: {
    tm55_search: { code: 'TM-55', label: 'Preliminary Trademark Search (Optional)', feePerClass: 1000, stage: 'upfront' },
    tm1_application: { code: 'TM-1', label: 'Trademark Registration Application', feePerClass: 3000, stage: 'upfront' },
    tm11_certificate: { code: 'TM-11', label: 'Registration Certificate Issuance (Post-Publication)', feePerClass: 9000, stage: 'final' }
  }
};

export const DEFAULT_PROPERTY_CGT_RULES = {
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

export const DEFAULT_RENTAL_RULES = {
  repairAllowanceRatio: 0.20,
  pagriAnnualShareRatio: 0.10,
  companyCorporateTaxRate: 0.29
};

export const DEFAULT_PTA_RULES = {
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
