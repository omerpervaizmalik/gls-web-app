import contentDB from '@/data/contentDb';
import { Star } from 'lucide-react';
import PageHeroBanner from '@/components/PageHeroBanner';

export const metadata = {
  title: 'Client Testimonials',
  description: 'Read verified client testimonials and success stories from businesses and individuals served by Get Legal Solution.',
};

export default function TestimonialsPage() {
  const raw = contentDB?.home?.Testimonials || '';
  const items = String(raw)
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter((p) => p.length > 25);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <PageHeroBanner
        eyebrow="Our Happy Clients"
        title="Client Testimonials"
        subtitle="Trusted by entrepreneurs, corporate directors, and overseas Pakistanis across Lahore and beyond."
        image="/images/banners/law-office-consultation.jpg"
      />
      <div className="grid md:grid-cols-2 gap-5">
        {items.map((text, idx) => (
          <div key={idx} className="gls-glass-card p-6 space-y-3">
            <div className="flex gap-1 text-[#c6922d]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-sm text-[#263649] leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
