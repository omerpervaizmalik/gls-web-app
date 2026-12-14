import Link from 'next/link';
import contentDB from '@/data/contentDb';
import { CheckCircle2 } from 'lucide-react';
import PageHeroBanner from '@/components/PageHeroBanner';

export const metadata = {
  title: 'Why Choose Get Legal Solution',
  description: 'Discover why businesses and individuals across Lahore and Pakistan trust Get Legal Solution for corporate, tax, and litigation matters.',
};

export default function WhyChooseUsPage() {
  const raw = contentDB?.home?.['Why Choose Us'] || '';
  const paragraphs = String(raw)
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <PageHeroBanner
        eyebrow="The GLS Advantage"
        title="Why Choose Get Legal Solution"
        subtitle="Precision legal drafting, proactive tax compliance, transparent fees, and rapid execution."
        image="/images/banners/corporate-services.jpg"
      />
      <div className="gls-glass-card p-6 sm:p-8 space-y-4">
        {paragraphs.length > 0 ? (
          paragraphs.map((p, i) => (
            <p key={i} className="text-sm sm:text-base text-[#263649] leading-relaxed flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#0f8a5f] shrink-0 mt-1" />
              <span>{p}</span>
            </p>
          ))
        ) : (
          <p className="text-sm text-[#263649]">
            We combine deep regulatory expertise with modern digital tools to deliver fast, compliant legal and taxation solutions.
          </p>
        )}
        <div className="pt-4">
          <Link href="/contact" className="gls-opal-btn gls-opal-btn-primary">
            Book a Consultation →
          </Link>
        </div>
      </div>
    </div>
  );
}
