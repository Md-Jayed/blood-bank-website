import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BadgeCheck, Eye, Pencil, Plus, Search, Trash2, ArrowUpDown } from 'lucide-react';
import { useDemoApp } from '../../context/DemoAppContext';
import { BD_DISTRICTS, BLOOD_GROUPS, getUpazilasByDistrict } from '../../data/locations';
import { StatusText } from '../../components/common/StatusText';
import { ConfirmDialog, Modal } from '../../components/common/Modal';
import { Pagination } from '../../components/common/Pagination';
import { useToast } from '../../components/common/ToastProvider';
import { BloodGroup, Donor } from '../../types';
import { toBnNumber } from '../../utils/format';

const PAGE_SIZE = 7;

export const AdminDonorsPage: React.FC = () => {
  const [params] = useSearchParams();
  const { donors, setDonors, addLog } = useDemoApp();
  const { showToast } = useToast();

  const [query, setQuery] = useState(params.get('q') || '');
  const [group, setGroup] = useState('');
  const [district, setDistrict] = useState('');
  const [availFilter, setAvailFilter] = useState<'all' | 'yes' | 'no'>('all');
  const [verFilter, setVerFilter] = useState<'all' | 'yes' | 'no'>('all');
  const [sortAsc, setSortAsc] = useState(false);
  const [page, setPage] = useState(1);

  const [viewDonor, setViewDonor] = useState<Donor | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Donor | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Donor | null>(null);

  const [form, setForm] = useState({
    name: '',
    bloodGroup: 'O+' as BloodGroup,
    district: 'ঢাকা',
    upazila: 'ধানমন্ডি',
    totalDonations: 0,
    available: true,
    verified: false,
  });

  const filtered = useMemo(() => {
    const list = donors.filter((d) => {
      if (group && d.bloodGroup !== group) return false;
      if (district && d.district !== district) return false;
      if (availFilter === 'yes' && !d.available) return false;
      if (availFilter === 'no' && d.available) return false;
      if (verFilter === 'yes' && !d.verified) return false;
      if (verFilter === 'no' && d.verified) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        if (!d.name.toLowerCase().includes(q) && !d.donorCode.toLowerCase().includes(q)) return false;
      }
      return true;
    });
    return [...list].sort((a, b) =>
      sortAsc ? a.totalDonations - b.totalDonations : b.totalDonations - a.totalDonations
    );
  }, [donors, group, district, availFilter, verFilter, query, sortAsc]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const openAdd = () => {
    setEditing(null);
    setForm({ name: '', bloodGroup: 'O+', district: 'ঢাকা', upazila: 'ধানমন্ডি', totalDonations: 0, available: true, verified: false });
    setFormOpen(true);
  };

  const openEdit = (d: Donor) => {
    setEditing(d);
    setForm({
      name: d.name,
      bloodGroup: d.bloodGroup,
      district: d.district,
      upazila: d.upazila,
      totalDonations: d.totalDonations,
      available: d.available,
      verified: d.verified,
    });
    setFormOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (editing) {
      setDonors((prev) =>
        prev.map((d) =>
          d.id === editing.id ? { ...d, ...form, areaLabel: `${form.upazila} আনুমানিক এলাকা` } : d
        )
      );
      addLog('সম্পাদনা', 'রক্তদাতা ব্যবস্থাপনা', `${form.name} (${editing.donorCode})`);
      showToast('রক্তদাতার তথ্য ডেমো তালিকায় হালনাগাদ হয়েছে।', 'success');
    } else {
      const code = `RS-D-2026-${Math.floor(200 + Math.random() * 799)}`;
      setDonors((prev) => [
        {
          id: `dnr-${Date.now()}`,
          donorCode: code,
          name: form.name.trim(),
          nameEn: form.name.trim(),
          bloodGroup: form.bloodGroup,
          gender: 'পুরুষ',
          age: 25,
          district: form.district,
          upazila: form.upazila,
          areaLabel: `${form.upazila} আনুমানিক এলাকা`,
          lat: 23.8103,
          lng: 90.4125,
          totalDonations: form.totalDonations,
          lastDonationDate: '',
          nextEligibleDate: '—',
          available: form.available,
          verified: form.verified,
          memberSince: new Date().toISOString().slice(0, 10),
          badges: form.verified ? ['যাচাইকৃত সদস্য'] : ['নবীন রক্তদাতা'],
          bio: 'অ্যাডমিন প্যানেল থেকে যুক্ত ডেমো রক্তদাতা।',
          donationHistory: [],
          gratitudeNotes: [],
          avatarColor: '#102344',
        },
        ...prev,
      ]);
      addLog('নতুন যুক্ত', 'রক্তদাতা ব্যবস্থাপনা', `${form.name} (${code})`);
      showToast('নতুন রক্তদাতা ডেমো তালিকায় যুক্ত হয়েছে।', 'success');
    }
    setFormOpen(false);
  };

  const toggleVerify = (d: Donor) => {
    setDonors((prev) => prev.map((x) => (x.id === d.id ? { ...x, verified: !x.verified } : x)));
    addLog(d.verified ? 'যাচাই বাতিল' : 'যাচাইকরণ', 'রক্তদাতা ব্যবস্থাপনা', d.donorCode);
    showToast(`${d.name} এর যাচাই স্ট্যাটাস পরিবর্তিত হয়েছে।`, 'info');
  };

  const toggleAvailability = (d: Donor) => {
    setDonors((prev) => prev.map((x) => (x.id === d.id ? { ...x, available: !x.available } : x)));
    showToast(`${d.name} এর প্রস্তুত অবস্থা হালনাগাদ হয়েছে।`, 'info');
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setDonors((prev) => prev.filter((x) => x.id !== deleteTarget.id));
    addLog('মুছে ফেলা', 'রক্তদাতা ব্যবস্থাপনা', `${deleteTarget.name} (${deleteTarget.donorCode})`);
    showToast('রক্তদাতা ডেমো তালিকা থেকে মুছে ফেলা হয়েছে।', 'warning');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#102344]">রক্তদাতা ব্যবস্থাপনা</h2>
          <p className="text-sm text-slate-500">মোট {toBnNumber(donors.length)} জন রক্তদাতা (ডেমো ডেটাসেট)</p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#D62828] hover:bg-[#A4161A] text-white text-sm font-semibold"
        >
          <Plus className="w-4 h-4" />
          <span>নতুন রক্তদাতা</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            placeholder="নাম বা আইডি..."
            className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 text-sm bg-slate-50 focus:bg-white focus:outline-none"
          />
        </div>
        <select value={group} onChange={(e) => { setGroup(e.target.value); setPage(1); }} className="h-9 px-3 rounded-lg border border-slate-200 text-xs bg-white">
          <option value="">সকল গ্রুপ</option>
          {BLOOD_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
        <select value={district} onChange={(e) => { setDistrict(e.target.value); setPage(1); }} className="h-9 px-3 rounded-lg border border-slate-200 text-xs bg-white">
          <option value="">সকল জেলা</option>
          {BD_DISTRICTS.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
        </select>
        <select value={availFilter} onChange={(e) => setAvailFilter(e.target.value as 'all' | 'yes' | 'no')} className="h-9 px-3 rounded-lg border border-slate-200 text-xs bg-white">
          <option value="all">সব প্রস্তুত অবস্থা</option>
          <option value="yes">প্রস্তুত আছেন</option>
          <option value="no">বিশ্রামে আছেন</option>
        </select>
        <select value={verFilter} onChange={(e) => setVerFilter(e.target.value as 'all' | 'yes' | 'no')} className="h-9 px-3 rounded-lg border border-slate-200 text-xs bg-white">
          <option value="all">সব যাচাই অবস্থা</option>
          <option value="yes">যাচাইকৃত</option>
          <option value="no">অযাচাইকৃত</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 font-semibold">রক্তদাতা</th>
                <th className="px-4 py-3 font-semibold">গ্রুপ</th>
                <th className="px-4 py-3 font-semibold">অবস্থান</th>
                <th className="px-4 py-3 font-semibold">
                  <button type="button" onClick={() => setSortAsc((s) => !s)} className="inline-flex items-center gap-1 hover:text-[#102344]">
                    <span>মোট দান</span>
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="px-4 py-3 font-semibold">অবস্থা</th>
                <th className="px-4 py-3 font-semibold">যাচাই</th>
                <th className="px-4 py-3 font-semibold text-right">পদক্ষেপ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {paged.map((d) => (
                <tr key={d.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-[#102344]">{d.name}</div>
                    <div className="text-[11px] font-mono text-slate-400">{d.donorCode}</div>
                  </td>
                  <td className="px-4 py-3 font-en font-bold text-[#D62828]">{d.bloodGroup}</td>
                  <td className="px-4 py-3 text-slate-600">{d.upazila}, {d.district}</td>
                  <td className="px-4 py-3 font-semibold tabular-nums">{toBnNumber(d.totalDonations)} বার</td>
                  <td className="px-4 py-3">
                    <button type="button" onClick={() => toggleAvailability(d)} className="hover:underline">
                      <StatusText label={d.available ? 'প্রস্তুত' : 'বিশ্রামে'} variant={d.available ? 'success' : 'warning'} />
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleVerify(d)}
                      className={`inline-flex items-center gap-1 font-semibold ${d.verified ? 'text-[#16A34A]' : 'text-slate-400 hover:text-[#102344]'}`}
                    >
                      <BadgeCheck className="w-4 h-4" />
                      <span>{d.verified ? 'যাচাইকৃত' : 'যাচাই করুন'}</span>
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button type="button" onClick={() => setViewDonor(d)} className="p-1.5 rounded hover:bg-slate-100 text-slate-600" aria-label="দেখুন"><Eye className="w-4 h-4" /></button>
                      <button type="button" onClick={() => openEdit(d)} className="p-1.5 rounded hover:bg-slate-100 text-slate-600" aria-label="সম্পাদনা"><Pencil className="w-4 h-4" /></button>
                      <button type="button" onClick={() => setDeleteTarget(d)} className="p-1.5 rounded hover:bg-red-50 text-[#D62828]" aria-label="মুছে ফেলুন"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />

      {/* View Modal */}
      <Modal open={Boolean(viewDonor)} onClose={() => setViewDonor(null)} title={viewDonor?.name || ''} subtitle={viewDonor?.donorCode}>
        {viewDonor && (
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-slate-100"><span className="text-slate-500">রক্তের গ্রুপ</span><strong className="text-[#D62828] font-en">{viewDonor.bloodGroup}</strong></div>
            <div className="flex justify-between py-2 border-b border-slate-100"><span className="text-slate-500">অবস্থান</span><strong>{viewDonor.upazila}, {viewDonor.district}</strong></div>
            <div className="flex justify-between py-2 border-b border-slate-100"><span className="text-slate-500">মোট দান</span><strong>{toBnNumber(viewDonor.totalDonations)} বার</strong></div>
            <p className="text-xs text-slate-600 pt-1">{viewDonor.bio}</p>
          </div>
        )}
      </Modal>

      {/* Add/Edit Modal */}
      <Modal open={formOpen} onClose={() => setFormOpen(false)} title={editing ? 'রক্তদাতা সম্পাদনা' : 'নতুন রক্তদাতা যুক্ত করুন'}>
        <form onSubmit={handleSave} className="space-y-4 text-sm">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">নাম *</label>
            <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-200" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">গ্রুপ</label>
              <select value={form.bloodGroup} onChange={(e) => setForm({ ...form, bloodGroup: e.target.value as BloodGroup })} className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white font-en">
                {BLOOD_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">মোট দান</label>
              <input type="number" min={0} value={form.totalDonations} onChange={(e) => setForm({ ...form, totalDonations: Number(e.target.value) })} className="w-full h-10 px-3 rounded-lg border border-slate-200 tabular-nums" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">জেলা</label>
              <select
                value={form.district}
                onChange={(e) => {
                  const nd = e.target.value;
                  setForm({ ...form, district: nd, upazila: getUpazilasByDistrict(nd)[0] || '' });
                }}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white"
              >
                {BD_DISTRICTS.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">থানা / উপজেলা</label>
              <select value={form.upazila} onChange={(e) => setForm({ ...form, upazila: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white">
                {getUpazilasByDistrict(form.district).map((u) => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-5 pt-1 text-xs">
            <label className="inline-flex items-center gap-2"><input type="checkbox" checked={form.available} onChange={(e) => setForm({ ...form, available: e.target.checked })} /> রক্তদানে প্রস্তুত</label>
            <label className="inline-flex items-center gap-2"><input type="checkbox" checked={form.verified} onChange={(e) => setForm({ ...form, verified: e.target.checked })} /> যাচাইকৃত</label>
          </div>
          <div className="flex justify-end gap-2 pt-3">
            <button type="button" onClick={() => setFormOpen(false)} className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold">বাতিল</button>
            <button type="submit" className="px-5 py-2 rounded-lg bg-[#D62828] text-white text-xs font-semibold">সংরক্ষণ করুন</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="রক্তদাতা মুছে ফেলবেন?"
        description={`আপনি কি নিশ্চিতভাবে "${deleteTarget?.name}" এর ডেমো রেকর্ডটি তালিকা থেকে মুছে ফেলতে চান?`}
        confirmLabel="হ্যাঁ, মুছে ফেলুন"
      />
    </div>
  );
};
