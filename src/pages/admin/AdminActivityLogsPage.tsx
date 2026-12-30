import React, { useState } from 'react';
import { useDemoApp } from '../../context/DemoAppContext';
import { formatBnDate } from '../../utils/format';

export const AdminActivityLogsPage: React.FC = () => {
  const { logs } = useDemoApp();
  const [moduleFilter, setModuleFilter] = useState('সব');

  const modules = ['সব', ...Array.from(new Set(logs.map((l) => l.module)))];
  const filtered = logs.filter((l) => moduleFilter === 'সব' || l.module === moduleFilter);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#102344]">অ্যাক্টিভিটি লগ (অডিট ট্রেইল)</h2>
          <p className="text-sm text-slate-500">বর্তমান সেশনে সম্পন্ন ডেমো পরিবর্তনসমূহের রেকর্ড।</p>
        </div>
        <select value={moduleFilter} onChange={(e) => setModuleFilter(e.target.value)} className="h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs">
          {modules.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">ব্যবহারকারী</th>
                <th className="px-4 py-3">কাজ (Action)</th>
                <th className="px-4 py-3">মডিউল</th>
                <th className="px-4 py-3">রেকর্ড</th>
                <th className="px-4 py-3">তারিখ</th>
                <th className="px-4 py-3 text-right">সময়</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filtered.map((l) => (
                <tr key={l.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-[#102344]">{l.user}</div>
                    <div className="text-[11px] font-en text-slate-400">{l.role}</div>
                  </td>
                  <td className="px-4 py-3 font-semibold text-[#D62828]">{l.action}</td>
                  <td className="px-4 py-3 text-slate-700">{l.module}</td>
                  <td className="px-4 py-3 text-slate-600">{l.record}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-slate-500">{formatBnDate(l.date)}</td>
                  <td className="px-4 py-3 text-right font-mono text-slate-500">{l.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
