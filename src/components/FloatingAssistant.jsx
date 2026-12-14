'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MessageSquare, X, Send, Calculator, PhoneCall } from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

const QUICK_TOPICS = [
  {
    label: 'FBR Tax Filing / NTN',
    reply:
      'We handle individual & corporate NTN registration, annual Income Tax returns on FBR IRIS, Active Taxpayer List (ATL) restoration, and Sales Tax/PRA compliance. You can also estimate your tax instantly using our Salary & Business Tax Calculators.',
    link: { href: '/calculators/salary-tax-calculator', text: 'Open Salary Tax Calculator' },
  },
  {
    label: 'SECP Company Registration',
    reply:
      'Get Legal Solution registers Private Limited Companies, Single Member Companies (SMC), LLPs, and Partnership Firms (AOP) end-to-end with SECP, including Memorandum & Articles of Association.',
    link: { href: '/calculators/secp-fee-calculator', text: 'Estimate SECP Registration Fee' },
  },
  {
    label: 'Property Tax (236C/236K)',
    reply:
      'Check exact Filer/Non-Filer Section 236C & 236K withholding tax, Capital Gains Tax (Sec 37), and Punjab e-Stamp duty before executing any sale deed.',
    link: { href: '/property/property-transfer-tax-calculator', text: 'Open Property Transfer Calculator' },
  },
  {
    label: 'Book Legal Consultation',
    reply:
      'Speak directly with Omer Pervaiz Malik (CEO) & our legal team in Lahore. Click below to message us directly on WhatsApp (+92 301 4991700) for immediate assistance.',
    link: { href: '/contact', text: 'Go to Contact & Offices' },
  },
];

export default function FloatingAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Assalam-o-Alaikum! Welcome to Get Legal Solution (GLS). How can our corporate, tax, or litigation team assist you today?',
    },
  ]);

  const handleTopic = (topic) => {
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: topic.label },
      { role: 'bot', text: topic.reply, link: topic.link },
    ]);
  };

  const handleSend = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    let reply =
      'Thank you for reaching out to Get Legal Solution. For a tailored legal or tax opinion on your specific matter, please connect with our Lahore team directly on WhatsApp (+92 301 4991700).';
    let link = { href: '/contact', text: 'Contact Our Legal Team' };

    if (lower.includes('salary') || lower.includes('tax') || lower.includes('fbr') || lower.includes('ntn')) {
      reply =
        'Our Taxation desk handles FBR NTN registration, IRIS return filing, and tax appeals. You can also try our FY 2026–27 FBR Tax Calculators right now!';
      link = { href: '/calculators', text: 'Open Tax & Legal Calculators' };
    } else if (lower.includes('company') || lower.includes('secp') || lower.includes('pvt') || lower.includes('aop')) {
      reply =
        'We handle complete SECP company incorporation (Pvt Ltd, SMC, LLP) and AOP partnership registrations. Check our SECP Fee Calculator or Documentary Requirements checklist.';
      link = { href: '/calculators/secp-fee-calculator', text: 'Open SECP Fee Calculator' };
    } else if (lower.includes('property') || lower.includes('plot') || lower.includes('stamp') || lower.includes('236')) {
      reply =
        'We provide property due diligence, transfer tax calculations (236C/236K), CGT advisory, and Punjab e-Stamp drafting.';
      link = { href: '/calculators?portal=property-portal', text: 'Open Property Portal (8 Tools)' };
    } else if (lower.includes('trademark') || lower.includes('ipo') || lower.includes('copyright')) {
      reply =
        'Our IP desk manages IPO Pakistan trademark searches, TM-1 applications, copyrights, and patent filings.';
      link = { href: '/calculators/trademark-fee-calculator', text: 'Estimate IPO Trademark Fee' };
    }

    setMessages((prev) => [...prev, { role: 'user', text: trimmed }, { role: 'bot', text: reply, link }]);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[340px] sm:w-[370px] gls-glass-card overflow-hidden shadow-2xl border border-white/95">
          <div className="bg-gradient-to-r from-[#0f2942] to-[#0f6b4e] text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img src="/logo.png" alt="GLS" className="w-8 h-8 rounded-full bg-white p-0.5 object-contain" />
              <div>
                <div className="font-bold text-sm">GLS Legal Assistant</div>
                <div className="text-[11px] text-[#f0ca75]">Corporate, Tax &amp; Calculators Helpdesk</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg hover:bg-white/15 cursor-pointer"
              aria-label="Close Assistant"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3.5 max-h-72 overflow-y-auto space-y-2.5 bg-white/60">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#0f2942] text-white rounded-br-sm'
                      : 'bg-white border border-[#0f2942]/10 text-[#142233] rounded-bl-sm shadow-sm'
                  }`}
                >
                  <p>{m.text}</p>
                  {m.link && (
                    <Link
                      href={m.link.href}
                      onClick={() => setOpen(false)}
                      className="inline-flex items-center gap-1 mt-2 text-[#0f8a5f] font-bold hover:underline"
                    >
                      <Calculator className="w-3.5 h-3.5" /> {m.link.text} →
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Topics */}
          <div className="px-3 py-2 border-t border-[#0f2942]/10 bg-white/75 flex flex-wrap gap-1.5">
            {QUICK_TOPICS.map((t) => (
              <button
                key={t.label}
                type="button"
                onClick={() => handleTopic(t)}
                className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#eef4fa] hover:bg-[#0f2942] hover:text-white text-[#0f2942] transition-colors cursor-pointer"
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Input */}
          <form onSubmit={handleSend} className="p-2.5 border-t border-[#0f2942]/10 bg-white flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about tax, SECP, property..."
              className="flex-1 text-xs px-3 py-2 rounded-full border border-[#0f2942]/15 focus:outline-none focus:border-[#0f8a5f]"
            />
            <button
              type="submit"
              className="w-8 h-8 rounded-full bg-[#0f2942] text-white flex items-center justify-center hover:bg-[#0f8a5f] transition-colors cursor-pointer shrink-0"
              aria-label="Send message"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          <div className="px-3 py-2 bg-[#f3f8f6] border-t border-[#0f2942]/10 flex items-center justify-between text-[11px]">
            <span className="text-[#4f6277]">Need a live advocate?</span>
            <a
              href="https://wa.me/923014991700"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-[#0f8a5f] hover:underline"
            >
              <PhoneCall className="w-3 h-3" /> WhatsApp +92 301 4991700
            </a>
          </div>
        </div>
      )}

      {/* Floating Buttons */}
      <div className="flex items-center gap-2.5">
        <a
          href="https://wa.me/923014991700?text=Assalam%20o%20Alaikum%20Get%20Legal%20Solution"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-12 h-12 rounded-full bg-[#0f8a5f] text-white shadow-lg hover:scale-105 transition-transform flex items-center justify-center border border-white/50"
        >
          <WhatsAppIcon className="w-6 h-6" />
        </a>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Open GLS Legal Assistant"
          className="gls-opal-btn gls-opal-btn-primary !px-4 !py-3 shadow-xl"
        >
          <MessageSquare className="w-4 h-4" />
          <span className="hidden sm:inline text-xs">Ask GLS AI</span>
        </button>
      </div>
    </div>
  );
}
