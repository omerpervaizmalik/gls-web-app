'use client';

import { useEffect, useRef, useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import { getAllCalculators } from '@/lib/catalog';

function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (existing.getAttribute('data-loaded') === 'true') {
        resolve();
      } else {
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', (e) => reject(e), { once: true });
      }
      return;
    }
    const s = document.createElement('script');
    s.src = src;
    s.async = false;
    s.onload = () => {
      s.setAttribute('data-loaded', 'true');
      resolve();
    };
    s.onerror = (e) => reject(e);
    document.body.appendChild(s);
  });
}

export default function CalculatorPortal({ initialPortal = 'tax-legal', initialCalcId = null }) {
  const allCalculators = useMemo(() => getAllCalculators(), []);
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const initializedRef = useRef(false);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return allCalculators
      .filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          (c.titleUr || '').includes(q) ||
          c.id.toLowerCase().includes(q) ||
          c.slug.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [allCalculators, searchQuery]);

  useEffect(() => {
    let cancelled = false;

    async function boot() {
      try {
        await loadScriptOnce('/calculators-runtime/bundle.js');
        await loadScriptOnce('/calculators-runtime/portal-runtime.js');
        if (cancelled) return;

        if (typeof window.initGLSCalculatorPortal === 'function') {
          initializedRef.current = true;
          window.initGLSCalculatorPortal({
            initialPortal,
            initialCalcId,
            onSelectCalc: (calcId) => {
              const found = allCalculators.find((c) => c.id === calcId);
              if (found && typeof window !== 'undefined' && window.location.pathname !== found.slug) {
                window.history.replaceState(null, '', found.slug);
              }
            },
          });
        }
      } catch (err) {
        console.error('Failed to initialize GLS Calculator Portal:', err);
      }
    }

    boot();

    return () => {
      cancelled = true;
    };
  }, [initialPortal, initialCalcId, allCalculators]);

  const handleQuickJump = (calc) => {
    setSearchQuery('');
    setShowDropdown(false);
    if (window.__glsPortalAPI && typeof window.__glsPortalAPI.selectCalcById === 'function') {
      window.__glsPortalAPI.selectCalcById(calc.id);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Instant Bilingual Calculator Search */}
      <div className="relative mb-5 max-w-2xl mx-auto">
        <div className="relative">
          <Search className="w-4 h-4 text-[#0f8a5f] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onFocus={() => setShowDropdown(true)}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowDropdown(true);
            }}
            placeholder="Search calculators (e.g. Salary, 236K, LESCO, Domicile, IBAN, تنخواہ, پراپرٹی)..."
            className="w-full pl-11 pr-10 py-3 rounded-full bg-white/90 backdrop-blur-md border border-white/90 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.9),0_8px_22px_rgba(15,41,66,0.08)] text-sm text-[#142233] focus:outline-none focus:ring-2 focus:ring-[#0f8a5f]/30"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#4f6277] hover:text-[#0f2942] cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {showDropdown && searchResults.length > 0 && (
          <div className="absolute left-0 right-0 top-full mt-2 z-40 gls-glass-card p-2 bg-white/95 shadow-2xl space-y-1">
            {searchResults.map((calc) => (
              <button
                key={calc.id}
                type="button"
                onClick={() => handleQuickJump(calc)}
                className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-[#eef6ff] flex items-center justify-between gap-3 transition-colors cursor-pointer"
              >
                <span className="font-bold text-sm text-[#0f2942]">{calc.title}</span>
                <span className="ur-nastaliq text-xs text-[#0f8a5f] shrink-0">{calc.titleUr}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Subtle Statutory Reference Note (hidden ID kept for runtime compatibility) */}
      <div className="gls-status-bar hidden" id="self-check-bar" aria-hidden="true" />

      {/* Top-Level 4-Portal Tab Switcher (Apple / Opal Glassmorphism) */}
      <div className="gls-portal-switcher" id="portal-switcher">
        <button type="button" className="gls-portal-btn active" data-portal="tax-legal">
          <span className="gls-portal-head">
            <span className="gls-portal-icon-badge" data-picon="tax-legal" />
            <span className="portal-en">Tax, Corporate &amp; Legal</span>
          </span>
          <span className="portal-ur">ٹیکس، کارپوریٹ اور قانونی</span>
        </button>

        <button type="button" className="gls-portal-btn" data-portal="property-portal">
          <span className="gls-portal-head">
            <span className="gls-portal-icon-badge" data-picon="property-portal" />
            <span className="portal-en">Property &amp; Construction</span>
          </span>
          <span className="portal-ur">پراپرٹی، کنسٹرکشن اور زمین</span>
        </button>

        <button type="button" className="gls-portal-btn" data-portal="utility-bills">
          <span className="gls-portal-head">
            <span className="gls-portal-icon-badge" data-picon="utility-bills" />
            <span className="portal-en">Utility Bills &amp; Solar</span>
          </span>
          <span className="portal-ur">بجلی، گیس اور سولر بلز</span>
        </button>

        <button type="button" className="gls-portal-btn" data-portal="daily-life">
          <span className="gls-portal-head">
            <span className="gls-portal-icon-badge" data-picon="daily-life" />
            <span className="portal-en">Daily Life, Docs &amp; Money</span>
          </span>
          <span className="portal-ur">روزمرہ، دستاویزات، گاڑیاں اور پیسے</span>
        </button>
      </div>

      {/* Dynamic Category Filter Pills */}
      <div className="gls-group-filters" id="group-filters" />

      {/* Calculator Selection Tabs */}
      <nav className="gls-tabs" id="tabs" aria-label="Calculators" />

      {/* Dual-Panel Inputs & Live Results */}
      <section className="gls-grid">
        <div className="gls-card" id="inputs-panel" />
        <div className="gls-card" id="results-panel" />
      </section>

      {/* Rate Card, Historical Data, Rules, Bilingual FAQs, Legal Citations & Related Calculators */}
      <section className="gls-ref-card" id="reference-panel" />

      {/* Statutory Bilingual Disclaimer */}
      <div className="gls-disclaimer">
        <div>
          Calculations are based on Pakistan Finance Act 2024–2026, FBR, NEPRA, OGRA, SECP, IPO, DGIP, NHA, NADRA, Citizenship Rules 1952 &amp; PBS statutory schedules for informational estimation. For formal tax filing or legal counsel, contact Get Legal Solution (Lahore).
        </div>
        <div className="ur-nastaliq mt-1.5 text-[0.86rem]">
          یہ حسابات پاکستان کے فنانس ایکٹ 2024–2026، ایف بی آر، ایس ای سی پی، آئی پی او پاکستان اور صوبائی قوانین کے مطابق صرف معلوماتی مقاصد کے لیے ہیں۔ باقاعدہ ٹیکس فائلنگ یا قانونی کارروائی کے لیے گیٹ لیگل سلوشن (لاہور) سے رابطہ کریں۔
        </div>
      </div>
    </div>
  );
}
