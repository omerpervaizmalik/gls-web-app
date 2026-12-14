'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Scale,
  BookOpen,
  ShieldCheck,
  Send,
  User,
  Phone,
  MapPin,
  ArrowRight,
  PhoneCall,
  CheckCircle2,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

const SAMPLE_QUESTIONS = [
  'What is the procedure for pre-arrest bail under Section 498 Cr.P.C. in Pakistan?',
  'How do I register a Private Limited Company with SECP and what documents are needed?',
  'What are the FBR Property Transfer Taxes (Sec 236C & 236K) for Filers vs Non-Filers?',
  'How to restore Active Taxpayer List (ATL) status on FBR IRIS?',
  'What is the legal procedure for Khula and child custody under Pakistani Family Law?',
  'How to register a Trademark with IPO Pakistan to protect my brand?',
];

function formatAiHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\\n/g, '<br />')
    .replace(/\n/g, '<br />')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<strong>$1</strong>');
}

export default function HomeAiAssistantSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [cityOrEmail, setCityOrEmail] = useState('');
  const [profileLocked, setProfileLocked] = useState(false);
  const [formError, setFormError] = useState('');

  const [question, setQuestion] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Assalam-o-Alaikum! I am the **GLS Legal AI Assistant**, trained on **860 Laws of Pakistan** and **thousands of superior court judgements**. Share your name and contact number below, then ask any legal, corporate, taxation, property, or litigation matter — I will answer immediately.',
    },
  ]);

  const sessionIdRef = useRef('home-ai-' + Math.random().toString(36).slice(2, 11));
  const chatScrollRef = useRef(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('gls_ai_lead_profile');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.name && parsed?.phone) {
          setName(parsed.name);
          setPhone(parsed.phone);
          setCityOrEmail(parsed.cityOrEmail || '');
          setProfileLocked(true);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const submitQuery = async (rawText) => {
    const cleanMsg = String(rawText || '').trim();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanExtra = cityOrEmail.trim();

    if (!cleanName || !cleanPhone) {
      setFormError('Please enter your Full Name and Contact / WhatsApp Number so we can assist you and follow up if needed.');
      return;
    }
    if (!cleanMsg) {
      setFormError('Please type your legal question or select a sample legal matter.');
      return;
    }

    setFormError('');
    setProfileLocked(true);

    try {
      localStorage.setItem(
        'gls_ai_lead_profile',
        JSON.stringify({ name: cleanName, phone: cleanPhone, cityOrEmail: cleanExtra })
      );
    } catch {
      // ignore
    }

    const contactDescriptor = cleanExtra ? `${cleanPhone} (${cleanExtra})` : cleanPhone;

    setMessages((prev) => [...prev, { role: 'user', text: cleanMsg }]);
    setQuestion('');
    setIsTyping(true);

    try {
      const response = await fetch('https://gls-rag-module.vercel.app/api/webchat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: cleanMsg,
          sessionId: sessionIdRef.current,
          user: {
            name: cleanName,
            phone: contactDescriptor,
          },
        }),
      });

      const data = await response.json();
      setIsTyping(false);

      if (response.ok && data?.response) {
        setMessages((prev) => [...prev, { role: 'bot', text: data.response }]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: 'bot',
            text: 'Your inquiry and contact details have been logged. I am temporarily unable to reach the legal database right now — please try again in a moment or message our advocates on WhatsApp at **+92 301 4991700**.',
          },
        ]);
      }
    } catch {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          role: 'bot',
          text: 'Connection interrupted while contacting the GLS AI Legal Assistant. Please try again or reach our Lahore legal desk directly on WhatsApp (**+92 301 4991700**).',
        },
      ]);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (isTyping) return;
    submitQuery(question);
  };

  const handleSampleClick = (sample) => {
    setQuestion(sample);
    if (name.trim() && phone.trim() && !isTyping) {
      submitQuery(sample);
    } else {
      setFormError('Your question is ready! Enter your Name & Contact Number below and press Ask AI.');
    }
  };

  return (
    <section
      id="gls-ai-assistant"
      className="relative max-w-7xl mx-auto px-4 sm:px-6 -mt-8 sm:-mt-10 z-20 pb-8"
    >
      <div className="rounded-3xl bg-white/90 backdrop-blur-2xl border border-white shadow-[0_24px_60px_rgba(15,41,66,0.14)] overflow-hidden">
        {/* Top Prestige Banner */}
        <div className="bg-gradient-to-r from-[#0a1e33] via-[#0f2942] to-[#0f5b44] text-white px-6 sm:px-10 py-7 border-b-2 border-[#c6922d]/70">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/12 border border-[#f0ca75]/40 text-[11px] font-bold uppercase tracking-widest text-[#f0ca75]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Pakistan&apos;s First AI Legal Assistant</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold leading-snug">
                GLS Legal AI Assistant — The First AI Legal Assistant Trained on{' '}
                <span className="text-[#f0ca75]">860 Laws of Pakistan</span> &amp; Thousands of Judgements
              </h2>
              <p className="text-sm text-white/80 leading-relaxed">
                Ask any legal matter right here — corporate law, FBR taxation, property disputes, criminal bail, family law, or civil litigation — and receive an instant AI-backed legal answer.
              </p>
            </div>

            <div className="flex flex-wrap lg:flex-col gap-2.5 shrink-0">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-xs font-semibold">
                <Scale className="w-4 h-4 text-[#f0ca75]" />
                <span>860+ Statutes of Pakistan</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-xs font-semibold">
                <BookOpen className="w-4 h-4 text-[#8ee6c6]" />
                <span>Thousands of Court Judgements</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main 2-Column Interactive Workspace */}
        <div className="grid lg:grid-cols-12">
          {/* Left Side: Quick Legal Prompts & Assurance */}
          <div className="lg:col-span-4 bg-[#f4f8fc] p-6 sm:p-7 border-b lg:border-b-0 lg:border-r border-[#0f2942]/10 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0f8a5f]">
                Ask Any Legal Matter — I Will Answer
              </div>
              <p className="text-xs text-[#4f6277] leading-relaxed">
                Click any common legal question below or type your own specific matter in the chat box:
              </p>
              <div className="space-y-2 pt-1">
                {SAMPLE_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => handleSampleClick(q)}
                    className="w-full text-left p-3 rounded-xl bg-white border border-[#0f2942]/10 hover:border-[#0f8a5f] hover:shadow-sm transition-all text-xs font-medium text-[#142233] flex items-start justify-between gap-2 group cursor-pointer"
                  >
                    <span className="leading-snug">{q}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#c6922d] shrink-0 mt-0.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#0f2942] text-white p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#f0ca75]">
                <ShieldCheck className="w-4 h-4" />
                <span>Direct Advocate Follow-Up</span>
              </div>
              <p className="text-[11px] text-white/80 leading-relaxed">
                Your contact information is securely stored with Get Legal Solution so our senior advocates can follow up for formal representation or court filings.
              </p>
              <a
                href="https://wa.me/923014991700?text=Assalam%20o%20Alaikum%20Get%20Legal%20Solution%2C%20I%20would%20like%20to%20speak%20with%20an%20advocate."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8ee6c6] hover:underline pt-0.5"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" /> Speak to an Advocate (+92 301 4991700)
              </a>
            </div>
          </div>

          {/* Right Side: Live AI Chat Box + Contact Capture */}
          <div className="lg:col-span-8 flex flex-col bg-white">
            {/* Chat History */}
            <div
              ref={chatScrollRef}
              className="p-5 sm:p-6 h-[320px] sm:h-[360px] overflow-y-auto space-y-3.5 bg-gradient-to-b from-[#fafcff] to-white"
            >
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-[#0f2942] text-white rounded-br-sm shadow-sm'
                        : 'bg-[#f1f6fb] border border-[#0f2942]/10 text-[#142233] rounded-bl-sm'
                    }`}
                    dangerouslySetInnerHTML={{ __html: formatAiHtml(m.text) }}
                  />
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-[#f1f6fb] border border-[#0f2942]/10 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-2 text-xs text-[#4f6277]">
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#0f8a5f] animate-bounce" />
                      <span className="w-2 h-2 rounded-full bg-[#0f8a5f] animate-bounce [animation-delay:120ms]" />
                      <span className="w-2 h-2 rounded-full bg-[#0f8a5f] animate-bounce [animation-delay:240ms]" />
                    </span>
                    <span>Searching 860 Pakistan statutes &amp; judgements...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Contact Capture + Question Input Form */}
            <form
              onSubmit={handleFormSubmit}
              className="p-4 sm:p-6 border-t border-[#0f2942]/10 bg-[#f8fbff] space-y-3"
            >
              {/* Saved Profile Pill OR Inline Contact Fields */}
              {profileLocked ? (
                <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-[#e7f6f0] border border-[#0f8a5f]/25 text-xs text-[#0d5c40]">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-[#0f8a5f]" />
                    <span>
                      Chatting as <strong>{name}</strong> ({phone}
                      {cityOrEmail ? ` · ${cityOrEmail}` : ''})
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setProfileLocked(false)}
                    className="text-[11px] font-bold underline hover:text-[#0f2942] cursor-pointer"
                  >
                    Edit Details
                  </button>
                </div>
              ) : (
                <div className="grid sm:grid-cols-3 gap-2.5">
                  <div className="relative">
                    <User className="w-4 h-4 text-[#4f6277] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Full Name *"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#0f2942]/15 bg-white text-xs sm:text-sm text-[#142233] focus:outline-none focus:border-[#0f8a5f]"
                    />
                  </div>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#4f6277] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="WhatsApp / Contact No. *"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#0f2942]/15 bg-white text-xs sm:text-sm text-[#142233] focus:outline-none focus:border-[#0f8a5f]"
                    />
                  </div>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#4f6277] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={cityOrEmail}
                      onChange={(e) => setCityOrEmail(e.target.value)}
                      placeholder="City or Email (Optional)"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#0f2942]/15 bg-white text-xs sm:text-sm text-[#142233] focus:outline-none focus:border-[#0f8a5f]"
                    />
                  </div>
                </div>
              )}

              {formError && (
                <div className="text-xs font-medium text-[#c0392b] bg-[#fdecea] border border-[#c0392b]/20 px-3 py-2 rounded-lg">
                  {formError}
                </div>
              )}

              {/* Question Box + Submit */}
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Ask any legal matter (e.g., SECP registration, FBR tax notice, bail, property dispute)..."
                  className="flex-1 px-4 py-3 rounded-xl border border-[#0f2942]/20 bg-white text-sm text-[#142233] focus:outline-none focus:border-[#0f8a5f] focus:ring-2 focus:ring-[#0f8a5f]/15"
                />
                <button
                  type="submit"
                  disabled={isTyping}
                  className="gls-opal-btn gls-opal-btn-primary !rounded-xl !px-6 !py-3 !text-sm shrink-0 disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{isTyping ? 'Answering...' : 'Ask GLS AI'}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#4f6277]">
                <span>
                  Trained on 860 Pakistan Statutes &amp; Superior Court Judgements · Powered by Get Legal Solution
                </span>
                <button
                  type="button"
                  onClick={() => submitQuery('I need to talk to a human expert from Get Legal Solution.')}
                  className="inline-flex items-center gap-1 font-bold text-[#0f2942] hover:text-[#0f8a5f] cursor-pointer"
                >
                  <PhoneCall className="w-3 h-3 text-[#c6922d]" /> Request Human Advocate Callback
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
