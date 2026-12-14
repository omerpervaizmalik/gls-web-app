import { roundDecimals, roundPkr, toNonNegativeNumber } from './utils.js';

export const DEFAULT_PROPERTY_CONSTRUCTION_RULES = {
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
export function calculatePlotArea({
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
export function calculateHouseConstruction(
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
export function calculateBrickWall(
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
