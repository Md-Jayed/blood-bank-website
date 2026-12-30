import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Search, Users } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { SmartImage } from '../../components/common/SmartImage';
import { Pagination } from '../../components/common/Pagination';
import { EmptyState } from '../../components/common/EmptyState';
import { useDemoApp } from '../../context/DemoAppContext';
import { formatBnDate, toBnNumber } from '../../utils/format';

const CATEGORIES = [
  'সব কার্যক্রম',
  'রক্তের গ্রুপিং ক্যাম্পেইন',
  'শীতবস্ত্র বিতরণ',
  'ইফতার সামগ্রী বিতরণ',
  'বন্যার্তদের সহায়তা',
  'এতিমদের সহায়তা',
  'অন্যান্য মানবিক কার্যক্রম',
];

const PAGE_SIZE = 4;

export const ActivitiesPage: React.FC = () => {
  const { activities } = useDemoApp();
  const [category, setCategory] = useState('সব কার্যক্রম');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const published = activities.filter((a) => a.status === 'প্রকাশিত');
  const featured = published.find((a) => a.featured) || published[0];

  const filtered = useMemo(() => {
    return published.filter((a) => {
      if (category !== 'সব কার্যক্রম' && a.category !== category) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        if (!a.title.toLowerCase().includes(q) && !a.location.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [published, category, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div>
      <PageHeader
        title="আমাদের মানবিক কার্যক্রম"
        description="রক্তের গ্রুপিং ক্যাম্পেইন থেকে শুরু করে শীতবস্ত্র, ইফতার ও দুর্যোগকালীন ত্রাণ সহায়তা — আমাদের মাঠপর্যায়ের গল্প ও গ্যালারি।"
        breadcrumbs={[{ label: 'আমাদের কার্যক্রম' }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Featured */}
        {featured && (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 mb-8">
            <div className="lg:col-span-6 h-64 lg:h-auto bg-slate-100">
              <SmartImage src={featured.image} alt={featured.title} className="w-full h-full object-cover" />
            </div>
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center">
              <div className="text-xs font-semibold text-[#D62828] mb-2">
                বিশেষ প্রতিবেদন · {featured.category}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#102344] leading-snug">
                {featured.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {featured.excerpt}
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatBnDate(featured.date)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {featured.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  উপকারভোগী: {toBnNumber(featured.beneficiariesCount)} জন
                </span>
              </div>
              <div className="mt-6">
                <Link
                  to={`/activities/${featured.slug}`}
                  className="inline-flex px-5 py-2.5 rounded-lg bg-[#102344] text-white text-sm font-semibold hover:bg-[#1C3563] transition-colors"
                >
                  বিস্তারিত পড়ুন
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Filter bar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setPage(1);
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  category === cat
                    ? 'bg-[#D62828] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative shrink-0 lg:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="কার্যক্রম খুঁজুন..."
              className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 text-sm bg-slate-50 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="কোনো কার্যক্রম পাওয়া যায়নি"
            description="অন্য বিভাগ বা শব্দ দিয়ে পুনরায় অনুসন্ধান করুন।"
            actionLabel="সব কার্যক্রম দেখুন"
            onAction={() => {
              setCategory('সব কার্যক্রম');
              setQuery('');
              setPage(1);
            }}
          />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {paged.map((act) => (
                <article key={act.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col">
                  <div className="h-56 bg-slate-100">
                    <SmartImage src={act.image} alt={act.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs text-slate-500">
                        <span className="font-semibold text-[#D62828]">{act.category}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{formatBnDate(act.date)}</span>
                      </div>
                      <h3 className="mt-2 text-lg font-bold text-[#102344] leading-snug">{act.title}</h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{act.excerpt}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-500">{act.location}</span>
                      <Link
                        to={`/activities/${act.slug}`}
                        className="font-semibold text-[#102344] hover:text-[#D62828]"
                      >
                        সম্পূর্ণ প্রতিবেদন →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
          </>
        )}
      </div>
    </div>
  );
};
