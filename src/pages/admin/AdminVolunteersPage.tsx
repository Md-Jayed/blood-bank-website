import React, { useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Plus } from 'lucide-react';
import { useDemoApp } from '../../context/DemoAppContext';
import { AvatarMonogram } from '../../components/common/AvatarMonogram';
import { StatusText } from '../../components/common/StatusText';
import { Modal } from '../../components/common/Modal';
import { BD_DISTRICTS } from '../../data/locations';
import { useToast } from '../../components/common/ToastProvider';
import { toBnNumber } from '../../utils/format';

export const AdminVolunteersPage: React.FC = () => {
  const { volunteers, setVolunteers, addLog } = useDemoApp();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', role: 'ক্যাম্পাস স্বেচ্ছাসেবক', district: 'ঢাকা', points: 100 });

  const chartData = volunteers.slice(0, 6).map((v) => ({ name: v.name.split(' ')[0], points: v.points }));

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setVolunteers((prev) => [
      {
        id: `vol-${Date.now()}`,
        name: form.name,
        role: form.role,
        district: form.district,
        upazila: 'সদর',
        joinedDate: new Date().toISOString().slice(0, 10),
        points: form.points,
        campaignsAttended: 1,
        bloodDrivesLed: 0,
        status: 'সক্রিয়',
        avatarColor: '#102344',
      },
      ...prev,
    ]);
    addLog('স্বেচ্ছাসেবক যুক্ত', 'স্বেচ্ছাসেবক', form.name);
    showToast('নতুন স্বেচ্ছাসেবক ডেমো তালিকায় যুক্ত হয়েছে।', 'success');
    setOpen(false);
    setForm({ name: '', role: 'ক্যাম্পাস স্বেচ্ছাসেবক', district: 'ঢাকা', points: 100 });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#102344]">স্বেচ্ছাসেবক ব্যবস্থাপনা</h2>
          <p className="text-sm text-slate-500">স্বেচ্ছাসেবকদের তালিকা, পয়েন্ট এবং পারফরম্যান্স পরিসংখ্যান।</p>
        </div>
        <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#D62828] hover:bg-[#A4161A] text-white text-sm font-semibold">
          <Plus className="w-4 h-4" /> নতুন স্বেচ্ছাসেবক
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h3 className="text-sm font-bold text-[#102344] mb-4">স্বেচ্ছাসেবক অবদান পয়েন্ট (ডেমো)</h3>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="points" name="পয়েন্ট" fill="#102344" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">স্বেচ্ছাসেবক</th>
                <th className="px-4 py-3">দায়িত্ব</th>
                <th className="px-4 py-3">জেলা</th>
                <th className="px-4 py-3">ক্যাম্পেইন</th>
                <th className="px-4 py-3">পয়েন্ট</th>
                <th className="px-4 py-3">অবস্থা</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {volunteers.map((v) => (
                <tr key={v.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <AvatarMonogram name={v.name} color={v.avatarColor} size="sm" />
                      <span className="font-semibold text-[#102344]">{v.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{v.role}</td>
                  <td className="px-4 py-3 text-slate-600">{v.district}</td>
                  <td className="px-4 py-3 tabular-nums">{toBnNumber(v.campaignsAttended)}টি</td>
                  <td className="px-4 py-3 font-bold text-[#D62828] tabular-nums">{toBnNumber(v.points)}</td>
                  <td className="px-4 py-3"><StatusText label={v.status} variant={v.status === 'সক্রিয়' ? 'success' : 'warning'} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="নতুন স্বেচ্ছাসেবক যুক্ত করুন">
        <form onSubmit={handleAdd} className="space-y-4 text-sm">
          <input type="text" required placeholder="পূর্ণ নাম" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-200" />
          <input type="text" placeholder="দায়িত্ব" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-200" />
          <div className="grid grid-cols-2 gap-3">
            <select value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} className="h-10 px-3 rounded-lg border border-slate-200 bg-white">
              {BD_DISTRICTS.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
            </select>
            <input type="number" min={0} value={form.points} onChange={(e) => setForm({ ...form, points: Number(e.target.value) })} className="h-10 px-3 rounded-lg border border-slate-200 tabular-nums" />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold">বাতিল</button>
            <button type="submit" className="px-5 py-2 rounded-lg bg-[#D62828] text-white text-xs font-semibold">যুক্ত করুন</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
