import { notFound } from 'next/navigation';
import CalculatorSeoHeader from '@/components/CalculatorSeoHeader';
import CalculatorPortal from '@/components/CalculatorPortal';
import {
  getCalculatorsByPrefix,
  getCalculatorByPrefixAndSlug,
  getSlugSegment,
} from '@/lib/catalog';

export function generateStaticParams() {
  return getCalculatorsByPrefix('/daily-life').map((c) => ({
    slug: getSlugSegment(c),
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const calc = getCalculatorByPrefixAndSlug('/daily-life', slug);
  if (!calc) return { title: 'Calculator Not Found' };

  return {
    title: `${calc.title} (${calc.titleUr}) — Pakistan 2026`,
    description: `Free bilingual Pakistan ${calc.title} (${calc.titleUr}) by Get Legal Solution. Official fees, statutory procedures, rate cards, and Urdu Nastaliq guide.`,
    alternates: { canonical: `https://www.getlegalsolution.com${calc.slug}` },
  };
}

export default async function DailyLifeCalculatorPage({ params }) {
  const { slug } = await params;
  const calc = getCalculatorByPrefixAndSlug('/daily-life', slug);
  if (!calc) notFound();

  return (
    <div>
      <CalculatorSeoHeader calculator={calc} />
      <CalculatorPortal initialPortal={calc.portalTab} initialCalcId={calc.id} />
    </div>
  );
}
