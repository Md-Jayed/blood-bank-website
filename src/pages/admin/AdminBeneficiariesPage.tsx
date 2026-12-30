import React, { useState } from 'react';
import { AlertTriangle, Plus } from 'lucide-react';
import { useDemoApp } from '../../context/DemoAppContext';
import { BD_DISTRICTS } from '../../data/locations';
import { Modal } from '../../components/common/Modal';
import { useToast } from '../../components/common/ToastProvider';
import { Beneficiary } from '../../types';
import { formatBnDate, toBnNumber } from '../../utils/format';

export const AdminBeneficiariesPage: React.FC = () => {
  const { beneficiaries, setBeneficiaries, addLog } = useDemoApp();
  const { showToast } = useToast();
  const [project, setProject] = useState('সব');
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    maskedName: '',
    project: 'শীতবস্ত্র বিতরণ' as Beneficiary['project'],
    district: 'রংপুর',
    note: '',
  });

  const filtered = beneficiaries.filter((b) => project === 'সব' || b.project === project);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setBeneficiaries((prev) => [
      {
        id: `ben-${Date.now()}`,
        maskedName: form.maskedName,
        maskedNid: '১৯৯*******০০',
        maskedPhone: '০১৭**-***০০০',
        project: form.project,
        district: form.district,
        upazila: 'সদর',
        lastAidDate: new Date().toISOString().slice(0, 10),
        totalAidCount: 1,
        note: form.note,
      },
      ...prev,
    ]);
    addLog('উপকারভোগী যুক্ত', 'উপকারভোগী তালিকা', form.maskedName);
    showToast('মাস্ককৃত উপকারভোগী রেকর্ড যুক্ত হয়েছে।', 'success');
    setOpen(false);
    setForm({ maskedName: '', project: 'শীতবস্ত্র বিতরণ', district: 'রংপুর', note: '' });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#682D91]">উপকারভোগী ব্যবস্থাপনা</h2>
          <p className="text-sm text-slate-500">গোপনীয়তা রক্ষার্থে সকল ব্যক্তিগত তথ্য মাস্ককৃত আকারে প্রদর্শিত হচ্ছে।</p>
        </div>
        <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#ED1C24] hover:bg-[#C41219] text-white text-sm font-semibold">
          <Plus className="w-4 h-4" /> উপকারভোগী যুক্ত
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {['সব', 'শীতবস্ত্র বিতরণ', 'ইফতার সামগ্রী বিতরণ', 'বন্যার্তদের সহায়তা', 'এতিমদের সহায়তা'].map((p) => (
          <button key={p} type="button" onClick={() => setProject(p)} className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${project === p ? 'bg-[#682D91] text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>
            {p}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">নাম (মাস্ককৃত)</th>
                <th className="px-4 py-3">NID / ফোন</th>
                <th className="px-4 py-3">প্রকল্প</th>
                <th className="px-4 py-3">জেলা</th>
                <th className="px-4 py-3">সর্বশেষ সহায়তা</th>
                <th className="px-4 py-3">যাচাই নোট</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filtered.map((b) => (
                <tr key={b.id} className={b.duplicateWarning ? 'bg-amber-50/60' : 'hover:bg-slate-50'}>
                  <td className="px-4 py-3 font-semibold text-[#682D91]">{b.maskedName}</td>
                  <td className="px-4 py-3 font-mono text-slate-500">
                    <div>{b.maskedNid}</div>
                    <div>{b.maskedPhone}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{b.project}</td>
                  <td className="px-4 py-3 text-slate-600">{b.district}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-slate-600">{formatBnDate(b.lastAidDate)} ({toBnNumber(b.totalAidCount)} বার)</td>
                  <td className="px-4 py-3">
                    {b.duplicateWarning ? (
                      <div className="inline-flex items-start gap-1.5 text-amber-800 font-medium">
                        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#F59E0B]" />
                        <span>ডুপ্লিকেট সতর্কতা: {b.note}</span>
                      </div>
                    ) : (
                      <span className="text-slate-600">{b.note}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="নতুন উপকারভোগী রেকর্ড (মাস্ককৃত ডেমো)">
        <form onSubmit={handleAdd} className="space-y-4 text-sm">
          <input type="text" required placeholder="মাস্ককৃত নাম (যেমন: মো: র*** ইসলাম)" value={form.maskedName} onChange={(e) => setForm({ ...form, maskedName: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-200" />
          <div className="grid grid-cols-2 gap-3">
            <select value={form.project} onChange={(e) => setForm({ ...form, project: e.target.value as Beneficiary['project'] })} className="h-10 px-3 rounded-lg border border-slate-200 bg-white text-xs">
              <option>শীতবস্ত্র বিতরণ</option>
              <option>ইফতার সামগ্রী বিতরণ</option>
              <option>বন্যার্তদের সহায়তা</option>
              <option>এতিমদের সহায়তা</option>
              <option>চিকিৎসা সহায়তা</option>
            </select>
            <select value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} className="h-10 px-3 rounded-lg border border-slate-200 bg-white text-xs">
              {BD_DISTRICTS.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
            </select>
          </div>
          <textarea rows={3} placeholder="সহায়তার বিবরণ" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} className="w-full p-3 rounded-lg border border-slate-200" />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold">বাতিল</button>
            <button type="submit" className="px-5 py-2 rounded-lg bg-[#ED1C24] text-white text-xs font-semibold">সংরক্ষণ</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
