import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Plus } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { SmartImage } from '../../components/common/SmartImage';
import { StatusText } from '../../components/common/StatusText';
import { useDemoApp } from '../../context/DemoAppContext';
import { useToast } from '../../components/common/ToastProvider';
import { formatBnDate, toBnNumber } from '../../utils/format';

export const CampaignsPage: React.FC = () => {
  const { campaigns, setCampaigns } = useDemoApp();
  const { showToast } = useToast();
  const [statusFilter, setStatusFilter] = useState('সব');
  const [categoryFilter, setCategoryFilter] = useState('সব');

  const filtered = useMemo(() => {
    return campaigns.filter((c) => {
      if (statusFilter !== 'সব' && c.status !== statusFilter) return false;
      if (categoryFilter !== 'সব' && c.category !== categoryFilter) return false;
      return true;
    });
  }, [campaigns, statusFilter, categoryFilter]);

  const handleJoin = (id: string, title: string) => {
    setCampaigns((prev) =>
      prev.map((c) => (c.id === id ? { ...c, registeredParticipants: c.registeredParticipants + 1 } : c))
    );
    showToast(`"${title}" ক্যাম্পেইনে ডেমো নিবন্ধন সম্পন্ন হয়েছে।`, 'success');
  };

  return (
    <div>
      <PageHeader
        title="ক্যাম্পেইনসমূহ"
        description="আসন্ন, চলমান ও সম্পন্ন রক্তদান এবং সচেতনতামূলক ক্যাম্পেইনের তালিকা। নিজ প্রতিষ্ঠানে ক্যাম্পেইন আয়োজন করতে আবেদন করুন।"
        breadcrumbs={[{ label: 'ক্যাম্পেইন' }]}
        action={
          <Link
            to="/campaign-application"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#ED1C24] hover:bg-[#C41219] text-white text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>ক্যাম্পেইনের আবেদন</span>
          </Link>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 bg-white p-4 rounded-2xl border border-slate-200">
          <div className="flex flex-wrap gap-2">
            {['সব', 'আসন্ন', 'চলমান', 'সম্পন্ন'].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatusFilter(s)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  statusFilter === s ? 'bg-[#682D91] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="h-9 px-3 rounded-lg border border-slate-200 text-xs font-medium bg-white"
          >
            <option value="সব">সকল ধরন</option>
            <option value="রক্তদান ক্যাম্প">রক্তদান ক্যাম্প</option>
            <option value="গ্রুপিং ক্যাম্পেইন">গ্রুপিং ক্যাম্পেইন</option>
            <option value="সচেতনতা সেমিনার">সচেতনতা সেমিনার</option>
            <option value="ত্রাণ বিতরণ">ত্রাণ বিতরণ</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((cmp) => (
            <article key={cmp.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col">
              <div className="h-44 bg-slate-100">
                <SmartImage src={cmp.image} alt={cmp.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-slate-500">{cmp.category}</span>
                    <StatusText
                      label={cmp.status}
                      variant={cmp.status === 'চলমান' ? 'success' : cmp.status === 'আসন্ন' ? 'navy' : 'neutral'}
                      showIcon={false}
                    />
                  </div>
                  <h3 className="text-lg font-bold text-[#682D91] leading-snug">{cmp.title}</h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">{cmp.description}</p>
                  <div className="mt-3 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{cmp.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>{formatBnDate(cmp.date)} · {cmp.timeRange}</span>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="flex justify-between text-xs text-slate-600 mb-1 tabular-nums">
                      <span>অংশগ্রহণকারী</span>
                      <span className="font-semibold text-[#682D91]">
                        {toBnNumber(cmp.registeredParticipants)} / {toBnNumber(cmp.expectedParticipants)}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-[#ED1C24] rounded-full"
                        style={{
                          width: `${Math.min(100, Math.round((cmp.registeredParticipants / cmp.expectedParticipants) * 100))}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
                {cmp.status !== 'সম্পন্ন' ? (
                  <button
                    type="button"
                    onClick={() => handleJoin(cmp.id, cmp.title)}
                    className="mt-5 w-full py-2.5 rounded-lg bg-[#682D91] hover:bg-[#4F1F70] text-white text-xs font-semibold transition-colors"
                  >
                    অংশগ্রহণের নিবন্ধন (ডেমো)
                  </button>
                ) : (
                  <div className="mt-5 text-center py-2.5 rounded-lg bg-slate-50 text-xs font-semibold text-slate-600">
                    {cmp.collectedBags ? `সংগৃহীত: ${toBnNumber(cmp.collectedBags)} ব্যাগ রক্ত` : 'সফলভাবে সম্পন্ন'}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
