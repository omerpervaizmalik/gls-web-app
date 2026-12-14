import contentDB from '@/data/contentDb';
import PageHeroBanner from '@/components/PageHeroBanner';

export const metadata = { title: 'Privacy Policy' };

export default function PrivacyPolicyPage() {
  const text = contentDB?.legal?.['Privacy Policy'] || 'Get Legal Solution respects client confidentiality and protects all personal and corporate data in accordance with Pakistani legal and professional ethics standards.';
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <PageHeroBanner
        eyebrow="Client Confidentiality"
        title="Privacy Policy"
        subtitle="How Get Legal Solution safeguards your personal, corporate, and legal information."
        image="/images/banners/legal-library.jpg"
      />
      <div className="gls-glass-card p-6 sm:p-10">
        <div className="text-sm text-[#263649] whitespace-pre-line leading-relaxed">{text}</div>
      </div>
    </div>
  );
}
