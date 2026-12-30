import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { List, Map as MapIcon, RotateCcw, Search } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { DonorCard } from '../../components/cards/DonorCard';
import { EmptyState } from '../../components/common/EmptyState';
import { Pagination } from '../../components/common/Pagination';
import { AreaMap } from '../../components/common/AreaMap';
import { Modal } from '../../components/common/Modal';
import { useToast } from '../../components/common/ToastProvider';
import { useDemoApp } from '../../context/DemoAppContext';
import { BD_DISTRICTS, BLOOD_GROUPS, getUpazilasByDistrict } from '../../data/locations';
import { Donor } from '../../types';

const PAGE_SIZE = 6;

export const FindDonorsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { donors, setBloodRequests, addLog } = useDemoApp();
  const { showToast } = useToast();

  const [selectedGroup, setSelectedGroup] = useState(searchParams.get('group') || '');
  const [district, setDistrict] = useState(searchParams.get('district') || '');
  const [upazila, setUpazila] = useState(searchParams.get('upazila') || '');
  const [availabilityFilter, setAvailabilityFilter] = useState<'all' | 'available' | 'unavailable'>('all');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [page, setPage] = useState(1);

  const [requestTarget, setRequestTarget] = useState<Donor | null>(null);
  const [patientName, setPatientName] = useState('');
  const [hospitalName, setHospitalName] = useState('');
  const [bags, setBags] = useState(1);
  const [note, setNote] = useState('');

  const upazilas = useMemo(() => (district ? getUpazilasByDistrict(district) : []), [district]);

  const filtered = useMemo(() => {
    return donors.filter((d) => {
      if (selectedGroup && d.bloodGroup !== selectedGroup) return false;
      if (district && d.district !== district) return false;
      if (upazila && d.upazila !== upazila) return false;
      if (availabilityFilter === 'available' && !d.available) return false;
      if (availabilityFilter === 'unavailable' && d.available) return false;
      if (verifiedOnly && !d.verified) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        if (
          !d.name.toLowerCase().includes(q) &&
          !d.nameEn.toLowerCase().includes(q) &&
          !d.donorCode.toLowerCase().includes(q) &&
          !d.upazila.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [donors, selectedGroup, district, upazila, availabilityFilter, verifiedOnly, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const mapMarkers = useMemo(
    () =>
      filtered.map((d) => ({
        id: d.id,
        lat: d.lat,
        lng: d.lng,
        title: `${d.name} (${d.bloodGroup})`,
        subtitle: d.areaLabel,
        meta: d.available ? 'রক্তদানে প্রস্তুত (ডেমো)' : 'বিশ্রামে আছেন',
        color: d.available ? '#ED1C24' : '#F59E0B',
      })),
    [filtered]
  );

  const resetFilters = () => {
    setSelectedGroup('');
    setDistrict('');
    setUpazila('');
    setAvailabilityFilter('all');
    setVerifiedOnly(false);
    setQuery('');
    setPage(1);
  };

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestTarget || !patientName.trim() || !hospitalName.trim()) {
      showToast('রোগীর নাম ও হাসপাতালের নাম পূরণ করুন।', 'warning');
      return;
    }
    setBloodRequests((prev) => [
      {
        id: `req-${Date.now()}`,
        patientName: patientName.trim(),
        bloodGroup: requestTarget.bloodGroup,
        bags,
        hospitalName: hospitalName.trim(),
        district: requestTarget.district,
        upazila: requestTarget.upazila,
        requiredDate: new Date().toISOString().slice(0, 10),
        requiredTime: 'যত দ্রুত সম্ভব',
        contactPerson: 'পাবলিক অনুরোধকারী (ডেমো)',
        maskedPhone: '০১৭XX-XXX০০০ (ডেমো)',
        urgency: 'জরুরি',
        status: 'অপেক্ষমাণ',
        diagnosis: `নির্দিষ্ট ডোনার অনুরোধ (${requestTarget.donorCode})`,
        note,
        isEmergencyBoard: true,
        createdAt: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
    addLog('রক্তের অনুরোধ', 'রক্তদাতা ডিরেক্টরি', `${requestTarget.bloodGroup} · ${hospitalName.trim()}`);
    showToast('ডেমো অনুরোধ তালিকায় যুক্ত হয়েছে। প্রকৃত SMS/কল পাঠানো হয়নি।', 'success');
    setRequestTarget(null);
    setPatientName('');
    setHospitalName('');
    setBags(1);
    setNote('');
  };

  return (
    <div>
      <PageHeader
        title="রক্তদাতা খুঁজুন"
        description="রক্তের গ্রুপ, জেলা, উপজেলা এবং প্রস্তুত অবস্থা অনুযায়ী স্বেচ্ছাসেবী রক্তদাতাদের তালিকা দেখুন। গোপনীয়তা রক্ষার্থে কেবল আনুমানিক এলাকা ও ডেমো তথ্য প্রদর্শিত হচ্ছে।"
        breadcrumbs={[{ label: 'রক্তদাতা খুঁজুন' }]}
        action={
          <div className="inline-flex items-center p-1 rounded-lg bg-slate-100 border border-slate-200">
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                viewMode === 'list' ? 'bg-white text-[#682D91] shadow-sm' : 'text-slate-600'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>তালিকা</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('map')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                viewMode === 'map' ? 'bg-white text-[#682D91] shadow-sm' : 'text-slate-600'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>মানচিত্র</span>
            </button>
          </div>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter Panel */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 mb-8">
          <div className="mb-4">
            <span className="block text-xs font-semibold text-slate-600 mb-2">রক্তের গ্রুপ নির্বাচন করুন</span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedGroup('');
                  setPage(1);
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                  selectedGroup === ''
                    ? 'bg-[#682D91] text-white border-[#682D91]'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                সব গ্রুপ
              </button>
              {BLOOD_GROUPS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    setSelectedGroup(g);
                    setPage(1);
                  }}
                  className={`px-4 py-2 text-sm font-bold rounded-lg border transition-colors font-en ${
                    selectedGroup === g
                      ? 'bg-[#ED1C24] text-white border-[#ED1C24]'
                      : 'bg-white text-[#682D91] border-slate-200 hover:border-[#ED1C24]/50'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 pt-4 border-t border-slate-100">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="নাম বা আইডি খুঁজুন"
                className="w-full h-10 pl-9 pr-3 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#682D91] focus:outline-none"
              />
            </div>
            <select
              value={district}
              onChange={(e) => {
                setDistrict(e.target.value);
                setUpazila('');
                setPage(1);
              }}
              className="h-10 px-3 text-sm rounded-lg border border-slate-200 bg-white focus:border-[#682D91] focus:outline-none"
            >
              <option value="">সকল জেলা</option>
              {BD_DISTRICTS.map((d) => (
                <option key={d.name} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
            <select
              value={upazila}
              disabled={!district}
              onChange={(e) => {
                setUpazila(e.target.value);
                setPage(1);
              }}
              className="h-10 px-3 text-sm rounded-lg border border-slate-200 bg-white disabled:bg-slate-100 disabled:text-slate-400 focus:border-[#682D91] focus:outline-none"
            >
              <option value="">সকল থানা / উপজেলা</option>
              {upazilas.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
            <select
              value={availabilityFilter}
              onChange={(e) => {
                setAvailabilityFilter(e.target.value as 'all' | 'available' | 'unavailable');
                setPage(1);
              }}
              className="h-10 px-3 text-sm rounded-lg border border-slate-200 bg-white focus:border-[#682D91] focus:outline-none"
            >
              <option value="all">সকল অবস্থা</option>
              <option value="available">রক্তদানে প্রস্তুত</option>
              <option value="unavailable">বিশ্রামে আছেন</option>
            </select>
            <div className="flex items-center justify-between gap-2">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={verifiedOnly}
                  onChange={(e) => {
                    setVerifiedOnly(e.target.checked);
                    setPage(1);
                  }}
                  className="rounded border-slate-300 text-[#ED1C24] focus:ring-[#ED1C24]"
                />
                <span>শুধু যাচাইকৃত</span>
              </label>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#ED1C24]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>রিসেট</span>
              </button>
            </div>
          </div>
        </div>

        {/* Count */}
        <div className="mb-4 text-sm text-slate-600 flex items-center justify-between">
          <span>
            মোট <strong className="text-[#682D91] tabular-nums">{filtered.length}</strong> জন রক্তদাতা পাওয়া গেছে (ডেমো তালিকা)
          </span>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="কোনো রক্তদাতা খুঁজে পাওয়া যায়নি"
            description="অনুগ্রহ করে ফিল্টার পরিবর্তন করে পুনরায় চেষ্টা করুন অথবা জরুরি রক্তের আবেদন ফর্মটি পূরণ করুন।"
            actionLabel="সব ফিল্টার রিসেট করুন"
            onAction={resetFilters}
          />
        ) : viewMode === 'map' ? (
          <AreaMap markers={mapMarkers} heightClass="h-[480px]" />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {paged.map((donor) => (
                <DonorCard key={donor.id} donor={donor} onRequestBlood={setRequestTarget} />
              ))}
            </div>
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
          </>
        )}
      </div>

      {/* Request Blood Modal */}
      <Modal
        open={Boolean(requestTarget)}
        onClose={() => setRequestTarget(null)}
        title="রক্তের জন্য অনুরোধ পাঠান (ডেমো)"
        subtitle={
          requestTarget
            ? `${requestTarget.name} · ${requestTarget.bloodGroup} · ${requestTarget.district}`
            : undefined
        }
      >
        <form onSubmit={handleSubmitRequest} className="space-y-4">
          <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
            গোপনীয়তার কারণে দাতার ফোন নম্বর প্রকাশ করা হয় না। এই ফর্মটি জমা দিলে সেটি অ্যাডমিনের ডেমো আবেদন তালিকায় যুক্ত হবে।
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">রোগীর নাম *</label>
            <input
              type="text"
              required
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="রোগীর পূর্ণ নাম লিখুন"
              className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">হাসপাতালের নাম *</label>
              <input
                type="text"
                required
                value={hospitalName}
                onChange={(e) => setHospitalName(e.target.value)}
                placeholder="যেমন: ঢাকা মেডিকেল কলেজ"
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">প্রয়োজনীয় ব্যাগ</label>
              <input
                type="number"
                min={1}
                max={6}
                value={bags}
                onChange={(e) => setBags(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm tabular-nums"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">অতিরিক্ত তথ্য</label>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="রোগীর অবস্থা বা প্রয়োজনের সময় উল্লেখ করুন"
              className="w-full p-3 rounded-lg border border-slate-200 text-sm"
            />
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setRequestTarget(null)}
              className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700"
            >
              বাতিল
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-[#ED1C24] text-white text-sm font-semibold hover:bg-[#C41219]"
            >
              ডেমো অনুরোধ জমা দিন
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
