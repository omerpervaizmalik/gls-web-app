import { notFound } from 'next/navigation';
import CalculatorSeoHeader from '@/components/CalculatorSeoHeader';
import CalculatorPortal from '@/components/CalculatorPortal';
import {
  getCalculatorsByPrefix,
  getCalculatorByPrefixAndSlug,
  getSlugSegment,
} from '@/lib/catalog';

export function generateStaticParams() {
  return getCalculatorsByPrefix('/property').map((c) => ({
    slug: getSlugSegment(c),
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const calc = getCalculatorByPrefixAndSlug('/property', slug);
  if (!calc) return { title: 'Property Calculator Not Found' };

  return {
    title: `${calc.title} (${calc.titleUr}) — Pakistan`,
    description: `Free bilingual Pakistan ${calc.title} (${calc.titleUr}) by Get Legal Solution. Includes statutory rates, DC/FBR slabs, Punjab e-Stamp rules, and Urdu guide.`,
    alternates: { canonical: `https://www.getlegalsolution.com${calc.slug}` },
  };
}

export default async function PropertyCalculatorPage({ params }) {
  const { slug } = await params;
  const calc = getCalculatorByPrefixAndSlug('/property', slug);
  if (!calc) notFound();

  return (
    <div>
      <CalculatorSeoHeader calculator={calc} />
      <CalculatorPortal initialPortal={calc.portalTab} initialCalcId={calc.id} />
    </div>
  );
}
