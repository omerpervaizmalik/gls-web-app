'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Navigation } from 'lucide-react';
import PageHeroBanner from '@/components/PageHeroBanner';

const OFFICES = [
  {
    id: 'green-town',
    label: 'Green Town Office',
    title: 'Green Town Office',
    address: 'Plot No. 680, First Floor, Block No. 5, Sector D2, Green Town, Lahore, Pakistan',
    embedUrl:
      'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d851.0735642657017!2d74.3082951!3d31.4335651!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919012dace6afbd%3A0x15f05808efd93b95!2sPlot%20680%2C%20Sector%20D2%20Sector%20D%202%20Block%205%20Green%20Town%2C%20Lahore%2C%20Pakistan!5e0!3m2!1sen!2s!4v1774649036649!5m2!1sen!2s',
    directionsUrl:
      'https://www.google.com/maps/place/Plot+680,+Sector+D2+Sector+D+2+Block+5+Green+Town,+Lahore,+Pakistan/@31.4335651,74.3082951,19.75z/data=!4m15!1m8!3m7!1s0x3919012dace6afbd:0x15f05808efd93b95!2sPlot+680,+Sector+D2+Sector+D+2+Block+5+Green+Town,+Lahore,+Pakistan!3b1!8m2!3d31.4334449!4d74.3083633!16s%2Fg%2F11hbgbgvq_!3m5!1s0x3919012dace6afbd:0x15f05808efd93b95!8m2!3d31.4334449!4d74.3083633!16s%2Fg%2F11hbgbgvq_',
  },
  {
    id: 'model-town',
    label: 'Model Town Courts (Head Office)',
    title: 'Head Office — Model Town Courts',
    address: 'Office No. 45 & Office No. 132, Model Town Courts, Lahore, Punjab, Pakistan',
    embedUrl:
      'https://maps.google.com/maps?q=Model+Town+Courts+Lahore+Pakistan&t=&z=16&ie=UTF8&iwloc=&output=embed',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Model+Town+Courts+Lahore+Pakistan',
  },
  {
    id: 'session-courts',
    label: 'Session Courts Office',
    title: 'Session Courts Office',
    address: 'Office No. 74, First Floor, Session Courts, Lahore, Punjab, Pakistan',
    embedUrl:
      'https://maps.google.com/maps?q=District+and+Sessions+Courts+Lahore+Pakistan&t=&z=16&ie=UTF8&iwloc=&output=embed',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=District+and+Sessions+Courts+Lahore+Pakistan',
  },
  {
    id: 'fane-road',
    label: 'Bakhshi Tower (1 Fane Road)',
    title: 'Fane Road / High Court Office',
    address: 'Office No. 1, First Floor, Bakhshi Tower, 1 Fane Road, Lahore, Pakistan',
    embedUrl:
      'https://maps.google.com/maps?q=1+Fane+Road+Lahore+High+Court+Lahore+Pakistan&t=&z=16&ie=UTF8&iwloc=&output=embed',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=1+Fane+Road+Lahore+Pakistan',
  },
];

