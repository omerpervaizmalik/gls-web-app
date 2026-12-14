import { getAllCalculators } from '@/lib/catalog';

const BASE_URL = 'https://www.getlegalsolution.com';

export default function sitemap() {
  const staticRoutes = [
    '',
    '/calculators',
    '/services',
    '/other-services',
    '/blogs',
    '/relevant-laws',
    '/law-untold',
    '/documentary-requirements',
    '/about-us',
    '/attorneys',
    '/our-partners',
    '/why-choose-us',
    '/testimonials',
    '/contact',
    '/help',
    '/privacy-policy',
    '/terms',
  ];

  const now = new Date();

  const staticEntries = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === '' || route === '/calculators' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : route === '/calculators' ? 0.95 : 0.8,
  }));

  const calcEntries = getAllCalculators().map((c) => ({
    url: `${BASE_URL}${c.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  return [...staticEntries, ...calcEntries];
}
