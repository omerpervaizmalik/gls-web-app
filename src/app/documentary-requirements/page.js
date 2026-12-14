import Link from 'next/link';
import requirementsDB from '@/data/requirementsDb';
import { ClipboardCheck, CheckCircle2, Calculator } from 'lucide-react';
import PageHeroBanner from '@/components/PageHeroBanner';

export const metadata = {
  title: 'Documentary Requirements Checklists',
  description:
    'Complete document checklists for SECP Private Limited Company, Partnership Firm (AOP), NTN Registration, IPO Trademark, and PRA registration in Pakistan.',
};

export default function DocumentaryRequirementsPage() {
  const entries = Object.entries(requirementsDB || {});

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <PageHeroBanner
        eyebrow="Compliance Preparation Checklists"
        title="Documentary Requirements"
        subtitle="Prepare the exact documents required for SECP incorporation, FBR NTN/STRN, Partnership Firms, and IPO Pakistan filings."
        image="/images/banners/legal-library.jpg"
      />

      <div className="grid md:grid-cols-2 gap-6">
        {entries.map(([category, docs]) => (
          <div key={category} className="gls-glass-card p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 pb-3 mb-4 border-b border-[#0f2942]/10">
                <ClipboardCheck className="w-5 h-5 text-[#0f8a5f] shrink-0" />
                <h2 className="font-display text-xl font-bold text-[#0f2942]">{category}</h2>
              </div>
              <ul className="space-y-2.5">
                {(docs || []).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#263649]">
                    <CheckCircle2 className="w-4 h-4 text-[#0f8a5f] shrink-0 mt-0.5" />
                    <span dangerouslySetInnerHTML={{ __html: item }} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-[#0f2942]/10 flex flex-wrap gap-2.5">
              <a
                href={`https://wa.me/923014991700?text=${encodeURIComponent(`Assalam o Alaikum GLS, I want to start ${category} registration.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="gls-opal-btn gls-opal-btn-primary !py-2 !px-4 !text-xs"
              >
                Start Registration on WhatsApp
              </a>
              <Link href="/calculators/secp-fee-calculator" className="gls-opal-btn !py-2 !px-4 !text-xs">
                <Calculator className="w-3.5 h-3.5 text-[#0f8a5f]" /> Estimate Fees
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
