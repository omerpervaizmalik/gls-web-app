import catalog from '@calculators/CATALOG.json';

export function getCatalog() {
  return catalog;
}

export function getPortalTabs() {
  return catalog.portalTabs || [];
}

export function getAllCalculators() {
  return catalog.calculators || [];
}

export function getCalculatorById(id) {
  return getAllCalculators().find((c) => c.id === id) || null;
}

export function getCalculatorsByPrefix(prefix) {
  const norm = prefix.startsWith('/') ? prefix : `/${prefix}`;
  return getAllCalculators().filter((c) => c.slug.startsWith(`${norm}/`));
}

export function getCalculatorByPrefixAndSlug(prefix, slug) {
  const full = `${prefix.startsWith('/') ? prefix : `/${prefix}`}/${slug}`;
  return getAllCalculators().find((c) => c.slug === full) || null;
}

export function getSlugSegment(calculator) {
  const parts = calculator.slug.split('/').filter(Boolean);
  return parts[parts.length - 1];
}
