import contentDB from '@/data/contentDb';
import PageHeroBanner from '@/components/PageHeroBanner';

export const metadata = { title: 'Terms of Service' };

export default function TermsPage() {
  const text = contentDB?.legal?.['Terms of Service'] || 'Information and calculators provided on getlegalsolution.com are for statutory guidance and estimation purposes. Formal legal representation requires a signed engagement letter.';
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <PageHeroBanner
        eyebrow="Legal Notice"
        title="Terms of Service"
        subtitle="Terms governing the use of Get Legal Solution’s website, statutory library, and online calculators."
        image="/images/banners/legal-library.jpg"
      />
      <div className="gls-glass-card p-6 sm:p-10">
        <div className="text-sm text-[#263649] whitespace-pre-line leading-relaxed">{text}</div>
      </div>
    </div>
  );
}
