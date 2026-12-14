import Link from 'next/link';
import contentDB from '@/data/contentDb';
import { ShieldCheck, Award, Users, Scale } from 'lucide-react';
import PageHeroBanner from '@/components/PageHeroBanner';

export const metadata = {
  title: 'About Us | Who We Are',
  description:
    'Learn about Get Legal Solution (GLS), Lahore’s corporate, taxation, intellectual property, and litigation law firm led by Omer Pervaiz Malik (CEO).',
};

export default function AboutUsPage() {
  const aboutText = contentDB?.about?.['About Us'] || '';
  const paragraphs = String(aboutText)
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <PageHeroBanner
        eyebrow="About Get Legal Solution"
        title="Trusted Corporate & Tax Counsel in Pakistan"
        subtitle="Led by Omer Pervaiz Malik (CEO), Get Legal Solution combines seasoned courtroom advocacy with modern regulatory & tax expertise."
        image="/who-we-are-bg.png"
      />

      <div className="grid md:grid-cols-4 gap-4">
        {[
          { icon: ShieldCheck, label: '1,500+ Registrations', sub: 'SECP, FBR & IPO filings' },
          { icon: Scale, label: 'Full-Spectrum Law', sub: 'Corporate, Tax & Litigation' },
          { icon: Users, label: 'Dedicated Attorneys', sub: 'Lahore High Court & Tribunals' },
          { icon: Award, label: 'Client Calculators', sub: 'Bilingual tax & legal tools' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="gls-glass-card p-5">
              <Icon className="w-7 h-7 text-[#0f8a5f] mb-2" />
              <div className="font-bold text-[#0f2942]">{item.label}</div>
              <div className="text-xs text-[#4f6277] mt-0.5">{item.sub}</div>
            </div>
          );
        })}
      </div>

      <div id="who-we-are" className="gls-glass-card p-6 sm:p-10 space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#0f2942]">Who We Are</h2>
        {paragraphs.length > 0 ? (
          paragraphs.map((p, idx) => (
            <p key={idx} className="text-sm sm:text-base text-[#263649] leading-relaxed">
              {p}
            </p>
          ))
        ) : (
          <p className="text-sm sm:text-base text-[#263649] leading-relaxed">
            Get Legal Solution (GLS) is a full-service corporate, tax, intellectual property, and litigation law firm headquartered in Lahore, Pakistan. We help entrepreneurs, corporations, and individuals navigate SECP, FBR, PRA, IPO Pakistan, and judicial proceedings with clarity and integrity.
          </p>
        )}

        <div className="pt-4 flex flex-wrap gap-3">
          <Link href="/attorneys" className="gls-opal-btn gls-opal-btn-primary">
            Meet Our Attorneys →
          </Link>
          <Link href="/services" className="gls-opal-btn">
            Explore Our Services
          </Link>
          <Link href="/calculators" className="gls-opal-btn gls-opal-btn-gold">
            Tax &amp; Legal Calculators
          </Link>
        </div>
      </div>
    </div>
  );
}