export default function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('FBR Tax Filing / NTN');
  const [message, setMessage] = useState('');
  const [selectedOfficeId, setSelectedOfficeId] = useState('green-town');

  const activeOffice = OFFICES.find((o) => o.id === selectedOfficeId) || OFFICES[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Assalam o Alaikum Get Legal Solution,%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0ATopic: ${encodeURIComponent(topic)}%0ADetails: ${encodeURIComponent(message)}`;
    window.open(`https://wa.me/923014991700?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <PageHeroBanner
        eyebrow="Confidential Consultation"
        title="Contact Get Legal Solution"
        subtitle="Connect with our corporate, tax, and litigation attorneys at any of our 5 Lahore locations or message us directly on WhatsApp."
        image="/images/banners/law-office-consultation.jpg"
      />

      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-5">
          <div className="gls-glass-card p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#0f2942]">Our Lahore Offices</h2>
            <div className="space-y-3.5 text-sm text-[#263649]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#c6922d] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#0f2942]">Head Office — Model Town Courts</div>
                  <p className="text-[#4f6277]">Office No. 45, Model Town Courts, Lahore, Punjab, Pakistan</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0f8a5f] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#0f2942]">Green Town Office</div>
                  <p className="text-[#4f6277]">Plot No. 680, First Floor, Block No. 5, Sector D2, Green Town, Lahore</p>
                  <button
                    type="button"
                    onClick={() => setSelectedOfficeId('green-town')}
                    className="text-xs font-bold text-[#0f8a5f] hover:underline mt-0.5 cursor-pointer"
                  >
                    View on Map Below ↓
                  </button>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0f2942] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#0f2942]">Model Town Courts (Branch)</div>
                  <p className="text-[#4f6277]">Office No. 132, Model Town Courts, Lahore</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0f2942] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#0f2942]">Session Courts Office</div>
                  <p className="text-[#4f6277]">Office No. 74, First Floor, Session Courts, Lahore</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0f2942] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#0f2942]">Fane Road / High Court Office</div>
                  <p className="text-[#4f6277]">Office No. 1, First Floor, Bakhshi Tower, 1 Fane Road, Lahore</p>
                </div>
              </div>
              <div className="flex items-center gap-3 pt-2 border-t border-[#0f2942]/10">
                <Phone className="w-5 h-5 text-[#0f8a5f]" />
                <a href="tel:+923014991700" className="font-bold text-[#0f2942] hover:text-[#0f8a5f]">
                  +92 301 4991700
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#0f8a5f]" />
                <a href="mailto:info@getlegalsolution.com" className="text-[#0f2942] hover:text-[#0f8a5f]">
                  info@getlegalsolution.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#c6922d]" />
                <span>Monday – Saturday: 9:00 AM – 6:00 PM PKT</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="gls-glass-card p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#0f2942]">Submit an Inquiry</h2>
            <p className="text-xs text-[#4f6277]">
              Submit your inquiry below to launch a pre-filled, confidential WhatsApp consultation directly with our legal team.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="gls-field !mb-0">
                <label>Full Name</label>
                <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" />
              </div>
              <div className="gls-field !mb-0">
                <label>Phone / WhatsApp</label>
                <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+92 3XX XXXXXXX" />
              </div>
            </div>
            <div className="gls-field !mb-0">
              <label>Service / Practice Area</label>
              <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                <option>FBR Tax Filing / NTN</option>
                <option>SECP Company Registration (Pvt Ltd / SMC / LLP)</option>
                <option>Property Transfer Tax (236C/236K) &amp; Conveyancing</option>
                <option>IPO Trademark &amp; Copyright Registration</option>
                <option>Civil, Criminal or Family Litigation</option>
                <option>PRA / Sales Tax Compliance</option>
                <option>Oath Commissioner &amp; Notary Public</option>
                <option>Other Legal / Corporate Matter</option>
              </select>
            </div>
            <div className="gls-field !mb-0">
              <label>Brief Details of Your Matter</label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a brief summary of how we can help..."
                className="w-full p-3 rounded-xl border border-[#0f2942]/15 bg-white/90 text-sm focus:outline-none focus:border-[#0f8a5f]"
              />
            </div>
            <button type="submit" className="gls-opal-btn gls-opal-btn-primary w-full !py-3">
              <Send className="w-4 h-4" /> Send Confidential Message
            </button>
          </form>
        </div>
      </div>

      {/* Interactive Google Map Section */}
      <section className="gls-glass-card p-5 sm:p-7 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#c6922d]">
              Office Locations on Map
            </span>
            <h2 className="font-display text-2xl font-bold text-[#0f2942]">Find Us in Lahore</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {OFFICES.map((office) => (
              <button
                key={office.id}
                type="button"
                onClick={() => setSelectedOfficeId(office.id)}
                className={`gls-filter-btn ${selectedOfficeId === office.id ? 'active' : ''}`}
              >
                {office.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative rounded-2xl overflow-hidden border border-[#0f2942]/12 shadow-inner h-[420px] sm:h-[460px] bg-[#e9eff6]">
          <iframe
            key={activeOffice.id}
            src={activeOffice.embedUrl}
            title={activeOffice.title}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />

          {/* Floating Map Overlay Card */}
          <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm rounded-2xl bg-white/92 backdrop-blur-xl border border-white/95 shadow-xl p-4 space-y-2">
            <h3 className="font-display font-bold text-base text-[#0f2942]">{activeOffice.title}</h3>
            <p className="text-xs text-[#4f6277] leading-relaxed">{activeOffice.address}</p>
            <a
              href={activeOffice.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gls-opal-btn gls-opal-btn-primary !py-2 !px-4 !text-xs"
            >
              <Navigation className="w-3.5 h-3.5" /> Pin Location / Directions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
