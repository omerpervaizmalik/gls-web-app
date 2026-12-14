import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { getPortalTabs } from '@/lib/catalog';

export default function CalculatorSeoHeader({ calculator }) {
  const portals = getPortalTabs();
  const portal = portals.find((p) => p.id === calculator?.portalTab);

  const schema = calculator
    ? {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: `${calculator.title} — Get Legal Solution`,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Web',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'PKR' },
        url: `https://www.getlegalsolution.com${calculator.slug}`,
        provider: {
          '@type': 'LegalService',
          name: 'Get Legal Solution',
          url: 'https://www.getlegalsolution.com',
        },
      }
    : null;

  return (
    <div className="relative overflow-hidden bg-[#0a1e33] text-white border-b-2 border-[#e2b860]/70">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url('/images/banners/corporate-services.jpg')" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0a1e33]/92 via-[#0f2942]/82 to-[#0c4a3e]/75"
        aria-hidden="true"
      />
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      )}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-7">
        {/* Breadcrumbs */}
        <nav className="flex flex-wrap items-center gap-1.5 text-xs text-white/75 mb-3" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#f0ca75]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-white/40" />
          <Link href="/calculators" className="hover:text-[#f0ca75]">Calculators</Link>
          {portal && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-white/40" />
              <Link href={`/calculators?portal=${portal.id}`} className="hover:text-[#f0ca75]">
                {portal.title}
              </Link>
            </>
          )}
          {calculator && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-white/40" />
              <span className="text-[#f0ca75] font-semibold">{calculator.title}</span>
            </>
          )}
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              {calculator ? calculator.title : 'Get Legal Solution — Tax & Legal Calculators'}
            </h1>
            <p className="ur-nastaliq text-right sm:text-left text-base sm:text-lg text-[#f7dfa3] mt-1">
              {calculator
                ? calculator.titleUr
                : 'گیٹ لیگل سلوشن — پاکستان ٹیکس، پراپرٹی، بلز اور قانونی کیلکولیٹرز'}
            </p>
          </div>
          <Link
            href="/contact"
            className="gls-opal-btn gls-opal-btn-gold !py-2 !px-4 !text-xs self-start lg:self-center shrink-0"
          >
            Need Legal Advice? Consult GLS →
          </Link>
        </div>
      </div>
    </div>
  );
}
