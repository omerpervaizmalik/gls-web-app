import Link from 'next/link';
import { Handshake } from 'lucide-react';
import PageHeroBanner from '@/components/PageHeroBanner';

export const metadata = {
  title: 'Our Strategic Partners',
  description: 'Strategic legal, corporate, audit, and tax alliances supporting Get Legal Solution clients across Pakistan.',
};

const PARTNERS = [
  'Legalist Alliance',
  'TaxPro Global',
  'IP Guardians',
  'Finance Hub',
  'Corporate Connect',
  'Gov Relations',
  'Global Reach Law',
  'Audit Masters',
];

export default function OurPartnersPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <PageHeroBanner
        eyebrow="Strategic Network"
        title="Our Strategic Partners"
        subtitle="We collaborate with leading audit, corporate, and regulatory networks to provide seamless end-to-end representation."
        image="/images/banners/corporate-services.jpg"
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PARTNERS.map((p) => (
          <div key={p} className="gls-glass-card p-6 text-center space-y-2">
            <Handshake className="w-8 h-8 text-[#c6922d] mx-auto" />
            <div className="font-display font-bold text-[#0f2942]">{p}</div>
          </div>
        ))}
      </div>
      <div className="text-center">
        <Link href="/contact" className="gls-opal-btn gls-opal-btn-primary">
          Partner With Get Legal Solution →
        </Link>
      </div>
    </div>
  );
}
