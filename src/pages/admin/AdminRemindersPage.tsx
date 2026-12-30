import React, { useState } from 'react';
import { BellRing } from 'lucide-react';
import { useDemoApp } from '../../context/DemoAppContext';
import { StatusText } from '../../components/common/StatusText';
import { useToast } from '../../components/common/ToastProvider';
import { formatBnDate, toBnNumber } from '../../utils/format';

export const AdminRemindersPage: React.FC = () => {
  const { reminders, settings, setSettings } = useDemoApp();
  const { showToast } = useToast();
  const [tab, setTab] = useState<'সব' | 'আসন্ন' | 'প্রেরিত' | 'ব্যর্থ'>('সব');

  const filtered = reminders.filter((r) => tab === 'সব' || r.status === tab);

  const upcomingCount = reminders.filter((r) => r.status === 'আসন্ন').length;
  const sentCount = reminders.filter((r) => r.status === 'প্রেরিত').length;
  const failedCount = reminders.filter((r) => r.status === 'ব্যর্থ').length;

  const setIntervalDays = (days: 90 | 120) => {
    setSettings((prev) => ({ ...prev, reminderIntervalDays: days }));
    showToast(`ডেমো রিমাইন্ডার ব্যবধান ${toBnNumber(days)} দিনে নির্ধারিত হয়েছে।`, 'info');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#682D91]">রিমাইন্ডার ব্যবস্থাপনা</h2>
          <p className="text-sm text-slate-500">৯০ বা ১২০ দিন পর স্বয়ংক্রিয় রক্তদান রিমাইন্ডার সময়সূচি (ডেমো ইন্টারফেস)।</p>
        </div>
        <div className="inline-flex items-center p-1 rounded-lg bg-slate-200/70 text-xs font-semibold">
          <button type="button" onClick={() => setIntervalDays(90)} className={`px-3.5 py-1.5 rounded-md ${settings.reminderIntervalDays === 90 ? 'bg-[#682D91] text-white' : 'text-slate-700'}`}>
            ৯০ দিন
          </button>
          <button type="button" onClick={() => setIntervalDays(120)} className={`px-3.5 py-1.5 rounded-md ${settings.reminderIntervalDays === 120 ? 'bg-[#682D91] text-white' : 'text-slate-700'}`}>
            ১২০ দিন
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="text-xs text-slate-500">আসন্ন রিমাইন্ডার</div>
          <div className="mt-2 text-3xl font-bold text-[#682D91] tabular-nums">{toBnNumber(upcomingCount)}</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="text-xs text-slate-500">প্রেরিত (ডেমো)</div>
          <div className="mt-2 text-3xl font-bold text-[#00A651] tabular-nums">{toBnNumber(sentCount)}</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="text-xs text-slate-500">ব্যর্থ (ডেমো)</div>
          <div className="mt-2 text-3xl font-bold text-[#ED1C24] tabular-nums">{toBnNumber(failedCount)}</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {(['সব', 'আসন্ন', 'প্রেরিত', 'ব্যর্থ'] as const).map((t) => (
          <button key={t} type="button" onClick={() => setTab(t)} className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${tab === t ? 'bg-[#ED1C24] text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>
            {t}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">রক্তদাতা</th>
                <th className="px-4 py-3">গ্রুপ</th>
                <th className="px-4 py-3">ব্যবধান</th>
                <th className="px-4 py-3">নির্ধারিত তারিখ</th>
                <th className="px-4 py-3">মাধ্যম</th>
                <th className="px-4 py-3">অবস্থা</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filtered.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-[#682D91]">{r.donorName}</div>
                    <div className="font-mono text-[11px] text-slate-400">{r.donorCode}</div>
                  </td>
                  <td className="px-4 py-3 font-en font-bold text-[#ED1C24]">{r.bloodGroup}</td>
                  <td className="px-4 py-3 tabular-nums">{toBnNumber(r.intervalDays)} দিন</td>
                  <td className="px-4 py-3 whitespace-nowrap">{formatBnDate(r.scheduledDate)}</td>
                  <td className="px-4 py-3 text-slate-600 inline-flex items-center gap-1"><BellRing className="w-3.5 h-3.5 text-slate-400" /> {r.channel}</td>
                  <td className="px-4 py-3"><StatusText label={r.status} variant={r.status === 'প্রেরিত' ? 'success' : r.status === 'ব্যর্থ' ? 'danger' : 'warning'} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
