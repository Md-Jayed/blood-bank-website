import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useDemoApp } from '../../context/DemoAppContext';
import { BD_DISTRICTS } from '../../data/locations';
import { Modal } from '../../components/common/Modal';
import { useToast } from '../../components/common/ToastProvider';

export const AdminDirectoryPage: React.FC = () => {
  const { directory, setDirectory, addLog } = useDemoApp();
  const { showToast } = useToast();
  const [tab, setTab] = useState<'hospital' | 'ambulance'>('hospital');
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    name: '',
    category: 'সরকারি মেডিকেল কলেজ',
    district: 'ঢাকা',
    address: '',
    samplePhone: '02-0000-0999 (নমুনা)',
  });

  const filtered = directory.filter((d) => d.type === tab);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setDirectory((prev) => [
      {
        id: `dir-${Date.now()}`,
        type: tab,
        name: form.name,
        category: form.category,
        district: form.district,
        address: form.address,
        samplePhone: form.samplePhone,
        available247: true,
        lat: 23.74,
        lng: 90.39,
        services: ['জরুরি সেবা (ডেমো)'],
      },
      ...prev,
    ]);
    addLog('ডিরেক্টরি যুক্ত', 'হাসপাতাল ও অ্যাম্বুলেন্স', form.name);
    showToast('নতুন নমুনা তথ্য ডিরেক্টরিতে যুক্ত হয়েছে।', 'success');
    setOpen(false);
    setForm({ name: '', category: 'সরকারি মেডিকেল কলেজ', district: 'ঢাকা', address: '', samplePhone: '02-0000-0999 (নমুনা)' });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#682D91]">হাসপাতাল ও অ্যাম্বুলেন্স ব্যবস্থাপনা</h2>
          <p className="text-sm text-slate-500">সকল যোগাযোগ নম্বর কেবল নমুনা ডেটা হিসেবে ব্যবহৃত।</p>
        </div>
        <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#ED1C24] text-white text-sm font-semibold">
          <Plus className="w-4 h-4" /> নতুন এন্ট্রি
        </button>
      </div>

      <div className="inline-flex p-1 rounded-lg bg-slate-200/70">
        <button type="button" onClick={() => setTab('hospital')} className={`px-4 py-1.5 rounded-md text-xs font-semibold ${tab === 'hospital' ? 'bg-white text-[#682D91] shadow-sm' : 'text-slate-600'}`}>হাসপাতাল</button>
        <button type="button" onClick={() => setTab('ambulance')} className={`px-4 py-1.5 rounded-md text-xs font-semibold ${tab === 'ambulance' ? 'bg-white text-[#682D91] shadow-sm' : 'text-slate-600'}`}>অ্যাম্বুলেন্স</button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">প্রতিষ্ঠানের নাম</th>
                <th className="px-4 py-3">ধরন</th>
                <th className="px-4 py-3">জেলা</th>
                <th className="px-4 py-3">নমুনা ফোন</th>
                <th className="px-4 py-3 text-right">মুছুন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-[#682D91]">{item.name}</td>
                  <td className="px-4 py-3 text-slate-600">{item.category}</td>
                  <td className="px-4 py-3 text-slate-600">{item.district}</td>
                  <td className="px-4 py-3 font-mono text-slate-500">{item.samplePhone}</td>
                  <td className="px-4 py-3 text-right">
                    <button type="button" onClick={() => { setDirectory((prev) => prev.filter((x) => x.id !== item.id)); showToast('ডেমো এন্ট্রি সরানো হয়েছে।', 'warning'); }} className="p-1.5 rounded hover:bg-red-50 text-[#ED1C24]">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={`নতুন ${tab === 'hospital' ? 'হাসপাতাল' : 'অ্যাম্বুলেন্স'} যুক্ত করুন`}>
        <form onSubmit={handleAdd} className="space-y-4 text-sm">
          <input type="text" required placeholder="নাম" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-200" />
          <div className="grid grid-cols-2 gap-3">
            <select value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} className="h-10 px-3 rounded-lg border border-slate-200 bg-white">
              {BD_DISTRICTS.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
            </select>
            <input type="text" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="h-10 px-3 rounded-lg border border-slate-200" />
          </div>
          <input type="text" required placeholder="ঠিকানা" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-200" />
          <input type="text" value={form.samplePhone} onChange={(e) => setForm({ ...form, samplePhone: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-200 font-mono" />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold">বাতিল</button>
            <button type="submit" className="px-5 py-2 rounded-lg bg-[#ED1C24] text-white text-xs font-semibold">সংরক্ষণ</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
