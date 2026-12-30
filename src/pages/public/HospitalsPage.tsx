import React, { useMemo, useState } from 'react';
import { Hospital, Ambulance, PhoneCall, MapPin, List, Map as MapIcon, Search } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { AreaMap } from '../../components/common/AreaMap';
import { EmptyState } from '../../components/common/EmptyState';
import { useDemoApp } from '../../context/DemoAppContext';
import { BD_DISTRICTS } from '../../data/locations';
import { useToast } from '../../components/common/ToastProvider';

export const HospitalsPage: React.FC = () => {
  const { directory } = useDemoApp();
  const { showToast } = useToast();
  const [tab, setTab] = useState<'hospital' | 'ambulance'>('hospital');
  const [district, setDistrict] = useState('');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  const filtered = useMemo(() => {
    return directory.filter((item) => {
      if (item.type !== tab) return false;
      if (district && item.district !== district) return false;
      if (query.trim() && !item.name.toLowerCase().includes(query.trim().toLowerCase())) return false;
      return true;
    });
  }, [directory, tab, district, query]);

  const mapMarkers = filtered.map((d) => ({
    id: d.id,
    lat: d.lat,
    lng: d.lng,
    title: d.name,
    subtitle: d.address,
    meta: d.samplePhone,
    color: d.type === 'hospital' ? '#102344' : '#D62828',
  }));

  return (
    <div>
      <PageHeader
        title="হাসপাতাল ও অ্যাম্বুলেন্স ডিরেক্টরি"
        description="এখানে প্রদর্শিত সকল নাম ও ফোন নম্বর কেবল প্রদর্শনের উদ্দেশ্যে তৈরি নমুনা (Sample) তথ্য।"
        breadcrumbs={[{ label: 'হাসপাতাল ও অ্যাম্বুলেন্স' }]}
        action={
          <div className="inline-flex items-center p-1 rounded-lg bg-slate-100 border border-slate-200">
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md ${
                viewMode === 'list' ? 'bg-white text-[#102344] shadow-sm' : 'text-slate-600'
              }`}
            >
              <List className="w-3.5 h-3.5" /> তালিকা
            </button>
            <button
              type="button"
              onClick={() => setViewMode('map')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md ${
                viewMode === 'map' ? 'bg-white text-[#102344] shadow-sm' : 'text-slate-600'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" /> মানচিত্র
            </button>
          </div>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
          সতর্কীকরণ: নিচের ফোন নম্বরগুলো নমুনা ডেটা — বাস্তব জরুরি সেবার জন্য এগুলো ব্যবহার করবেন না।
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 mb-6 flex flex-col md:flex-row gap-3.5 md:items-center justify-between">
          <div className="inline-flex p-1 rounded-lg bg-slate-100 w-fit">
            <button
              type="button"
              onClick={() => setTab('hospital')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors ${
                tab === 'hospital' ? 'bg-[#102344] text-white' : 'text-slate-700'
              }`}
            >
              <Hospital className="w-4 h-4" />
              হাসপাতাল
            </button>
            <button
              type="button"
              onClick={() => setTab('ambulance')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors ${
                tab === 'ambulance' ? 'bg-[#D62828] text-white' : 'text-slate-700'
              }`}
            >
              <Ambulance className="w-4 h-4" />
              অ্যাম্বুলেন্স সেবা
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="নাম খুঁজুন..."
                className="h-9 pl-9 pr-3 rounded-lg border border-slate-200 text-sm bg-slate-50 focus:bg-white focus:outline-none"
              />
            </div>
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="h-9 px-3 rounded-lg border border-slate-200 text-sm bg-white"
            >
              <option value="">সকল জেলা</option>
              {BD_DISTRICTS.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="কোনো তথ্য পাওয়া যায়নি"
            description="অন্য জেলা নির্বাচন করুন অথবা অনুসন্ধান শব্দ পরিবর্তন করুন।"
            actionLabel="ফিল্টার রিসেট"
            onAction={() => {
              setDistrict('');
              setQuery('');
            }}
          />
        ) : viewMode === 'map' ? (
          <AreaMap markers={mapMarkers} heightClass="h-[460px]" />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-semibold text-[#D62828]">{item.category} · {item.district}</div>
                      <h3 className="mt-1 text-lg font-bold text-[#102344]">{item.name}</h3>
                    </div>
                    {item.available247 && (
                      <span className="text-xs font-semibold text-[#16A34A] whitespace-nowrap">২৪ ঘণ্টা সেবা</span>
                    )}
                  </div>
                  <div className="mt-3 text-xs text-slate-600 flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                    <span>{item.address}</span>
                  </div>
                  <div className="mt-3 text-xs text-slate-500">
                    সেবাসমূহ: {item.services.join(' · ')}
                  </div>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="text-xs font-mono font-semibold text-[#102344]">{item.samplePhone}</span>
                  <button
                    type="button"
                    onClick={() =>
                      showToast('এটি একটি নমুনা ফোন নম্বর। কোনো বাস্তব কল করা হয়নি।', 'info')
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#102344] hover:bg-[#1C3563] text-white text-xs font-semibold transition-colors"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>কল করুন (নমুনা)</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
