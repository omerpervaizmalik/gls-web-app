import { Scale, Briefcase, ShieldCheck } from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import PageHeroBanner from '@/components/PageHeroBanner';

export const metadata = {
  title: 'Our Attorneys',
  description:
    'Meet the corporate lawyers, FBR tax consultants, IP specialists, and High Court advocates at Get Legal Solution in Lahore, Pakistan.',
};

const ATTORNEYS = [
  {
    name: 'Omer Pervaiz Malik',
    role: 'Managing Partner & CEO',
    icon: Briefcase,
    bio: 'Over 20 years of combined firm expertise in corporate law, SECP business incorporation, tax strategy, and commercial litigation. Led the successful registration of 1,500+ businesses across Pakistan.',
    specialties: ['Corporate Law', 'SECP Registration', 'Commercial Litigation', 'Tax Strategy'],
  },
  {
    name: 'Senior Tax Counsel',
    role: 'Head of Taxation & FBR Compliance',
    icon: Scale,
    bio: 'Specialist in FBR IRIS compliance, income tax returns, sales tax/PRA registration, withholding audits, and representation before Appellate Tribunal Inland Revenue (ATIR).',
    specialties: ['Income Tax', 'Sales Tax & PRA', 'FBR Audits', 'Tax Appeals'],
  },
  {
    name: 'Intellectual Property Lead',
    role: 'Head of IP & Brand Protection',
    icon: ShieldCheck,
    bio: 'Expert in IPO Pakistan trademark filings (TM-55, TM-1, TM-11), copyright registration, industrial design protection, and anti-infringement enforcement.',
    specialties: ['Trademarks (IPO)', 'Copyrights', 'Patents & Designs', 'IP Litigation'],
  },
];

export default function AttorneysPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <PageHeroBanner
        eyebrow="Leadership & Counsel"
        title="Our Attorneys"
        subtitle="Seasoned advocates, corporate consultants, and tax specialists committed to protecting your rights and growing your enterprise."
        image="/images/banners/law-office-consultation.jpg"
      />

      <div className="grid md:grid-cols-3 gap-6">
        {ATTORNEYS.map((a) => {
          const Icon = a.icon;
          return (
            <div key={a.name} className="gls-glass-card p-6 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0f2942] to-[#0f8a5f] text-[#f0ca75] flex items-center justify-center shadow-md mb-4">
                  <Icon className="w-7 h-7" />
                </div>
                <h2 className="font-display text-xl font-bold text-[#0f2942]">{a.name}</h2>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0f8a5f] mt-1">
                  {a.role}
                </p>
                <p className="text-sm text-[#4f6277] mt-3 leading-relaxed">{a.bio}</p>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {a.specialties.map((s) => (
                    <span
                      key={s}
                      className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#eef4fa] text-[#0f2942]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <a
                href={`https://wa.me/923014991700?text=${encodeURIComponent(`Assalam o Alaikum, I would like to consult with ${a.name} at Get Legal Solution.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="gls-opal-btn gls-opal-btn-primary w-full mt-6 !py-2.5 !text-xs"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" /> Consult on WhatsApp
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}
