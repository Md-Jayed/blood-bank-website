import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Search } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { SmartImage } from '../../components/common/SmartImage';
import { EmptyState } from '../../components/common/EmptyState';
import { useDemoApp } from '../../context/DemoAppContext';
import { formatBnDate } from '../../utils/format';

const CATEGORIES = ['সব', 'রক্তদান', 'থ্যালাসেমিয়া', 'হিমোফিলিয়া', 'রক্তস্বল্পতা', 'সুস্থ জীবনযাপন'];

export const BloodAwarenessPage: React.FC = () => {
  const { articles } = useDemoApp();
  const [cat, setCat] = useState('সব');
  const [query, setQuery] = useState('');

  const featured = articles.find((a) => a.featured) || articles[0];

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      if (cat !== 'সব' && a.category !== cat) return false;
      if (query.trim() && !a.title.toLowerCase().includes(query.trim().toLowerCase())) return false;
      return true;
    });
  }, [articles, cat, query]);

  return (
    <div>
      <PageHeader
        title="রক্ত সচেতনতা ব্লগ"
        description="নিরাপদ রক্তদান, থ্যালাসেমিয়া, হিমোফিলিয়া, রক্তস্বল্পতা ও সুস্থ জীবনযাপন বিষয়ে নির্ভরযোগ্য স্বাস্থ্য প্রবন্ধ।"
        breadcrumbs={[{ label: 'রক্ত সচেতনতা' }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {featured && (
          <Link
            to={`/blood-awareness/${featured.slug}`}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 mb-8 hover:border-slate-300 transition-colors"
          >
            <div className="lg:col-span-6 h-64 lg:h-auto bg-slate-100">
              <SmartImage src={featured.image} alt={featured.title} className="w-full h-full object-cover" />
            </div>
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center">
              <div className="text-xs font-semibold text-[#ED1C24] mb-2">
                প্রধান প্রবন্ধ · {featured.category}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#682D91] leading-snug">
                {featured.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">{featured.excerpt}</p>
              <div className="mt-5 text-xs text-slate-500 flex items-center gap-2">
                <strong className="text-[#682D91]">{featured.author}</strong>
                <span aria-hidden="true">·</span>
                <span>{formatBnDate(featured.date)}</span>
                <span aria-hidden="true">·</span>
                <span>{featured.readTime}</span>
              </div>
            </div>
          </Link>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 bg-white p-4 rounded-2xl border border-slate-200">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  cat === c ? 'bg-[#ED1C24] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="relative sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="প্রবন্ধ খুঁজুন..."
              className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 text-sm bg-slate-50 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="কোনো প্রবন্ধ পাওয়া যায়নি"
            description="অন্য বিভাগ বা কিওয়ার্ড দিয়ে চেষ্টা করুন।"
            actionLabel="সব প্রবন্ধ দেখুন"
            onAction={() => {
              setCat('সব');
              setQuery('');
            }}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((art) => (
              <Link
                key={art.id}
                to={`/blood-awareness/${art.slug}`}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col hover:border-slate-300 transition-colors"
              >
                <div className="h-44 bg-slate-100">
                  <SmartImage src={art.image} alt={art.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-slate-500 flex items-center gap-1.5">
                      <span className="font-semibold text-[#ED1C24]">{art.category}</span>
                      <span aria-hidden="true">·</span>
                      <Clock className="w-3 h-3" />
                      <span>{art.readTime}</span>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-[#682D91] leading-snug">{art.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 line-clamp-2 leading-relaxed">{art.excerpt}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 flex justify-between">
                    <span>{art.author}</span>
                    <span>{formatBnDate(art.date)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
