'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { MessageSquare, X, Send, Home, HelpCircle, Sparkles, ArrowUpRight, PhoneCall } from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

const QUICK_PATHS = [
  'I have a question',
  "I'd like a quote",
  'Tell me about your services',
  'I need to talk to a human expert',
];

function formatMessageHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\\n/g, '<br />')
    .replace(/\n/g, '<br />')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<strong>$1</strong>');
}

export default function FloatingAssistant() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState('home'); // 'home' | 'lead' | 'chat' | 'help'
  const [userDetails, setUserDetails] = useState(null);
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadError, setLeadError] = useState('');
  const [pendingQuery, setPendingQuery] = useState(null);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Hello! I am the Get Legal Solution AI Legal Assistant. How can I help you today?',
    },
  ]);

  const sessionIdRef = useRef('chat-' + Math.random().toString(36).slice(2, 11));
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, view]);

  const sendToAI = async (text, activeUser) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await fetch('https://gls-rag-module.vercel.app/api/webchat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          sessionId: sessionIdRef.current,
          user: activeUser || userDetails,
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
            text: 'Sorry, I am having trouble connecting to my legal database right now. Please try again shortly or reach us on WhatsApp at +92 301 4991700.',
          },
        ]);
      }
    } catch {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          role: 'bot',
          text: 'An error occurred while connecting to the AI Legal Assistant. Please check your internet connection or message us directly on WhatsApp (+92 301 4991700).',
        },
      ]);
    }
  };

  const handleStartChat = (query = null) => {
    if (userDetails) {
      setView('chat');
      if (query) sendToAI(query, userDetails);
    } else {
      setPendingQuery(query);
      setView('lead');
    }
  };

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    const name = leadName.trim();
    const phone = leadPhone.trim();
    if (!name || !phone) {
      setLeadError('Please enter both your full name and WhatsApp number.');
      return;
    }
    setLeadError('');
    const details = { name, phone };
    setUserDetails(details);
    setView('chat');

    if (pendingQuery) {
      const q = pendingQuery;
      setPendingQuery(null);
      sendToAI(q, details);
    }
  };

  const handleFormSend = (e) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;
    sendToAI(input, userDetails);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[345px] sm:w-[380px] rounded-3xl overflow-hidden bg-white/97 backdrop-blur-2xl shadow-2xl border border-[#0f2942]/15 flex flex-col max-h-[580px]">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#0f2942] to-[#0f6b4e] text-white px-4 py-3.5 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <img src="/logo.webp" alt="GLS" width={36} height={36} loading="lazy" decoding="async" className="w-9 h-9 rounded-full bg-white p-0.5 object-contain" />
              <div>
                <div className="font-bold text-sm leading-tight">GLS AI Legal Assistant</div>
                <div className="text-[11px] text-[#8ee6c6] flex items-center gap-1.5 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-[#4ade80] inline-block" />
                  Online now · Powered by GLS RAG
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-lg hover:bg-white/15 cursor-pointer"
              aria-label="Close AI Legal Assistant"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body Views */}
          <div className="flex-1 overflow-y-auto bg-[#f7fafd]">
            {view === 'home' && (
              <div className="p-5 space-y-4">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#0f2942]">
                    Welcome to GLS AI Legal Assistant
                  </h3>
                  <p className="text-xs text-[#4f6277] mt-1 leading-relaxed">
                    Ask any question about Pakistani corporate law, FBR taxation, SECP registrations, or legal procedures and get instant answers.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleStartChat(null)}
                  className="w-full text-left p-3.5 rounded-2xl bg-gradient-to-r from-[#0f2942] to-[#154569] text-white shadow-md hover:shadow-lg transition-all flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center text-[#f0ca75]">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-sm">What&apos;s on your mind?</div>
                      <div className="text-[11px] text-white/75">Talk to AI Legal Assistant</div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#f0ca75]" />
                </button>

                <div className="space-y-2">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#4f6277]">
                    Quick Paths
                  </div>
                  {QUICK_PATHS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => handleStartChat(q)}
                      className="w-full text-left px-3.5 py-2.5 rounded-xl bg-white border border-[#0f2942]/10 hover:border-[#0f8a5f] hover:bg-[#eef8f4] text-xs font-semibold text-[#0f2942] flex items-center justify-between transition-colors cursor-pointer"
                    >
                      <span>{q}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#0f8a5f]" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {view === 'lead' && (
              <form onSubmit={handleLeadSubmit} className="p-5 space-y-4">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#0f2942]">Before we start...</h3>
                  <p className="text-xs text-[#4f6277] mt-1">
                    Please provide your details so our legal experts can follow up if needed.
                  </p>
                </div>

                {leadError && (
                  <div className="text-xs text-[#c0392b] bg-[#fdecea] px-3 py-2 rounded-lg">{leadError}</div>
                )}

                <div className="gls-field !mb-0">
                  <label className="!text-xs">Full Name</label>
                  <input
                    type="text"
                    required
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    placeholder="Your full name"
                  />
                </div>
                <div className="gls-field !mb-0">
                  <label className="!text-xs">WhatsApp Number</label>
                  <input
                    type="tel"
                    required
                    value={leadPhone}
                    onChange={(e) => setLeadPhone(e.target.value)}
                    placeholder="+92 300 1234567"
                  />
                </div>

                <button type="submit" className="gls-opal-btn gls-opal-btn-primary w-full !py-2.5 !text-xs">
                  Start AI Legal Chat →
                </button>
              </form>
            )}

            {view === 'chat' && (
              <div className="flex flex-col h-[340px]">
                <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5">
                  {messages.map((m, idx) => (
                    <div key={idx} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                      <div
                        className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                          m.role === 'user'
                            ? 'bg-[#0f2942] text-white rounded-br-sm'
                            : 'bg-white border border-[#0f2942]/10 text-[#142233] rounded-bl-sm shadow-sm'
                        }`}
                        dangerouslySetInnerHTML={{ __html: formatMessageHtml(m.text) }}
                      />
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex items-start">
                      <div className="bg-white border border-[#0f2942]/10 rounded-2xl rounded-bl-sm px-3.5 py-2.5 shadow-sm flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0f8a5f] animate-bounce" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0f8a5f] animate-bounce [animation-delay:120ms]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0f8a5f] animate-bounce [animation-delay:240ms]" />
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                <form onSubmit={handleFormSend} className="p-2.5 border-t border-[#0f2942]/10 bg-white flex items-center gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your legal or tax question..."
                    className="flex-1 text-xs px-3 py-2 rounded-full border border-[#0f2942]/15 focus:outline-none focus:border-[#0f8a5f]"
                  />
                  <button
                    type="submit"
                    disabled={isTyping}
                    className="w-8 h-8 rounded-full bg-[#0f2942] text-white flex items-center justify-center hover:bg-[#0f8a5f] disabled:opacity-50 transition-colors cursor-pointer shrink-0"
                    aria-label="Send message"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            )}

            {view === 'help' && (
              <div className="p-5 space-y-3 text-xs text-[#263649]">
                <h3 className="font-display font-bold text-base text-[#0f2942]">Direct Legal Support</h3>
                <p className="text-[#4f6277] leading-relaxed">
                  Need urgent assistance from our advocates or tax consultants in Lahore? Reach us directly:
                </p>
                <a
                  href="https://wa.me/923014991700"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gls-opal-btn w-full !bg-[#0f8a5f] !text-white !border-[#0f8a5f] !py-2.5 !text-xs"
                >
                  <WhatsAppIcon className="w-4 h-4" /> WhatsApp +92 301 4991700
                </a>
                <a
                  href="tel:+923014991700"
                  className="gls-opal-btn w-full !py-2.5 !text-xs"
                >
                  <PhoneCall className="w-3.5 h-3.5" /> Call 0301-4991700
                </a>
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="block text-center font-bold text-[#0f2942] hover:text-[#0f8a5f] pt-1"
                >
                  View All 5 Lahore Offices →
                </Link>
              </div>
            )}
          </div>

          {/* Bottom Nav Tabs */}
          <div className="grid grid-cols-3 border-t border-[#0f2942]/10 bg-white text-[11px] font-semibold shrink-0">
            <button
              type="button"
              onClick={() => setView('home')}
              className={`py-2.5 flex flex-col items-center gap-0.5 cursor-pointer ${
                view === 'home' ? 'text-[#0f8a5f]' : 'text-[#4f6277] hover:text-[#0f2942]'
              }`}
            >
              <Home className="w-4 h-4" />
              Home
            </button>
            <button
              type="button"
              onClick={() => setView(userDetails ? 'chat' : 'lead')}
              className={`py-2.5 flex flex-col items-center gap-0.5 cursor-pointer ${
                view === 'chat' || view === 'lead' ? 'text-[#0f8a5f]' : 'text-[#4f6277] hover:text-[#0f2942]'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              Messages
            </button>
            <button
              type="button"
              onClick={() => setView('help')}
              className={`py-2.5 flex flex-col items-center gap-0.5 cursor-pointer ${
                view === 'help' ? 'text-[#0f8a5f]' : 'text-[#4f6277] hover:text-[#0f2942]'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              Help
            </button>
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
          aria-label="Open GLS AI Legal Assistant"
          className="gls-opal-btn gls-opal-btn-primary !px-4 !py-3 shadow-xl"
        >
          <MessageSquare className="w-4 h-4" />
          <span className="hidden sm:inline text-xs">Ask GLS AI</span>
        </button>
      </div>
    </div>
  );
}
