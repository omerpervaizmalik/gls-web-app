import { notFound } from 'next/navigation';
import CalculatorSeoHeader from '@/components/CalculatorSeoHeader';
import CalculatorPortal from '@/components/CalculatorPortal';
import {
  getCalculatorsByPrefix,
  getCalculatorByPrefixAndSlug,
  getSlugSegment,
} from '@/lib/catalog';

export function generateStaticParams() {
  return getCalculatorsByPrefix('/bills').map((c) => ({
    slug: getSlugSegment(c),
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const calc = getCalculatorByPrefixAndSlug('/bills', slug);
  if (!calc) return { title: 'Utility Bill Calculator Not Found' };

  return {
    title: `${calc.title} (${calc.titleUr}) — Pakistan 2026`,
    description: `Free bilingual Pakistan ${calc.title} (${calc.titleUr}) by Get Legal Solution. Updated for NEPRA S.R.O. 279(I)/2026, 12 DISCOs, SNGPL/SSGC OGRA slabs, and Solar Net Billing.`,
    alternates: { canonical: `https://www.getlegalsolution.com${calc.slug}` },
  };
}

export default async function UtilityBillCalculatorPage({ params }) {
  const { slug } = await params;
  const calc = getCalculatorByPrefixAndSlug('/bills', slug);
  if (!calc) notFound();

  return (
    <div>
      <CalculatorSeoHeader calculator={calc} />
      <CalculatorPortal initialPortal={calc.portalTab} initialCalcId={calc.id} />
    </div>
  );
}
