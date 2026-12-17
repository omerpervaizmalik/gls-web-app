'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Calculator,
  ChevronDown,
  Menu,
  X,
  Scale,
  Building2,
  Zap,
  Compass,
  BookOpen,
  FileText,
  PlayCircle,
  ClipboardCheck,
  Users,
  Landmark,
  Handshake,
  MessageSquareHeart,
  Smile,
  TrendingUp,
  Lightbulb,
  BarChart3,
  FileSignature,
  ShieldAlert,
  Gavel,
  PenTool,
  ScrollText,
  PhoneCall,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

const ABOUT_FIRM_ITEMS = [
  { href: '/about-us#who-we-are', title: 'Who We Are', desc: 'Our story, mission, and vision for legal excellence.', icon: Landmark },
  { href: '/attorneys', title: 'Our Attorneys', desc: 'Meet the expert legal minds behind our success.', icon: Users },
  { href: '/our-partners', title: 'Our Partners', desc: 'Strategic alliances that strengthen our legal reach.', icon: Handshake },
];

const ABOUT_RESOURCE_ITEMS = [
  { href: '/relevant-laws', title: 'Relevant Laws', desc: 'Comprehensive database of Pakistani statutes.', icon: Scale },
  { href: '/testimonials', title: 'Client Feedback', desc: 'What our corporate and individual clients say.', icon: MessageSquareHeart },
  { href: '/our-happy-clients', title: 'Happy Clients', desc: 'Celebrating the success of our registered businesses.', icon: Smile },
];

const PRACTICE_COL1 = [
  { href: '/services#company-registration', title: 'Corporate & Legal', desc: 'SECP, Sole Proprietor, and LLP registrations for businesses.', icon: Landmark },
  { href: '/services#tax-services', title: 'Taxation Services', desc: 'Income tax filing, sales tax registration, and FBR compliance.', icon: TrendingUp },
  { href: '/services#pra-punjab-revenue-authority', title: 'Punjab Revenue (PRA)', desc: 'Services for Punjab Revenue Authority tax and compliance.', icon: Building2 },
];

const PRACTICE_COL2 = [
  { href: '/services#ipo', title: 'Intellectual Property', desc: 'Trademark, Copyright, and Patent registrations with IPO.', icon: Lightbulb },
  { href: '/services#tax-services', title: 'Accounting & Finance', desc: 'Statutory auditing, bookkeeping, and financial planning.', icon: BarChart3 },
  { href: '/services#drafting-services', title: 'Drafting Services', desc: 'Legal drafting, contracts, and power of attorney.', icon: FileSignature },
];

const OTHER_COL1 = [
  { href: '/other-services#civil-laws', title: 'Civil Laws', desc: 'Property disputes, contract enforcement, and civil litigation.', icon: Scale },
  { href: '/other-services#criminal-laws', title: 'Criminal Defense', desc: 'Expert representation in criminal trials and bail matters.', icon: ShieldAlert },
  { href: '/other-services#nab-cases', title: 'NAB & Anti-Corruption', desc: 'Specialized defense in high-stakes corruption and NAB cases.', icon: Gavel },
];

const OTHER_COL2 = [
  { href: '/other-services#family-laws', title: 'Family Laws', desc: 'Divorce, child custody, and inheritance matters.', icon: Users },
  { href: '/other-services#notary-services', title: 'Notary Public', desc: 'Official attestation, affidavits, and document verification.', icon: PenTool },
  { href: '/other-services#oath-services', title: 'Oath Commissioner', desc: 'Certified oath services and legal declarations.', icon: ScrollText },
];

const REQ_COL1 = [
  { href: '/documentary-requirements', title: 'Partnership (AOP)', desc: 'Documents needed for Registrar of Firms registration.', icon: Handshake },
  { href: '/documentary-requirements', title: 'Pvt Ltd Company', desc: 'SECP requirements for private limited incorporation.', icon: Building2 },
];

const REQ_COL2 = [
  { href: '/documentary-requirements', title: 'Sales Tax / GST', desc: 'Registration documents for FBR Sales Tax (STRN).', icon: FileText },
  { href: '/documentary-requirements', title: 'IPO Copyright & Trademark', desc: 'Requirements for trademark and brand protection.', icon: Lightbulb },
];

