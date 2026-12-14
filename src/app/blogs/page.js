'use client';

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import blogsDb from '@/data/blogsDb';
import { Search, BookOpen, Calendar, User, ArrowLeft } from 'lucide-react';
import PageHeroBanner from '@/components/PageHeroBanner';

function BlogsContent() {
  const searchParams = useSearchParams();
  const initialArticleId = searchParams.get('article');
  const blogs = Array.isArray(blogsDb) ? blogsDb : [];

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeId, setActiveId] = useState(initialArticleId || null);

  const categories = useMemo(() => {
    const set = new Set(blogs.map((b) => b.category || 'General'));
    return ['All', ...Array.from(set)];
  }, [blogs]);

  const filtered = useMemo(() => {
    return blogs.filter((b) => {
      const matchCat = selectedCategory === 'All' || (b.category || 'General') === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        (b.title || '').toLowerCase().includes(q) ||
        (b.excerpt || '').toLowerCase().includes(q) ||
        (b.category || '').toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [blogs, selectedCategory, query]);

  const activeArticle = useMemo(() => blogs.find((b) => b.id === activeId) || null, [blogs, activeId]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <PageHeroBanner
        eyebrow="Get Legal Solution Insights"
        title="Legal Blogs & Tax Guides"
        subtitle="Practical guides on FBR taxation, SECP incorporation, property transfers, corporate governance, and Pakistani statutory law."
        image="/images/banners/legal-library.jpg"
      />

      {activeArticle ? (
        <article className="gls-glass-card p-6 sm:p-10 space-y-6">
          <button
            type="button"
            onClick={() => setActiveId(null)}
            className="gls-opal-btn !py-2 !px-4 !text-xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to All Articles
          </button>

          <div className="space-y-2 border-b border-[#0f2942]/10 pb-5">
            <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#0f8a5f]/15 text-[#0f8a5f]">
              {activeArticle.category || 'Legal Guide'}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0f2942]">
              {activeArticle.title}
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#4f6277] pt-1">
              {activeArticle.author && (
                <span className="inline-flex items-center gap-1">
                  <User className="w-3.5 h-3.5" /> {activeArticle.author}
                </span>
              )}
              {activeArticle.date && (
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {activeArticle.date}
                </span>
              )}
            </div>
          </div>

          <div
            className="gls-prose max-w-none"
            dangerouslySetInnerHTML={{ __html: activeArticle.content || '' }}
          />

          <div className="gls-cta">
            <div>
              <strong>Need legal or tax help with this topic?</strong>
              <span>Speak directly with Get Legal Solution advocates &amp; tax consultants in Lahore.</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/calculators" className="gls-opal-btn !py-2 !px-4 !text-xs">
                Tax &amp; Legal Calculators
              </Link>
              <a
                href="https://wa.me/923014991700"
                target="_blank"
                rel="noopener noreferrer"
                className="gls-btn"
              >
                WhatsApp Consultation
              </a>
            </div>
          </div>
        </article>
      ) : (
        <>
          {/* Search & Filter */}
          <div className="gls-glass-card p-4 sm:p-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#4f6277] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search legal articles, FBR, SECP, property..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#0f2942]/15 bg-white/90 text-sm focus:outline-none focus:border-[#0f8a5f]"
              />
            </div>
            <div className="flex flex-wrap gap-2">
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

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((blog) => (
              <div
                key={blog.id}
                onClick={() => setActiveId(blog.id)}
                className="gls-related-card !p-6 flex flex-col justify-between"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#0f8a5f]/15 text-[#0f8a5f]">
                      {blog.category || 'Legal Guide'}
                    </span>
                    <span className="text-xs text-[#4f6277]">{blog.date || ''}</span>
                  </div>
                  <h2 className="text-base font-bold text-[#0f2942] leading-snug mb-2">
                    {blog.title}
                  </h2>
                  <p className="text-xs text-[#4f6277] line-clamp-3 leading-relaxed">{blog.excerpt}</p>
                </div>

                <div className="relative z-10 mt-5 pt-3 border-t border-[#0f2942]/10 flex items-center justify-between text-xs font-bold text-[#0f8a5f]">
                  <span className="inline-flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5" /> Read Full Article
                  </span>
                  <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function BlogsPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-16 text-center text-[#4f6277]">Loading articles...</div>}>
      <BlogsContent />
    </Suspense>
  );
}
