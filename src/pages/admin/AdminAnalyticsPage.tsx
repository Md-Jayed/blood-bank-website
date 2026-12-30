import React, { useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
} from 'recharts';
import { Download } from 'lucide-react';
import {
  BLOOD_GROUP_DIST_DATA,
  DISTRICT_STATS_DATA,
  MONTHLY_REGISTRATION_DATA,
} from '../../data/demoData';
import { exportToCsv } from '../../utils/format';
import { useToast } from '../../components/common/ToastProvider';

export const AdminAnalyticsPage: React.FC = () => {
  const { showToast } = useToast();
  const [range, setRange] = useState<'6m' | '3m' | '1y'>('6m');

  const data = range === '3m' ? MONTHLY_REGISTRATION_DATA.slice(-3) : MONTHLY_REGISTRATION_DATA;

  const handleExport = () => {
    exportToCsv(
      'roktosetu-analytics-demo.csv',
      ['Month', 'Registered Donors', 'Completed Donations'],
      data.map((m) => [m.month, m.donors, m.donations])
    );
    showToast('ডেমো অ্যানালিটিক্স CSV ডাউনলোড হয়েছে।', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#102344]">অ্যানালিটিক্স ও প্রতিবেদন</h2>
          <p className="text-sm text-slate-500">সময়সীমা অনুযায়ী ডেমো পরিসংখ্যান বিশ্লেষণ ও CSV রিপোর্ট এক্সপোর্ট।</p>
        </div>
        <div className="flex items-center gap-2.5">
          <select value={range} onChange={(e) => setRange(e.target.value as '6m' | '3m' | '1y')} className="h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs font-semibold">
            <option value="3m">গত ৩ মাস</option>
            <option value="6m">গত ৬ মাস</option>
            <option value="1y">গত ১ বছর (ডেমো)</option>
          </select>
          <button type="button" onClick={handleExport} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#102344] text-white text-xs font-semibold hover:bg-[#1C3563]">
            <Download className="w-4 h-4" /> এক্সপোর্ট CSV
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h3 className="text-sm font-bold text-[#102344] mb-4">নিবন্ধন ও রক্তদান তুলনামূলক প্রবণতা</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="donors" name="নতুন নিবন্ধন" fill="#102344" radius={[6, 6, 0, 0]} />
              <Line type="monotone" dataKey="donations" name="সফল রক্তদান" stroke="#D62828" strokeWidth={3} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="text-sm font-bold text-[#102344] mb-4">গ্রুপভিত্তিক চাহিদা ও প্রাপ্যতা (ডেমো)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={BLOOD_GROUP_DIST_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="group" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" name="রক্তদাতা সংখ্যা" fill="#D62828" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="text-sm font-bold text-[#102344] mb-4">শীর্ষ জেলাভিত্তিক অংশগ্রহণ</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DISTRICT_STATS_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="district" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="donors" name="রক্তদাতা" fill="#102344" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
