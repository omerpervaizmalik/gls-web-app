import CalculatorSeoHeader from '@/components/CalculatorSeoHeader';
import CalculatorPortal from '@/components/CalculatorPortal';

export const metadata = {
  title: 'Pakistan Tax, Property, Utility & Legal Calculators',
  description:
    'Bilingual (English + Urdu Nastaliq) Pakistan statutory calculators by Get Legal Solution: Salary & Business Income Tax, Property Transfer 236C/236K, Electricity & Gas Bills, Domicile Fee, SECP, IPO, and Islamic Inheritance.',
};

export default async function CalculatorsHubPage({ searchParams }) {
  const params = await searchParams;
  const portal = params?.portal || 'tax-legal';
  const calc = params?.calc || null;

  return (
    <div>
      <CalculatorSeoHeader calculator={null} />
      <CalculatorPortal initialPortal={portal} initialCalcId={calc} />
    </div>
  );
}
