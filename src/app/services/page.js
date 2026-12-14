import Link from 'next/link';
import contentDB from '@/data/contentDb';
import otherServicesDb from '@/data/otherServicesDb';
import { Calculator, ArrowRight, CheckCircle2 } from 'lucide-react';
import PageHeroBanner from '@/components/PageHeroBanner';

export const metadata = {
  title: 'Corporate, Tax & IP Services',
  description:
    'Expert SECP company registration, FBR income & sales tax filing, IPO trademark protection, PRA compliance, and corporate drafting services in Lahore, Pakistan.',
};

const SERVICE_CALCULATOR_LINKS = {
  'Company Registration': { href: '/calculators/secp-fee-calculator', label: 'SECP Registration Fee Calculator' },
  'Tax Services': { href: '/calculators/salary-tax-calculator', label: 'FBR Tax Calculators (2026–27)' },
  IPO: { href: '/calculators/trademark-fee-calculator', label: 'IPO Trademark Fee Calculator' },
  'PRA Punjab Revenue Authority': { href: '/calculators/sales-tax-calculator', label: 'Provincial Sales Tax Calculator' },
  'Drafting Services': { href: '/property/punjab-stamp-duty-calculator', label: 'Punjab e-Stamp & Agreement Calculator' },
};

export default function ServicesPage() {
  const services = contentDB?.services || {};
  const serviceEntries = Object.entries(services);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <PageHeroBanner
        eyebrow="Corporate, Taxation & IP Desk"
        title="Our Core Legal & Tax Services"
        subtitle="Complete legal, regulatory, and taxation lifecycle support for startups, SMEs, corporations, and overseas Pakistanis."
        image="/images/banners/corporate-services.jpg"
        actions={
          <>
            <Link href="/other-services" className="gls-opal-btn gls-opal-btn-gold !text-xs">
              Civil, Criminal &amp; Family Litigation →
            </Link>
            <Link href="/documentary-requirements" className="gls-opal-btn !bg-white/90 !text-[#0f2942] !text-xs">
              View Documentary Checklists
            </Link>
          </>
        }
      />

      {/* Corporate & Tax Service Sections */}
      <div className="space-y-6">
        {serviceEntries.map(([title, body]) => {
          const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
          const calcLink = SERVICE_CALCULATOR_LINKS[title];
          const paragraphs = String(body || '')
            .split(/\n{2,}/)
            .map((p) => p.trim())
            .filter(Boolean);

          return (
            <section key={title} id={slug} className="gls-glass-card p-6 sm:p-8 scroll-mt-24">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#0f2942]/10">
                <h2 className="font-display text-2xl font-bold text-[#0f2942]">{title}</h2>
                <div className="flex flex-wrap gap-2">
                  {calcLink && (
                    <Link href={calcLink.href} className="gls-opal-btn !py-2 !px-3.5 !text-xs">
                      <Calculator className="w-3.5 h-3.5 text-[#0f8a5f]" />
                      {calcLink.label}
                    </Link>
                  )}
                  <a
                    href={`https://wa.me/923014991700?text=${encodeURIComponent(`Assalam o Alaikum GLS, I need assistance with ${title}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gls-opal-btn gls-opal-btn-primary !py-2 !px-4 !text-xs"
                  >
                    Consult on WhatsApp
                  </a>
                </div>
              </div>

              <div className="mt-5 space-y-3 text-sm text-[#263649] leading-relaxed">
                {paragraphs.slice(0, 6).map((para, i) => (
                  <p key={i} className={para.length < 75 ? 'font-bold text-[#0f2942] pt-2 flex items-center gap-2' : ''}>
                    {para.length < 75 && <CheckCircle2 className="w-4 h-4 text-[#0f8a5f] shrink-0" />}
                    <span>{para}</span>
                  </p>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Litigation Link Banner */}
      <div className="gls-glass-card p-6 sm:p-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#0f2942]">
              Civil, Criminal, Family &amp; High Court Litigation
            </h2>
            <p className="text-sm text-[#4f6277] mt-1">
              Explore {Array.isArray(otherServicesDb) ? otherServicesDb.length : 6}+ specialized litigation &amp; dispute resolution practice areas.
            </p>
          </div>
          <Link href="/other-services" className="gls-opal-btn gls-opal-btn-primary shrink-0">
            Explore Litigation Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
