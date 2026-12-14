import Link from 'next/link';
import otherServicesDb from '@/data/otherServicesDb';
import PageHeroBanner from '@/components/PageHeroBanner';

export const metadata = {
  title: 'Civil, Criminal & Family Litigation Services',
  description:
    'Experienced High Court and District Court advocates in Lahore for civil litigation, criminal defense, family law, property disputes, and constitutional petitions.',
};

export default function OtherServicesPage() {
  const items = Array.isArray(otherServicesDb) ? otherServicesDb : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <PageHeroBanner
        eyebrow="Courtroom Advocacy & Dispute Resolution"
        title="Litigation & Specialized Legal Services"
        subtitle="Strategic representation before the Lahore High Court, Sessions Courts, Civil Courts, Banking Courts, and Tax Tribunals."
        image="/images/banners/courtroom-litigation.jpg"
      />

      <div className="grid md:grid-cols-2 gap-6">
        {items.map((service) => (
          <article key={service.id} id={service.id} className="gls-glass-card p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl" aria-hidden="true">{service.icon}</span>
                <h2 className="font-display text-xl font-bold text-[#0f2942]">{service.title}</h2>
              </div>
              <p className="text-sm font-medium text-[#0f8a5f] mb-4">{service.excerpt}</p>
              <div
                className="gls-prose text-sm"
                dangerouslySetInnerHTML={{ __html: service.content || '' }}
              />
            </div>

            <div className="mt-6 pt-4 border-t border-[#0f2942]/10 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/923014991700?text=${encodeURIComponent(`Assalam o Alaikum GLS, I need legal representation for ${service.title}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="gls-opal-btn gls-opal-btn-primary !py-2 !px-4 !text-xs"
              >
                Consult an Advocate
              </a>
              <Link href="/calculators/pakistan-court-fee-calculator" className="gls-opal-btn !py-2 !px-4 !text-xs">
                Court Fee Calculator →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
