import React, { useState } from 'react';
import { useDemoApp } from '../../context/DemoAppContext';
import { useToast } from '../../components/common/ToastProvider';
import { BD_DISTRICTS, getUpazilasByDistrict } from '../../data/locations';

export const DonorProfileSettingsPage: React.FC = () => {
  const { currentDonor, setDonors } = useDemoApp();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: currentDonor.name,
    district: currentDonor.district,
    upazila: currentDonor.upazila,
    bio: currentDonor.bio,
  });

  const upazilas = getUpazilasByDistrict(form.district);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setDonors((prev) =>
      prev.map((d, idx) =>
        idx === 0
          ? {
              ...d,
              name: form.name,
              district: form.district,
              upazila: form.upazila,
              bio: form.bio,
            }
          : d
      )
    );
    showToast('ডেমো প্রোফাইল তথ্য হালনাগাদ হয়েছে (সেশন ভিত্তিক)।', 'success');
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#102344]">আমার প্রোফাইল</h1>
        <p className="text-sm text-slate-500 mt-1">ব্যক্তিগত পরিচিতি ও এলাকা হালনাগাদ করুন (ডেমো)।</p>
      </div>

      <form onSubmit={handleSave} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">পূর্ণ নাম</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">জেলা</label>
            <select
              value={form.district}
              onChange={(e) => {
                const next = e.target.value;
                setForm({ ...form, district: next, upazila: getUpazilasByDistrict(next)[0] || '' });
              }}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm bg-white"
            >
              {BD_DISTRICTS.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">থানা / উপজেলা</label>
            <select
              value={form.upazila}
              onChange={(e) => setForm({ ...form, upazila: e.target.value })}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm bg-white"
            >
              {upazilas.map((u) => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">সংক্ষিপ্ত পরিচিতি</label>
          <textarea
            rows={4}
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            className="w-full p-3.5 rounded-lg border border-slate-200 text-sm"
          />
        </div>
        <div className="pt-2">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-lg bg-[#D62828] hover:bg-[#A4161A] text-white text-sm font-semibold"
          >
            পরিবর্তন সংরক্ষণ করুন (ডেমো)
          </button>
        </div>
      </form>
    </div>
  );
};
