'use client';

import { useState, useMemo } from 'react';
import lawUntoldDb from '@/data/lawUntoldDb';
import { PlayCircle, Search, X, Clock } from 'lucide-react';
import PageHeroBanner from '@/components/PageHeroBanner';

export default function LawUntoldPage() {
  const videos = Array.isArray(lawUntoldDb) ? lawUntoldDb : [];
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(18);
  const [activeVideo, setActiveVideo] = useState(null);

  const categories = useMemo(() => {
    const set = new Set(videos.map((v) => v.category || 'Legal Guidance'));
    return ['All', ...Array.from(set)];
  }, [videos]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return videos.filter((v) => {
      const matchCat = category === 'All' || (v.category || 'Legal Guidance') === category;
      const matchQ =
        !q ||
        (v.title || '').toLowerCase().includes(q) ||
        (v.category || '').toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [videos, category, query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <PageHeroBanner
        eyebrow={`Law Untold Video Series — ${videos.length} Episodes`}
        title="Practical Courtroom & Legal Guidance"
        subtitle="Watch practical walkthroughs on CrPC, CPC, Bail Procedures, FIA inquiries, High Court practice, and Pakistani legal advocacy."
        image="/images/banners/courtroom-litigation.jpg"
        rightSlot={
          <img
            src="/LU Logo.png"
            alt="Law Untold"
            className="h-24 w-auto object-contain rounded-2xl bg-white/15 backdrop-blur-md p-2 border border-white/20"
          />
        }
      />

      {/* Controls */}
      <div className="gls-glass-card p-5 space-y-4">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-[#4f6277] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(18);
            }}
            placeholder="Search 146+ legal videos (e.g., Bail, FIA, CrPC, FIR)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#0f2942]/15 bg-white/90 text-sm focus:outline-none focus:border-[#0f8a5f]"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setVisibleCount(18);
              }}
              className={`gls-filter-btn ${category === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Video Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.slice(0, visibleCount).map((video) => (
          <div
            key={video.id}
            onClick={() => setActiveVideo(video)}
            className="gls-glass-card overflow-hidden cursor-pointer hover:-translate-y-1 transition-transform flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-video bg-[#0f2942] overflow-hidden group">
                <img
                  src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                  alt={video.title}
                  className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                  <PlayCircle className="w-12 h-12 text-white drop-shadow-lg group-hover:scale-110 transition-transform" />
                </div>
                {video.duration && (
                  <span className="absolute bottom-2 right-2 bg-black/75 text-white text-[11px] font-mono px-2 py-0.5 rounded-md inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {video.duration}
                  </span>
                )}
              </div>
              <div className="p-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0f8a5f]">
                  {video.category || 'Legal Guidance'}
                </span>
                <h2 className="text-sm font-bold text-[#0f2942] mt-1 line-clamp-2 leading-snug">
                  {video.title}
                </h2>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length > visibleCount && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + 18)}
            className="gls-opal-btn gls-opal-btn-primary"
          >
            Load More Videos ({filtered.length - visibleCount} remaining)
          </button>
        </div>
      )}

      {/* Video Player Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="gls-glass-card w-full max-w-4xl overflow-hidden bg-white">
            <div className="px-5 py-3.5 bg-[#0f2942] text-white flex items-center justify-between gap-4">
              <h3 className="font-bold text-sm sm:text-base line-clamp-1">{activeVideo.title}</h3>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="p-1.5 rounded-lg hover:bg-white/15 cursor-pointer"
                aria-label="Close Video"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                title={activeVideo.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
