import Link from 'next/link';
import contentDB from '@/data/contentDb';
import PageHeroBanner from '@/components/PageHeroBanner';

export const metadata = { title: 'Help Center & FAQs' };

export default function HelpPage() {
  const text = contentDB?.legal?.['Help Center'] || contentDB?.home?.FAQs || 'Contact Get Legal Solution at +92 301 4991700 for immediate assistance.';
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <PageHeroBanner
        eyebrow="Client Support"
        title="Help Center & FAQs"
        subtitle="Answers to common questions about corporate registrations, FBR tax filings, and legal consultations."
        image="/images/banners/law-office-consultation.jpg"
      />
      <div className="gls-glass-card p-6 sm:p-10 space-y-4">
        <div className="text-sm text-[#263649] whitespace-pre-line leading-relaxed">{text}</div>
        <div className="pt-4 flex flex-wrap gap-3">
          <Link href="/calculators" className="gls-opal-btn gls-opal-btn-primary">
            Tax &amp; Legal Calculators
          </Link>
          <Link href="/contact" className="gls-opal-btn">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
