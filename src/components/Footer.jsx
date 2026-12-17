import Link from 'next/link';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

export default function Footer() {
  return (
    <footer className="mt-20 bg-[#0b1f33] text-white/85 border-t-2 border-[#c6922d]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src="/logo.webp" alt="Get Legal Solution" width={113} height={44} loading="lazy" decoding="async" className="h-11 w-auto" />
              <div>
                <div className="font-display font-bold text-white text-lg tracking-wide">
                  GET LEGAL <span className="text-[#f0ca75]">SOLUTION</span>
                </div>
                <div className="ur-nastaliq text-[#f0ca75] text-sm text-right">گیٹ لیگل سلوشن</div>
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Lahore&apos;s premier corporate, taxation, intellectual property, and litigation law firm.
              Delivering uncompromising legal counsel, regulatory compliance, and courtroom advocacy across Pakistan.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.facebook.com/profile.php?id=61577499761747"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#c6922d] flex items-center justify-center transition-colors text-xs font-bold"
                aria-label="Facebook"
              >
                FB
              </a>
              <a
                href="https://www.instagram.com/getlegalsolution/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#c6922d] flex items-center justify-center transition-colors text-xs font-bold"
                aria-label="Instagram"
              >
                IG
              </a>
              <a
                href="https://wa.me/923014991700"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#0f8a5f] flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Practice Areas */}
          <div>
            <h3 className="font-display text-[#f0ca75] font-bold text-sm uppercase tracking-wider mb-4">
              Practice Areas
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/services#company-registration" className="hover:text-[#f0ca75] transition-colors">SECP Company Registration</Link></li>
              <li><Link href="/services#tax-services" className="hover:text-[#f0ca75] transition-colors">FBR Taxation &amp; ATL Filing</Link></li>
              <li><Link href="/services#ipo" className="hover:text-[#f0ca75] transition-colors">Intellectual Property (IPO)</Link></li>
              <li><Link href="/services#pra-punjab-revenue-authority" className="hover:text-[#f0ca75] transition-colors">PRA &amp; Sales Tax Compliance</Link></li>
              <li><Link href="/other-services" className="hover:text-[#f0ca75] transition-colors">Civil, Criminal &amp; Family Litigation</Link></li>
              <li><Link href="/services#drafting-services" className="hover:text-[#f0ca75] transition-colors">Corporate Drafting &amp; Notary</Link></li>
            </ul>
          </div>

          {/* Firm & Client Tools */}
          <div>
            <h3 className="font-display text-[#f0ca75] font-bold text-sm uppercase tracking-wider mb-4">
              Firm &amp; Client Tools
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/about-us" className="hover:text-[#f0ca75] transition-colors">Who We Are</Link></li>
              <li><Link href="/attorneys" className="hover:text-[#f0ca75] transition-colors">Our Attorneys</Link></li>
              <li><Link href="/our-partners" className="hover:text-[#f0ca75] transition-colors">Strategic Partners</Link></li>
              <li><Link href="/documentary-requirements" className="hover:text-[#f0ca75] transition-colors">Documentary Checklists</Link></li>
              <li><Link href="/relevant-laws" className="hover:text-[#f0ca75] transition-colors">Pakistan Statutes Library</Link></li>
              <li><Link href="/calculators" className="text-[#8ee6c6] hover:underline">Tax &amp; Legal Calculators →</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-[#f0ca75] font-bold text-sm uppercase tracking-wider mb-4">
              Lahore Offices
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#f0ca75] shrink-0 mt-1" />
                <span><strong>Head Office:</strong> Office No. 45, Model Town Courts, Lahore</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#f0ca75] shrink-0 mt-1" />
                <span>Plot No. 680, First Floor, Block 5, Sector D2, Green Town, Lahore</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#f0ca75] shrink-0 mt-1" />
                <span>Bakhshi Tower, 1 Fane Road &amp; Session Courts, Lahore</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#f0ca75] shrink-0" />
                <a href="tel:+923014991700" className="hover:text-white">+92 301 4991700</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#f0ca75] shrink-0" />
                <a href="mailto:info@getlegalsolution.com" className="hover:text-white">info@getlegalsolution.com</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#f0ca75] shrink-0" />
                <span>Mon – Sat: 9:00 AM – 6:00 PM PKT</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© {new Date().getFullYear()} Get Legal Solution (GLS). All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Service</Link>
            <Link href="/help" className="hover:text-white">Help Center</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
