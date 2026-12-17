import Link from 'next/link';
import {
  Calculator,
  Scale,
  Building2,
  Zap,
  Compass,
  ShieldCheck,
  Briefcase,
  FileCheck2,
  Landmark,
  FileSignature,
  Gavel,
  Handshake,
  ArrowRight,
  CheckCircle2,
  Star,
  MapPin,
  PhoneCall,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import HomeAiAssistantSection from '@/components/HomeAiAssistantSection';

const EXPERTISE_AREAS = [
  {
    title: 'Corporate & Legal Services',
    desc: 'SECP company incorporation (Pvt Ltd, SMC, LLP), Partnership Firms (AOP), M&A due diligence, corporate governance, and regulatory advisory.',
    icon: Landmark,
    href: '/services#company-registration',
  },
  {
    title: 'Taxation Services',
    desc: 'FBR NTN registration, annual income tax e-filing on IRIS, Active Taxpayer List (ATL) restoration, PRA/sales tax compliance, audits, and ATIR appeals.',
    icon: FileCheck2,
    href: '/services#tax-services',
  },
  {
    title: 'Intellectual Property',
    desc: 'Full-spectrum brand protection through IPO Pakistan: trademark searches, TM-1 filing, copyrights, patents, industrial designs, and opposition defense.',
    icon: ShieldCheck,
    href: '/services#ipo',
  },
  {
    title: 'Accounting & Finance',
    desc: 'Finance & Accounting Outsourcing (FAO), statutory audit preparation, financial reporting, internal controls, and AML/CFT regulatory compliance.',
    icon: Briefcase,
    href: '/services#pra-punjab-revenue-authority',
  },
  {
    title: 'Litigation & Advocacy',
    desc: 'Aggressive representation before the Lahore High Court, Sessions Courts, Civil Courts, Banking Courts, and Tax Tribunals across civil, criminal & family law.',
    icon: Gavel,
    href: '/other-services',
  },
  {
    title: 'Documentation, Oath & Notary Public',
    desc: 'Elite Oath Commissioner & Notary Public attestations, shareholder agreements, commercial leases, conveyance deeds, affidavits, and MOFA/apostille guidance.',
    icon: FileSignature,
    href: '/services#drafting-services',
  },
];

const ENGAGEMENT_STEPS = [
  {
    step: '01',
    title: 'Confidential Case Review',
    desc: 'Discuss your corporate, tax, property, or litigation matter directly with our legal desk in complete confidence.',
  },
  {
    step: '02',
    title: 'Strategic Legal Roadmap',
    desc: 'We conduct statutory due diligence, assess regulatory or courtroom risk, and provide a clear timeline and fee structure.',
  },
  {
    step: '03',
    title: 'Precision Filing & Advocacy',
    desc: 'Our attorneys and tax consultants execute SECP/FBR/IPO filings, draft airtight agreements, or represent you before the courts.',
  },
  {
    step: '04',
    title: 'Ongoing Compliance Shield',
    desc: 'Stay continuously protected with annual corporate returns, ATL status monitoring, trademark renewals, and retainer advisory.',
  },
];

const CALCULATOR_PORTALS = [
  {
    id: 'tax-legal',
    href: '/calculators?portal=tax-legal',
    title: 'Tax, Corporate & Legal',
    titleUr: 'ٹیکس، کارپوریٹ اور قانونی',
    icon: Scale,
    highlights: [
      { label: 'Salary & Business Income Tax', href: '/calculators/salary-tax-calculator' },
      { label: 'Withholding Tax Rate Card', href: '/calculators/withholding-tax-calculator' },
      { label: 'SECP & IPO Fee Estimators', href: '/calculators/secp-fee-calculator' },
    ],
  },
  {
    id: 'property-portal',
    href: '/calculators?portal=property-portal',
    title: 'Property & Construction',
    titleUr: 'پراپرٹی، کنسٹرکشن اور زمین',
    icon: Building2,
    highlights: [
      { label: 'Property Transfer (236C / 236K)', href: '/property/property-transfer-tax-calculator' },
      { label: 'Punjab e-Stamp & Rent Duty', href: '/property/punjab-stamp-duty-calculator' },
      { label: 'Property CGT & Land Units', href: '/property/property-cgt-calculator' },
    ],
  },
  {
    id: 'utility-bills',
    href: '/calculators?portal=utility-bills',
    title: 'Utility Bills & Solar',
    titleUr: 'بجلی، گیس اور سولر بلز',
    icon: Zap,
    highlights: [
      { label: 'Sec 235 Electricity Tax Cert', href: '/bills/electricity-bill-tax-certificate' },
      { label: 'Domestic & Commercial DISCOs', href: '/bills/electricity-bill-calculator' },
      { label: 'SNGPL/SSGC & Solar Net Billing', href: '/bills/solar-net-metering-calculator' },
    ],
  },
  {
    id: 'daily-life',
    href: '/calculators?portal=daily-life',
    title: 'Daily Life, Docs & Money',
    titleUr: 'روزمرہ، دستاویزات، گاڑیاں اور پیسے',
    icon: Compass,
    highlights: [
      { label: 'Domicile Certificate & Procedure', href: '/daily-life/domicile-fee-calculator' },
      { label: 'e-Passport, NADRA & MOFA Fees', href: '/daily-life/passport-nadra-licence-fee-calculator' },
      { label: 'Vehicle Token Tax & CPI Inflation', href: '/daily-life/vehicle-token-tax-calculator' },
    ],
  },
];

const PARTNERS = [
  'Legalist Alliance',
  'TaxPro Global',
  'IP Guardians',
  'Finance Hub',
  'Corporate Connect',
  'Audit Masters',
];

const TESTIMONIALS = [
  {
    name: 'Tariq Mahmood',
    role: 'Director, TechVentures Lahore',
    quote:
      'Get Legal Solution handled our SECP Private Limited incorporation, NTN, and PSEB registration seamlessly in record time. Their precision and responsiveness are unmatched in Lahore.',
  },
  {
    name: 'Dr. Ayesha Siddiqui',
    role: 'Healthcare Entrepreneur',
    quote:
      'From trademark registration with IPO Pakistan to annual FBR tax compliance and PRA filings, Omer Pervaiz Malik and his team give us total peace of mind.',
  },
  {
    name: 'Kamran Rashid',
    role: 'Overseas Pakistani Investor (UK)',
    quote:
      'Their property transfer tax guidance under Sections 236C/236K and thorough title verification saved us from costly mistakes. Truly trustworthy corporate & property counsel.',
  },
];

export default function HomePage() {
  return (
    <div>
      {/* 1. HERO SECTION — LAW FIRM AUTHORITY FIRST */}
      <section className="relative overflow-hidden bg-[#0a1e33] text-white">
        {/* Optimized WebP Hero Background Image (Instant LCP with fetchPriority=high) */}
        <img
          src="/hero-bg.webp"
          alt=""
          width={1024}
          height={396}
          fetchPriority="high"
          decoding="async"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
        />
        {/* Transparent Background Video (Desktop only, lazy metadata preload to avoid 3.8MB mobile payload) */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          poster="/hero-bg.webp"
          aria-hidden="true"
          className="hidden md:block absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        {/* Subtle Translucent Navy/Emerald Scrim to Keep Welcome Content Crisp */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#08192b]/80 via-[#0f2942]/68 to-[#0c3f36]/65 pointer-events-none"
          aria-hidden="true"
        />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#c6922d]/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#0f8a5f]/20 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/25 backdrop-blur-md text-xs font-semibold text-[#f0ca75]">
                <ShieldCheck className="w-4 h-4" />
                <span>Premier Corporate, Taxation &amp; Litigation Law Firm — Lahore, Pakistan</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[52px] font-bold leading-[1.12] tracking-tight">
                Uncompromising Excellence in{' '}
                <span className="text-[#f0ca75]">Corporate &amp; Tax Law</span>
              </h1>

              <p className="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
                Led by <strong className="text-white">Omer Pervaiz Malik (CEO)</strong>, Get Legal Solution
                provides authoritative legal representation across SECP corporate registrations, FBR taxation,
                IPO intellectual property, Oath &amp; Notary attestations, and High Court litigation.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="https://wa.me/923014991700?text=Assalam%20o%20Alaikum%20Get%20Legal%20Solution%2C%20I%20would%20like%20to%20book%20a%20legal%20consultation."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gls-opal-btn gls-opal-btn-gold !px-6 !py-3.5 !text-sm"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Book Legal Consultation</span>
                </a>
                <Link
                  href="/services"
                  className="gls-opal-btn !bg-white/90 !text-[#0f2942] !px-6 !py-3.5 !text-sm"
                >
                  <span>Explore Practice Areas</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Panel — Direct Legal Desk & Firm Credentials */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white/10 backdrop-blur-xl border border-white/25 p-6 sm:p-7 shadow-2xl space-y-5">
                <div className="border-b border-white/15 pb-4">
                  <div className="text-xs uppercase tracking-wider text-[#f0ca75] font-bold">
                    Direct Legal Desk — Lahore
                  </div>
                  <h2 className="font-display text-xl font-bold text-white mt-1">
                    End-to-End Legal &amp; Regulatory Counsel
                  </h2>
                </div>

                <ul className="space-y-3 text-sm text-white/90">
                  {[
                    'SECP Private Limited, SMC, LLP & Partnership (AOP) Setup',
                    'FBR NTN, Income Tax IRIS Returns, ATL & Tax Appeals',
                    'IPO Pakistan Trademarks, Copyrights & Patent Filings',
                    'Lahore High Court, Civil, Criminal & Family Advocacy',
                    'Elite Oath Commissioner & Notary Public Attestations',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#f0ca75] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/15 text-center">
                  <div>
                    <div className="font-display text-2xl font-bold text-[#f0ca75]">1,500+</div>
                    <div className="text-[11px] text-white/75">Businesses Served</div>
                  </div>
                  <div>
                    <div className="font-display text-2xl font-bold text-[#8ee6c6]">20+ Yrs</div>
                    <div className="text-[11px] text-white/75">Combined Expertise</div>
                  </div>
                  <div>
                    <div className="font-display text-2xl font-bold text-[#f0ca75]">5 Offices</div>
                    <div className="text-[11px] text-white/75">Across Lahore</div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-white/80">
                  <a href="tel:+923014991700" className="inline-flex items-center gap-1.5 hover:text-[#f0ca75] font-semibold">
                    <PhoneCall className="w-3.5 h-3.5 text-[#f0ca75]" /> +92 301 4991700
                  </a>
                  <Link href="/contact" className="inline-flex items-center gap-1 hover:text-[#f0ca75]">
                    <MapPin className="w-3.5 h-3.5 text-[#f0ca75]" /> Model Town Courts &amp; Green Town
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1.5. FLAGSHIP GLS LEGAL AI ASSISTANT — FIRST SECTION AFTER WELCOME HERO */}
      <HomeAiAssistantSection />

      {/* 2. WHO WE ARE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="gls-glass-card p-8 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#c6922d]">
              Who We Are
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0f2942]">
              Strategic Legal Partners for Modern Businesses &amp; Individuals
            </h2>
            <p className="text-sm sm:text-base text-[#263649] leading-relaxed">
              <strong>Get Legal Solution (GLS)</strong> is a premier full-service law firm headquartered in Lahore.
              We bridge the gap between complex Pakistani statutory regulations and practical business growth — protecting
              startups, established corporations, and overseas Pakistanis across corporate law, taxation, intellectual property,
              and high-stakes litigation.
            </p>
            <p className="text-sm sm:text-base text-[#4f6277] leading-relaxed">
              Whether incorporating a company with SECP, defending an FBR tax assessment, securing a trademark with IPO Pakistan,
              or litigating before the Lahore High Court, our attorneys deliver clarity, discretion, and measurable results.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/about-us" className="gls-opal-btn gls-opal-btn-primary">
                Our Firm Story →
              </Link>
              <Link href="/attorneys" className="gls-opal-btn">
                Meet Our Attorneys
              </Link>
              <Link href="/documentary-requirements" className="gls-opal-btn">
                Documentary Checklists
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[
              { title: 'Corporate Law', sub: 'SECP, M&A & Governance' },
              { title: 'Tax Advisory', sub: 'FBR IRIS, PRA & Appeals' },
              { title: 'High Court', sub: 'Civil, Criminal & Family' },
              { title: 'Notary & Oath', sub: 'Attestations & Conveyancing' },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl bg-gradient-to-br from-[#0f2942] to-[#163d61] text-white p-5 shadow-lg border border-white/15"
              >
                <div className="font-display font-bold text-base text-[#f0ca75]">{card.title}</div>
                <div className="text-xs text-white/80 mt-1">{card.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR AREAS OF EXPERTISE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#c6922d]">
            Our Areas of Expertise
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0f2942] mt-2">
            Comprehensive Legal, Tax &amp; Corporate Counsel
          </h2>
          <p className="text-[#4f6277] mt-2 text-sm sm:text-base">
            Specialized practice desks built to safeguard your enterprise, assets, and legal standing across Pakistan.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {EXPERTISE_AREAS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="gls-glass-card p-6 hover:-translate-y-1 transition-all group block"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#0f2942]/10 text-[#0f2942] group-hover:bg-[#0f2942] group-hover:text-[#f0ca75] flex items-center justify-center transition-colors mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#0f2942] group-hover:text-[#0f8a5f] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4f6277] mt-2 leading-relaxed">{item.desc}</p>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0f8a5f] mt-4">
                  Explore Practice Area <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 text-center flex flex-wrap justify-center gap-3">
          <Link href="/services" className="gls-opal-btn gls-opal-btn-primary">
            View All Corporate &amp; Tax Services →
          </Link>
          <Link href="/other-services" className="gls-opal-btn">
            Civil, Criminal &amp; Family Litigation
          </Link>
        </div>
      </section>

      {/* 4. WHY CHOOSE US & HOW WE ASSIST CLIENTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0f8a5f]">
            Why Choose Get Legal Solution
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0f2942] mt-2">
            How We Assist Our Clients
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ENGAGEMENT_STEPS.map((s) => (
            <div key={s.step} className="gls-glass-card p-6 space-y-2.5">
              <div className="font-display text-3xl font-bold text-[#c6922d]">{s.step}</div>
              <h3 className="font-bold text-base text-[#0f2942]">{s.title}</h3>
              <p className="text-xs sm:text-sm text-[#4f6277] leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. PROMINENT (REFINED) CLIENT UTILITY — TAX & LEGAL CALCULATORS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="gls-glass-card p-6 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0f8a5f]">
                <Calculator className="w-3.5 h-3.5" /> Interactive Client Utility
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0f2942] mt-1.5">
                Pakistan Tax, Property &amp; Legal Calculators
              </h2>
              <p className="text-sm text-[#4f6277] mt-1.5 max-w-2xl">
                Estimate statutory taxes, property transfer duties, utility bills, and government fees instantly — complete with bilingual English &amp; Urdu Nastaliq statutory guides.
              </p>
            </div>
            <Link href="/calculators" className="gls-opal-btn gls-opal-btn-primary shrink-0">
              Open Calculator Portal →
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {CALCULATOR_PORTALS.map((portal) => {
              const Icon = portal.icon;
              return (
                <div key={portal.id} className="rounded-2xl bg-white/80 border border-[#0f2942]/10 p-5 flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#0f2942]/10 text-[#0f2942] flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#0f2942]">{portal.title}</h3>
                    <p className="ur-nastaliq text-right text-xs text-[#0f8a5f] mb-3">{portal.titleUr}</p>
                    <ul className="space-y-1.5 mb-4">
                      {portal.highlights.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className="text-xs font-medium text-[#2c3f55] hover:text-[#0f8a5f] flex items-center gap-1.5 py-0.5"
                          >
                            <ArrowRight className="w-3 h-3 text-[#c6922d] shrink-0" />
                            <span>{item.label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link href={portal.href} className="gls-opal-btn w-full !py-2 !text-xs">
                    Open {portal.title.split(/[,\s]+/)[0]} Tools →
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. STRATEGIC PARTNERS & CLIENT TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">
        <div>
          <div className="text-center mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#c6922d]">
              Strategic Network
            </span>
            <h2 className="font-display text-2xl font-bold text-[#0f2942] mt-1">Our Partners</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {PARTNERS.map((partner) => (
              <div key={partner} className="gls-glass-card p-4 text-center flex flex-col items-center justify-center gap-1.5">
                <Handshake className="w-5 h-5 text-[#c6922d]" />
                <span className="font-display text-xs font-bold text-[#0f2942]">{partner}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0f8a5f]">
              Our Happy Clients
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0f2942] mt-1">
              What Our Clients Say
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="gls-glass-card p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 text-[#c6922d] mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-[#263649] leading-relaxed italic">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#0f2942]/10">
                  <div className="font-bold text-sm text-[#0f2942]">{t.name}</div>
                  <div className="text-xs text-[#4f6277]">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CLOSING LEGACY CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
        <div className="rounded-3xl bg-gradient-to-r from-[#0f2942] via-[#153e63] to-[#0f5b44] text-white p-8 sm:p-12 shadow-2xl border border-white/20 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#f0ca75] uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4" /> Confidential Legal &amp; Tax Advisory
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Ready to Secure Your Legacy?
            </h2>
            <p className="text-sm sm:text-base text-white/80">
              Schedule a confidential consultation at any of our 5 Lahore offices (Model Town Courts, Green Town, Session Courts &amp; Fane Road), or reach our legal desk directly on WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="https://wa.me/923014991700?text=Assalam%20o%20Alaikum%20Get%20Legal%20Solution%2C%20I%20would%20like%20to%20book%20a%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              className="gls-opal-btn gls-opal-btn-gold !px-6 !py-3.5"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" /> WhatsApp +92 301 4991700
            </a>
            <Link href="/contact" className="gls-opal-btn !bg-white/95 !text-[#0f2942] !px-6 !py-3.5">
              Contact &amp; Office Locations
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
