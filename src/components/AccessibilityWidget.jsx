'use client';

import { useState, useEffect } from 'react';
import { X, RotateCcw } from 'lucide-react';

const DEFAULT_STATE = {
  contrast: false,
  links: false,
  font: false,
  motion: false,
  textSize: 0, // 0 = default, 1 = large, 2 = xlarge
};

export default function AccessibilityWidget() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState(DEFAULT_STATE);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('gls_a11y_state');
      if (saved) {
        setState({ ...DEFAULT_STATE, ...JSON.parse(saved) });
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const bd = document.body;
    const hl = document.documentElement;

    bd.classList.toggle('a11y-high-contrast', state.contrast);
    bd.classList.toggle('a11y-highlight-links', state.links);
    bd.classList.toggle('a11y-readable-font', state.font);
    bd.classList.toggle('a11y-reduced-motion', state.motion);

    hl.classList.remove('a11y-text-large', 'a11y-text-xlarge');
    if (state.textSize === 1) hl.classList.add('a11y-text-large');
    if (state.textSize === 2) hl.classList.add('a11y-text-xlarge');

    // Pause or play background videos when Pause Animations is toggled
    document.querySelectorAll('video').forEach((v) => {
      if (state.motion) v.pause();
      else v.play().catch(() => {});
    });

    try {
      localStorage.setItem('gls_a11y_state', JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  const toggle = (key) => setState((s) => ({ ...s, [key]: !s[key] }));

  return (
    <div className="fixed bottom-5 left-5 z-50">
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="a11y-title"
          className="mb-3 w-[300px] rounded-2xl bg-white/97 backdrop-blur-2xl shadow-2xl border border-[#0f2942]/15 overflow-hidden"
        >
          <div className="bg-[#0f2942] text-white px-4 py-3 flex items-center justify-between">
            <h3 id="a11y-title" className="font-display font-bold text-sm">
              Accessibility Tools
            </h3>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Accessibility Menu"
              className="p-1 rounded-lg hover:bg-white/15 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3 text-xs">
            {/* Text Size */}
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#0f2942]/10">
              <span className="font-semibold text-[#0f2942]">Text Size</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setState((s) => ({ ...s, textSize: Math.max(0, s.textSize - 1) }))}
                  aria-label="Decrease text size"
                  className="px-2.5 py-1 rounded-lg border border-[#0f2942]/20 font-bold text-[#0f2942] hover:bg-[#eef4fa] cursor-pointer"
                >
                  A-
                </button>
                <button
                  type="button"
                  onClick={() => setState((s) => ({ ...s, textSize: 0 }))}
                  aria-label="Default text size"
                  className={`px-2.5 py-1 rounded-lg border font-bold cursor-pointer ${
                    state.textSize === 0
                      ? 'bg-[#0f2942] text-white border-[#0f2942]'
                      : 'border-[#0f2942]/20 text-[#0f2942] hover:bg-[#eef4fa]'
                  }`}
                >
                  A
                </button>
                <button
                  type="button"
                  onClick={() => setState((s) => ({ ...s, textSize: Math.min(2, s.textSize + 1) }))}
                  aria-label="Increase text size"
                  className={`px-2.5 py-1 rounded-lg border font-bold cursor-pointer ${
                    state.textSize > 0
                      ? 'bg-[#0f8a5f] text-white border-[#0f8a5f]'
                      : 'border-[#0f2942]/20 text-[#0f2942] hover:bg-[#eef4fa]'
                  }`}
                >
                  A+
                </button>
              </div>
            </div>

            {/* Toggles */}
            {[
              { key: 'contrast', label: 'High Contrast' },
              { key: 'links', label: 'Highlight Links' },
              { key: 'font', label: 'Readable Font' },
              { key: 'motion', label: 'Pause Animations' },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[#0f2942]">{item.label}</span>
                <button
                  type="button"
                  onClick={() => toggle(item.key)}
                  aria-pressed={state[item.key]}
                  className={`px-3 py-1 rounded-full font-bold transition-colors cursor-pointer ${
                    state[item.key]
                      ? 'bg-[#0f8a5f] text-white'
                      : 'bg-[#eef4fa] text-[#0f2942] hover:bg-[#dce8f5]'
                  }`}
                >
                  {state[item.key] ? 'On' : 'Off'}
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={() => setState(DEFAULT_STATE)}
              className="w-full mt-2 py-2 rounded-xl border border-[#0f2942]/15 bg-[#f7fafd] hover:bg-[#eef4fa] text-[#0f2942] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset All Settings
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Open Accessibility Menu"
        aria-haspopup="true"
        aria-expanded={open}
        title="Accessibility Options"
        className="w-12 h-12 rounded-full bg-[#0f2942] hover:bg-[#173d61] text-[#f0ca75] shadow-xl border border-white/40 flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
      >
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
          <path d="M12 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 7h-6v13h-2v-6h-2v6H9V9H3V7h18v2z" />
        </svg>
      </button>
    </div>
  );
}
