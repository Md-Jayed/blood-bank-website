import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, FileText } from 'lucide-react';
import { useDemoApp } from '../../context/DemoAppContext';
import { BLOOD_GROUPS } from '../../data/locations';
import { Modal } from '../../components/common/Modal';
import { useToast } from '../../components/common/ToastProvider';
import { BloodGroup } from '../../types';
import { formatBnDate } from '../../utils/format';

export const AdminBloodReportsPage: React.FC = () => {
  const { bloodReports, setBloodReports, addLog } = useDemoApp();
  const { showToast } = useToast();
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  const [form, setForm] = useState({
    participantName: '',
    mobile: '',
    bloodGroup: 'O+' as BloodGroup,
    campaignName: 'ঢাকা বিশ্ববিদ্যালয় গ্রুপিং ক্যাম্প ২০২৬',
  });

  const filtered = bloodReports.filter(
    (r) =>
      r.tokenNumber.toLowerCase().includes(query.toLowerCase()) ||
      r.participantName.toLowerCase().includes(query.toLowerCase()) ||
      r.searchMobileSuffix.includes(query)
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const token = `RS-BG-${Math.floor(1100 + Math.random() * 8900)}`;
    setBloodReports((prev) => [
      {
        id: `rep-${Date.now()}`,
        tokenNumber: token,
        participantName: form.participantName,
        maskedMobile: form.mobile.length >= 6 ? `${form.mobile.slice(0, 3)}XX-XXX${form.mobile.slice(-3)}` : '০১৭XX-XXX০০০',
        searchMobileSuffix: form.mobile || '01700000000',
        bloodGroup: form.bloodGroup,
        rhFactor: form.bloodGroup.includes('-') ? 'নেগেটিভ' : 'পজিটিভ',
        campaignName: form.campaignName,
        campaignDate: new Date().toISOString().slice(0, 10),
        venue: 'ঢাকা',
        verifiedBy: 'মেডিকেল টেকনোলজিস্ট প্যানেল (ডেমো)',
      },
      ...prev,
    ]);
    addLog('ব্লাড রিপোর্ট যুক্ত', 'ব্লাড রিপোর্ট', `${token} (${form.bloodGroup})`);
    showToast(`নতুন ডেমো রিপোর্ট তৈরি হয়েছে: টোকেন ${token}`, 'success');
    setModalOpen(false);
    setForm({ ...form, participantName: '', mobile: '' });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#682D91]">ব্লাড রিপোর্ট ব্যবস্থাপনা</h2>
          <p className="text-sm text-slate-500">ক্যাম্পেইনে অংশগ্রহণকারীদের টোকেন ও রক্তের গ্রুপ ফলাফল।</p>
        </div>
        <button type="button" onClick={() => setModalOpen(true)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#ED1C24] hover:bg-[#C41219] text-white text-sm font-semibold">
          <Plus className="w-4 h-4" /> অংশগ্রহণকারী যুক্ত
        </button>
      </div>

      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="টোকেন, নাম বা মোবাইল..."
          className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 bg-white text-sm"
        />
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">টোকেন</th>
                <th className="px-4 py-3">নাম</th>
                <th className="px-4 py-3">মোবাইল (মাস্ককৃত)</th>
                <th className="px-4 py-3">গ্রুপ</th>
                <th className="px-4 py-3">ক্যাম্পেইন</th>
                <th className="px-4 py-3">তারিখ</th>
                <th className="px-4 py-3 text-right">রিপোর্ট</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filtered.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono font-semibold text-[#682D91]">{r.tokenNumber}</td>
                  <td className="px-4 py-3 font-medium text-[#682D91]">{r.participantName}</td>
                  <td className="px-4 py-3 font-mono text-slate-500">{r.maskedMobile}</td>
                  <td className="px-4 py-3 font-en font-bold text-[#ED1C24]">{r.bloodGroup}</td>
                  <td className="px-4 py-3 text-slate-600">{r.campaignName}</td>
                  <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{formatBnDate(r.campaignDate)}</td>
                  <td className="px-4 py-3 text-right">
                    <Link to="/blood-report" className="inline-flex items-center gap-1 text-[#682D91] font-semibold hover:text-[#ED1C24]">
                      <FileText className="w-3.5 h-3.5" /> দেখুন
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="নতুন ব্লাড রিপোর্ট যুক্ত করুন (ডেমো)">
        <form onSubmit={handleAdd} className="space-y-4 text-sm">
          <div>
            <label className="block text-xs font-semibold mb-1">অংশগ্রহণকারীর নাম *</label>
            <input type="text" required value={form.participantName} onChange={(e) => setForm({ ...form, participantName: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-200" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">মোবাইল নম্বর *</label>
              <input type="tel" required value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-200 font-en" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">রক্তের গ্রুপ</label>
              <select value={form.bloodGroup} onChange={(e) => setForm({ ...form, bloodGroup: e.target.value as BloodGroup })} className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white font-en">
                {BLOOD_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">ক্যাম্পেইনের নাম</label>
            <input type="text" value={form.campaignName} onChange={(e) => setForm({ ...form, campaignName: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-200" />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold">বাতিল</button>
            <button type="submit" className="px-5 py-2 rounded-lg bg-[#ED1C24] text-white text-xs font-semibold">তৈরি করুন</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
