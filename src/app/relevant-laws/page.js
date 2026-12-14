'use client';

import { useState, useMemo } from 'react';
import lawsDB from '@/data/lawsDb';
import { Scale, Search, FileText, X } from 'lucide-react';
import PageHeroBanner from '@/components/PageHeroBanner';

const DATA_KEY_TO_FILE = {
  co_2017_text: '/laws_content/companies_act_2017.txt',
  cpc_1908_text: '/laws_content/cpc_1908.txt',
  crpc_1898_text: '/laws_content/crpc_1898.txt',
  ito_2001_text: '/laws_content/ito_2001.txt',
  ppc_1860_text: '/laws_content/ppc_1860.txt',
  sta_1990_text: '/laws_content/sta_1990.txt',
  qso_1984_text: '/laws_content/qso_1984.txt',
  ca_1872_text: '/laws_content/contract_act_1872.txt',
  peca_2016_text: '/laws_content/peca_2016.txt',
};

export default function RelevantLawsPage() {
  const categories = useMemo(() => Object.keys(lawsDB || {}), []);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [viewer, setViewer] = useState(null);
  const [loadingText, setLoadingText] = useState(false);

  const items = useMemo(() => {
    const out = [];
    for (const [cat, list] of Object.entries(lawsDB || {})) {
      if (selectedCategory !== 'All' && cat !== selectedCategory) continue;
      for (const law of list || []) {
        const q = query.trim().toLowerCase();
        if (
          !q ||
          law.title.toLowerCase().includes(q) ||
          cat.toLowerCase().includes(q) ||
          (law.features || []).some((f) => f.toLowerCase().includes(q))
        ) {
          out.push({ ...law, category: cat });
        }
      }
    }
    return out;
  }, [selectedCategory, query]);

  const openStatute = async (law) => {
    const fileUrl = DATA_KEY_TO_FILE[law.dataKey];
    if (!fileUrl) {
      setViewer({
        title: law.title,
        category: law.category,
        text: `Statutory reference for "${law.title}" (${law.category}). Key topics: ${(law.features || []).join(', ')}.\n\nFor the full certified gazette copy or legal interpretation under this Act, contact Get Legal Solution at +92 301 4991700.`,
      });
      return;
    }

    setLoadingText(true);
    setViewer({ title: law.title, category: law.category, text: 'Loading full statute text...' });
    try {
      const res = await fetch(fileUrl);
      if (res.ok) {
        const txt = await res.text();
        setViewer({
          title: law.title,
          category: law.category,
          text: txt.slice(0, 60000) + (txt.length > 60000 ? '\n\n... [Preview truncated at 60,000 characters]' : ''),
        });
      } else {
        setViewer({
          title: law.title,
          category: law.category,
          text: `Key provisions covered: ${(law.features || []).join(', ')}. Contact Get Legal Solution (+92 301 4991700) for full legal consultation on ${law.title}.`,
        });
      }
    } catch {
      setViewer({
        title: law.title,
        category: law.category,
        text: `Unable to load statute preview right now. Key provisions: ${(law.features || []).join(', ')}.`,
      });
    } finally {
      setLoadingText(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <PageHeroBanner
        eyebrow="Pakistan Statutory Repository"
        title="Relevant Laws & Statutes of Pakistan"
        subtitle="Browse core federal and provincial acts across Taxation, Corporate, Civil, Criminal, Banking, and Specialized jurisdictions."
        image="/images/banners/courtroom-litigation.jpg"
      />

      {/* Controls */}
      <div className="gls-glass-card p-5 space-y-4">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-[#4f6277] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search statutes (e.g., Income Tax, Companies Act, PPC, CPC)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#0f2942]/15 bg-white/90 text-sm focus:outline-none focus:border-[#0f8a5f]"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`gls-filter-btn ${selectedCategory === 'All' ? 'active' : ''}`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`gls-filter-btn ${selectedCategory === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Statutes Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((law, idx) => (
          <div
            key={`${law.title}-${idx}`}
            onClick={() => openStatute(law)}
            className="gls-related-card !p-5 flex flex-col justify-between"
          >
            <div className="relative z-10">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0f8a5f]">
                {law.category}
              </span>
              <h2 className="text-base font-bold text-[#0f2942] mt-1 flex items-start gap-2">
                <Scale className="w-4 h-4 text-[#c6922d] shrink-0 mt-1" />
                <span>{law.title}</span>
              </h2>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {(law.features || []).map((f) => (
                  <span
                    key={f}
                    className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/80 border border-[#0f2942]/10 text-[#4f6277]"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative z-10 mt-4 pt-3 border-t border-[#0f2942]/10 text-xs font-bold text-[#0f2942] flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-[#0f8a5f]" /> View Statute Overview →
            </div>
          </div>
        ))}
      </div>

      {/* Modal Viewer */}
      {viewer && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="gls-glass-card w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden bg-white/95">
            <div className="px-6 py-4 bg-[#0f2942] text-white flex items-center justify-between gap-4">
              <div>
                <div className="text-xs text-[#f0ca75] font-bold">{viewer.category}</div>
                <h3 className="font-display text-lg font-bold">{viewer.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setViewer(null)}
                className="p-1.5 rounded-lg hover:bg-white/15 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto flex-1">
              <pre className="whitespace-pre-wrap font-sans text-sm text-[#263649] leading-relaxed">
                {loadingText ? 'Loading statute text...' : viewer.text}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