const CALCULATOR_PORTALS = [
  {
    href: '/calculators?portal=tax-legal',
    title: 'Tax, Corporate & Legal',
    titleUr: 'ٹیکس، کارپوریٹ اور قانونی',
    desc: 'Salary, Business, WHT, SECP, IPO, Wirasat & Court Fee',
    icon: Scale,
  },
  {
    href: '/calculators?portal=property-portal',
    title: 'Property & Construction',
    titleUr: 'پراپرٹی، کنسٹرکشن اور زمین',
    desc: 'Transfer Tax 236C/236K, CGT, e-Stamp, Marla & Cost',
    icon: Building2,
  },
  {
    href: '/calculators?portal=utility-bills',
    title: 'Utility Bills & Solar',
    titleUr: 'بجلی، گیس اور سولر بلز',
    desc: 'Sec 235 Tax Cert, 12 DISCOs, Gas & Solar Net Billing',
    icon: Zap,
  },
  {
    href: '/calculators?portal=daily-life',
    title: 'Daily Life, Docs & Money',
    titleUr: 'روزمرہ، دستاویزات، گاڑیاں اور پیسے',
    desc: 'Domicile, e-Passport, Token Tax, IBAN & Inflation',
    icon: Compass,
  },
];

function MegaItem({ item, onClose }) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      onClick={onClose}
      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#eef4fa]/90 transition-colors group"
    >
      <div className="w-9 h-9 rounded-lg bg-[#0f2942]/8 text-[#0f2942] group-hover:bg-[#0f2942] group-hover:text-[#f0ca75] flex items-center justify-center shrink-0 transition-colors mt-0.5">
        <Icon className="w-4 h-4" />
      </div>
      <div className="whitespace-normal">
        <div className="text-sm font-bold text-[#0f2942] group-hover:text-[#0f8a5f] transition-colors">
          {item.title}
        </div>
        <div className="text-xs text-[#4f6277] leading-snug mt-0.5">{item.desc}</div>
      </div>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

  const isActive = (href) => pathname === href || (href !== '/' && pathname.startsWith(href));
  const close = () => setOpenMenu(null);

  return (
    <header
      className="sticky top-0 z-50 border-b border-white/80 bg-white/85 backdrop-blur-xl shadow-[0_6px_28px_rgba(15,41,66,0.08)]"
      onMouseLeave={close}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0 group">
          <img
            src="/logo.webp"
            alt="Get Legal Solution"
            width={103}
            height={40}
            decoding="async"
            className="h-9 sm:h-10 w-auto object-contain drop-shadow-sm transition-transform group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="font-display font-bold text-[#0f2942] text-sm sm:text-[15px] tracking-wide block whitespace-nowrap">
              GET LEGAL <span className="text-[#c6922d]">SOLUTION</span>
            </span>
            <span className="text-[10px] text-[#4f6277] font-medium hidden 2xl:block whitespace-nowrap">
              Advocates, Corporate &amp; Tax Consultants
            </span>
          </div>
        </Link>

        {/* Desktop Mega Menu Navigation — Flexibly Centered */}
        <nav className="hidden xl:flex flex-1 items-center justify-center gap-0.5 2xl:gap-1 whitespace-nowrap min-w-0">
          <Link
            href="/"
            onMouseEnter={close}
            className={`px-2.5 2xl:px-3 py-1.5 rounded-full text-[13px] font-semibold transition-all ${
              pathname === '/'
                ? 'bg-[#0f2942] text-white'
                : 'text-[#142233] hover:bg-[#0f2942]/6 hover:text-[#0f2942]'
            }`}
          >
            Home
          </Link>

          {/* 1. ABOUT US MEGA MENU */}
          <div className="relative" onMouseEnter={() => setOpenMenu('about')}>
            <Link
              href="/about-us"
              className={`px-2 2xl:px-3 py-1.5 rounded-full text-[13px] font-semibold inline-flex items-center gap-1 transition-all ${
                openMenu === 'about' || isActive('/about-us') || isActive('/attorneys') || isActive('/our-partners') || isActive('/relevant-laws') || isActive('/testimonials')
                  ? 'bg-[#0f2942] text-white'
                  : 'text-[#142233] hover:bg-[#0f2942]/6 hover:text-[#0f2942]'
              }`}
            >
              <span>About Us</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </Link>
            {openMenu === 'about' && (
              <div className="absolute left-0 top-full pt-2.5 w-[680px] max-w-[92vw]">
                <div className="rounded-2xl bg-white/97 backdrop-blur-2xl border border-[#0f2942]/12 shadow-2xl overflow-hidden">
                  <div className="grid grid-cols-2 gap-6 p-5">
                    <div className="space-y-1">
                      <div className="text-[11px] font-bold uppercase tracking-widest text-[#c6922d] px-2.5 pb-1.5 border-b border-[#0f2942]/8 mb-2">
                        Our Firm
                      </div>
                      {ABOUT_FIRM_ITEMS.map((item) => (
                        <MegaItem key={item.title} item={item} onClose={close} />
                      ))}
                    </div>
                    <div className="space-y-1">
                      <div className="text-[11px] font-bold uppercase tracking-widest text-[#c6922d] px-2.5 pb-1.5 border-b border-[#0f2942]/8 mb-2">
                        Resources
                      </div>
                      {ABOUT_RESOURCE_ITEMS.map((item) => (
                        <MegaItem key={item.title} item={item} onClose={close} />
                      ))}
                    </div>
                  </div>
                  <div className="bg-[#0f2942] text-white/90 px-5 py-2.5 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-4">
                      <Link href="/why-choose-us" onClick={close} className="hover:text-[#f0ca75] font-medium">
                        Why Choose GLS →
                      </Link>
                      <Link href="/blogs" onClick={close} className="hover:text-[#f0ca75] font-medium">
                        Legal Blogs
                      </Link>
                      <Link href="/law-untold" onClick={close} className="hover:text-[#f0ca75] font-medium">
                        Law Untold Videos
                      </Link>
                    </div>
                    <span className="text-[11px] tracking-widest text-[#f0ca75] font-bold">EST. LAHORE, PAKISTAN</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 2. PRACTICE AREAS MEGA MENU */}
          <div className="relative" onMouseEnter={() => setOpenMenu('practice')}>
            <Link
              href="/services"
              className={`px-2 2xl:px-3 py-1.5 rounded-full text-[13px] font-semibold inline-flex items-center gap-1 transition-all ${
                openMenu === 'practice' || isActive('/services')
                  ? 'bg-[#0f2942] text-white'
                  : 'text-[#142233] hover:bg-[#0f2942]/6 hover:text-[#0f2942]'
              }`}
            >
              <span>Practice Areas</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </Link>
            {openMenu === 'practice' && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-[860px] max-w-[94vw]">
                <div className="rounded-2xl bg-white/97 backdrop-blur-2xl border border-[#0f2942]/12 shadow-2xl overflow-hidden">
                  <div className="grid grid-cols-12 gap-5 p-5">
                    <div className="col-span-4 space-y-1">
                      <div className="text-[11px] font-bold uppercase tracking-widest text-[#c6922d] px-2.5 pb-1.5 border-b border-[#0f2942]/8 mb-2">
                        Corporate &amp; Taxation
                      </div>
                      {PRACTICE_COL1.map((item) => (
                        <MegaItem key={item.title} item={item} onClose={close} />
                      ))}
                    </div>
                    <div className="col-span-4 space-y-1">
                      <div className="text-[11px] font-bold uppercase tracking-widest text-[#c6922d] px-2.5 pb-1.5 border-b border-[#0f2942]/8 mb-2">
                        IP &amp; Finance
                      </div>
                      {PRACTICE_COL2.map((item) => (
                        <MegaItem key={item.title} item={item} onClose={close} />
                      ))}
                    </div>
                    <div className="col-span-4">
                      <div className="rounded-xl overflow-hidden border border-[#0f2942]/10 bg-[#f6f9fc] h-full flex flex-col justify-between">
                        <img
                          src="/images/banners/corporate-services.jpg"
                          alt="Corporate Consultation"
                          className="w-full h-28 object-cover"
                        />
                        <div className="p-4 space-y-2 whitespace-normal">
                          <div className="font-display font-bold text-sm text-[#0f2942]">Book a Consultation</div>
                          <p className="text-xs text-[#4f6277] leading-relaxed">
                            Speak with our expert corporate &amp; tax attorneys today to secure your business future.
                          </p>
                          <Link
                            href="/contact"
                            onClick={close}
                            className="gls-opal-btn gls-opal-btn-primary w-full !py-2 !text-xs mt-1"
                          >
                            Request Quote →
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#0f2942] text-white/90 px-5 py-2.5 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-5">
                      <a href="tel:+923014991700" className="inline-flex items-center gap-1.5 hover:text-[#f0ca75]">
                        <PhoneCall className="w-3.5 h-3.5 text-[#f0ca75]" /> 0301-4991700
                      </a>
                      <a href="mailto:info@getlegalsolution.com" className="inline-flex items-center gap-1.5 hover:text-[#f0ca75]">
                        <Mail className="w-3.5 h-3.5 text-[#f0ca75]" /> info@getlegalsolution.com
                      </a>
                    </div>
                    <span className="text-[11px] tracking-widest text-[#f0ca75] font-bold">PREMIUM LEGAL EXCELLENCE</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 3. OTHER SERVICES MEGA MENU */}
          <div className="relative" onMouseEnter={() => setOpenMenu('other')}>
            <Link
              href="/other-services"
              className={`px-2 2xl:px-3 py-1.5 rounded-full text-[13px] font-semibold inline-flex items-center gap-1 transition-all ${
                openMenu === 'other' || isActive('/other-services')
                  ? 'bg-[#0f2942] text-white'
                  : 'text-[#142233] hover:bg-[#0f2942]/6 hover:text-[#0f2942]'
              }`}
            >
              <span>Other Services</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </Link>
            {openMenu === 'other' && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-[860px] max-w-[94vw]">
                <div className="rounded-2xl bg-white/97 backdrop-blur-2xl border border-[#0f2942]/12 shadow-2xl overflow-hidden">
                  <div className="grid grid-cols-12 gap-5 p-5">
                    <div className="col-span-4 space-y-1">
                      <div className="text-[11px] font-bold uppercase tracking-widest text-[#c6922d] px-2.5 pb-1.5 border-b border-[#0f2942]/8 mb-2">
                        Litigation &amp; Advocacy
                      </div>
                      {OTHER_COL1.map((item) => (
                        <MegaItem key={item.title} item={item} onClose={close} />
                      ))}
                    </div>
                    <div className="col-span-4 space-y-1">
                      <div className="text-[11px] font-bold uppercase tracking-widest text-[#c6922d] px-2.5 pb-1.5 border-b border-[#0f2942]/8 mb-2">
                        Family &amp; Notary
                      </div>
                      {OTHER_COL2.map((item) => (
                        <MegaItem key={item.title} item={item} onClose={close} />
                      ))}
                    </div>
                    <div className="col-span-4">
                      <div className="rounded-xl overflow-hidden border border-[#0f2942]/10 bg-[#f6f9fc] h-full flex flex-col justify-between">
                        <img
                          src="/images/banners/courtroom-litigation.jpg"
                          alt="Litigation & Urgent Support"
                          className="w-full h-28 object-cover"
                        />
                        <div className="p-4 space-y-2 whitespace-normal">
                          <div className="font-display font-bold text-sm text-[#0f2942]">Need Urgent Help?</div>
                          <p className="text-xs text-[#4f6277] leading-relaxed">
                            Our litigation team is available for emergency legal support, High Court writs, and bail assistance.
                          </p>
                          <a
                            href="https://wa.me/923014991700"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={close}
                            className="gls-opal-btn w-full !py-2 !text-xs !bg-[#0f8a5f] !text-white !border-[#0f8a5f]"
                          >
                            <WhatsAppIcon className="w-3.5 h-3.5" /> WhatsApp Us
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#0f2942] text-white/90 px-5 py-2.5 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-5">
                      <a href="tel:+923014991700" className="inline-flex items-center gap-1.5 hover:text-[#f0ca75]">
                        <PhoneCall className="w-3.5 h-3.5 text-[#f0ca75]" /> 24/7 Legal Support
                      </a>
                      <Link href="/contact" onClick={close} className="inline-flex items-center gap-1.5 hover:text-[#f0ca75]">
                        <MapPin className="w-3.5 h-3.5 text-[#f0ca75]" /> Visit Our Lahore Office
                      </Link>
                    </div>
                    <span className="text-[11px] tracking-widest text-[#f0ca75] font-bold">YOUR TRUSTED LEGAL PARTNER</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 4. REQUIREMENTS MEGA MENU */}
          <div className="relative" onMouseEnter={() => setOpenMenu('requirements')}>
            <Link
              href="/documentary-requirements"
              className={`px-2 2xl:px-3 py-1.5 rounded-full text-[13px] font-semibold inline-flex items-center gap-1 transition-all ${
                openMenu === 'requirements' || isActive('/documentary-requirements')
                  ? 'bg-[#0f2942] text-white'
                  : 'text-[#142233] hover:bg-[#0f2942]/6 hover:text-[#0f2942]'
              }`}
            >
              <span>Requirements</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </Link>
            {openMenu === 'requirements' && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-[680px] max-w-[92vw]">
                <div className="rounded-2xl bg-white/97 backdrop-blur-2xl border border-[#0f2942]/12 shadow-2xl overflow-hidden">
                  <div className="grid grid-cols-2 gap-6 p-5">
                    <div className="space-y-1">
                      <div className="text-[11px] font-bold uppercase tracking-widest text-[#c6922d] px-2.5 pb-1.5 border-b border-[#0f2942]/8 mb-2">
                        Business Checklists
                      </div>
                      {REQ_COL1.map((item) => (
                        <MegaItem key={item.title} item={item} onClose={close} />
                      ))}
                    </div>
                    <div className="space-y-1">
                      <div className="text-[11px] font-bold uppercase tracking-widest text-[#c6922d] px-2.5 pb-1.5 border-b border-[#0f2942]/8 mb-2">
                        Compliance
                      </div>
                      {REQ_COL2.map((item) => (
                        <MegaItem key={item.title} item={item} onClose={close} />
                      ))}
                    </div>
                  </div>
                  <div className="bg-[#0f2942] text-white/90 px-5 py-2.5 text-center">
                    <Link
                      href="/documentary-requirements"
                      onClick={close}
                      className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#f0ca75] hover:underline"
                    >
                      <ClipboardCheck className="w-3.5 h-3.5" /> VIEW ALL DOCUMENTARY REQUIREMENTS
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 5. CALCULATORS MEGA MENU */}
          <div className="relative" onMouseEnter={() => setOpenMenu('calculators')}>
            <Link
              href="/calculators"
              className={`px-2 2xl:px-3 py-1.5 rounded-full text-[13px] font-semibold inline-flex items-center gap-1 transition-all ${
                openMenu === 'calculators' || isActive('/calculators') || isActive('/property') || isActive('/bills') || isActive('/daily-life')
                  ? 'bg-[#0f2942] text-white'
                  : 'text-[#142233] hover:bg-[#0f2942]/6 hover:text-[#0f2942]'
              }`}
            >
              <span>Calculators</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </Link>
            {openMenu === 'calculators' && (
              <div className="absolute right-0 top-full pt-2.5 w-[660px] max-w-[92vw]">
                <div className="rounded-2xl bg-white/97 backdrop-blur-2xl border border-[#0f2942]/12 shadow-2xl overflow-hidden">
                  <div className="p-5">
                    <div className="text-[11px] font-bold uppercase tracking-widest text-[#c6922d] pb-2 border-b border-[#0f2942]/8 mb-3">
                      GLS Statutory &amp; Tax Calculator Portals (English + اردو)
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {CALCULATOR_PORTALS.map((portal) => {
                        const Icon = portal.icon;
                        return (
                          <Link
                            key={portal.href}
                            href={portal.href}
                            onClick={close}
                            className="flex items-start gap-3 p-3 rounded-xl border border-[#0f2942]/8 hover:bg-[#eef4fa] transition-colors group"
                          >
                            <div className="w-9 h-9 rounded-lg bg-[#0f2942]/8 text-[#0f2942] group-hover:bg-[#0f2942] group-hover:text-[#f0ca75] flex items-center justify-center shrink-0 transition-colors">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0 flex-1 whitespace-normal">
                              <div className="text-sm font-bold text-[#0f2942]">{portal.title}</div>
                              <div className="ur-nastaliq text-right text-xs text-[#0f8a5f]">{portal.titleUr}</div>
                              <p className="text-xs text-[#4f6277] mt-0.5">{portal.desc}</p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                  <div className="bg-[#0f2942] text-white/90 px-5 py-2.5 text-center">
                    <Link
                      href="/calculators"
                      onClick={close}
                      className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#f0ca75] hover:underline"
                    >
                      <Calculator className="w-3.5 h-3.5" /> OPEN FULL CALCULATOR PORTAL
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/blogs"
            onMouseEnter={close}
            className={`px-2 2xl:px-3 py-1.5 rounded-full text-[13px] font-semibold transition-all ${
              isActive('/blogs')
                ? 'bg-[#0f2942] text-white'
                : 'text-[#142233] hover:bg-[#0f2942]/6 hover:text-[#0f2942]'
            }`}
          >
            Blogs
          </Link>

          <Link
            href="/law-untold"
            onMouseEnter={close}
            className={`px-2.5 py-2 rounded-full text-[13px] font-semibold transition-all ${
              isActive('/law-untold')
                ? 'bg-[#0f2942] text-white'
                : 'text-[#142233] hover:bg-[#0f2942]/6 hover:text-[#0f2942]'
            }`}
          >
            Law Untold
          </Link>

          <Link
            href="/contact"
            onMouseEnter={close}
            className={`px-2.5 py-2 rounded-full text-[13px] font-semibold transition-all ${
              isActive('/contact')
                ? 'bg-[#0f2942] text-white'
                : 'text-[#142233] hover:bg-[#0f2942]/6 hover:text-[#0f2942]'
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Right Phone + Client Portal & Mobile/Tablet Menu Button */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="tel:+923014991700"
            className="hidden 2xl:inline-flex items-center gap-1.5 text-xs font-bold text-[#0f2942] hover:text-[#0f8a5f] px-2 py-1.5 whitespace-nowrap"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#c6922d]" />
            <span>0301-4991700</span>
          </a>

          <a
            href="https://portal.getlegalsolution.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex gls-opal-btn gls-opal-btn-primary !py-2 !px-3.5 !text-xs whitespace-nowrap"
          >
            <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-[#f0ca75]" />
            <span>Client Portal</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="xl:hidden gls-opal-btn !p-2 !rounded-xl shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#0f2942]/10 bg-white/95 backdrop-blur-xl px-4 py-4 space-y-3 shadow-xl max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-2">
            <Link href="/" onClick={() => setMobileOpen(false)} className="gls-opal-btn !justify-start !rounded-xl !py-2.5 !px-3.5 !text-sm">
              Home
            </Link>
            <Link href="/about-us" onClick={() => setMobileOpen(false)} className="gls-opal-btn !justify-start !rounded-xl !py-2.5 !px-3.5 !text-sm">
              About Us
            </Link>
            <Link href="/services" onClick={() => setMobileOpen(false)} className="gls-opal-btn !justify-start !rounded-xl !py-2.5 !px-3.5 !text-sm">
              Practice Areas
            </Link>
            <Link href="/other-services" onClick={() => setMobileOpen(false)} className="gls-opal-btn !justify-start !rounded-xl !py-2.5 !px-3.5 !text-sm">
              Other Services
            </Link>
            <Link href="/documentary-requirements" onClick={() => setMobileOpen(false)} className="gls-opal-btn !justify-start !rounded-xl !py-2.5 !px-3.5 !text-sm">
              Requirements
            </Link>
            <Link href="/calculators" onClick={() => setMobileOpen(false)} className="gls-opal-btn !justify-start !rounded-xl !py-2.5 !px-3.5 !text-sm">
              <Calculator className="w-4 h-4" /> Calculators
            </Link>
            <Link href="/blogs" onClick={() => setMobileOpen(false)} className="gls-opal-btn !justify-start !rounded-xl !py-2.5 !px-3.5 !text-sm">
              <BookOpen className="w-4 h-4" /> Blogs
            </Link>
            <Link href="/law-untold" onClick={() => setMobileOpen(false)} className="gls-opal-btn !justify-start !rounded-xl !py-2.5 !px-3.5 !text-sm">
              <PlayCircle className="w-4 h-4" /> Law Untold
            </Link>
            <Link href="/attorneys" onClick={() => setMobileOpen(false)} className="gls-opal-btn !justify-start !rounded-xl !py-2.5 !px-3.5 !text-sm">
              Attorneys
            </Link>
            <Link href="/relevant-laws" onClick={() => setMobileOpen(false)} className="gls-opal-btn !justify-start !rounded-xl !py-2.5 !px-3.5 !text-sm">
              Relevant Laws
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <a
              href="https://portal.getlegalsolution.com"
              target="_blank"
              rel="noopener noreferrer"
              className="gls-opal-btn gls-opal-btn-primary !rounded-xl !py-2.5 !text-xs"
            >
              Client Portal
            </a>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="gls-opal-btn gls-opal-btn-gold !rounded-xl !py-2.5 !text-xs"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
