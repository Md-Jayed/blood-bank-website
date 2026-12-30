import React from 'react';
import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { Plus, FileText, ArrowRight, Users, Droplets, Calendar, HeartHandshake } from 'lucide-react';
import { useDemoApp } from '../../context/DemoAppContext';
import {
  BLOOD_GROUP_DIST_DATA,
  CAMPAIGN_PERFORMANCE_DATA,
  DISTRICT_STATS_DATA,
  MONTHLY_REGISTRATION_DATA,
} from '../../data/demoData';
import { StatusText, getRequestStatusVariant } from '../../components/common/StatusText';
import { formatBnDate, toBnNumber } from '../../utils/format';

export const AdminDashboardPage: React.FC = () => {
  const { donors, bloodRequests, campaigns, volunteers, activities } = useDemoApp();

  const availableCount = donors.filter((d) => d.available).length;
  const unavailableCount = donors.length - availableCount;
  const verifiedCount = donors.filter((d) => d.verified).length;
  const totalDonations = donors.reduce((sum, d) => sum + d.totalDonations, 0);
  const pendingRequests = bloodRequests.filter((r) => r.status === 'জরুরি' || r.status === 'অপেক্ষমাণ').length;
  const activeCampaigns = campaigns.filter((c) => c.status !== 'সম্পন্ন').length;

  const kpis = [
    { label: 'মোট রক্তদাতা', value: toBnNumber(donors.length), sub: 'ডেমো রেকর্ড' },
    { label: 'প্রস্তুত রক্তদাতা', value: toBnNumber(availableCount), sub: 'রক্তদানে উপযোগী', accent: 'text-[#00A651]' },
    { label: 'বিশ্রামে থাকা দাতা', value: toBnNumber(unavailableCount), sub: 'সাময়িক বিরতি', accent: 'text-[#D97706]' },
    { label: 'যাচাইকৃত দাতা', value: toBnNumber(verifiedCount), sub: 'প্রোফাইল নিশ্চিত' },
    { label: 'সফল রক্তদান', value: toBnNumber(totalDonations), sub: 'সর্বমোট বার' },
    { label: 'অপেক্ষমাণ আবেদন', value: toBnNumber(pendingRequests), sub: 'দ্রুত ব্যবস্থা প্রয়োজন', accent: 'text-[#ED1C24]' },
    { label: 'সক্রিয় ক্যাম্পেইন', value: toBnNumber(activeCampaigns), sub: 'আসন্ন ও চলমান' },
    { label: 'মোট স্বেচ্ছাসেবক', value: toBnNumber(volunteers.length), sub: 'সক্রিয় দল' },
  ];

  return (
    <div className="space-y-6">
      {/* Header + Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#682D91]">প্রশাসনিক ড্যাশবোর্ড ওভারভিউ</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            ফ্রন্টএন্ড ডেমো ডেটার ভিত্তিতে তাৎক্ষণিক পরিসংখ্যান ও বিশ্লেষণ।
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/admin/donors"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#682D91] text-white text-xs font-semibold hover:bg-[#4F1F70] whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>রক্তদাতা যুক্ত করুন</span>
          </Link>
          <Link
            to="/admin/activities"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#ED1C24] text-white text-xs font-semibold hover:bg-[#C41219] whitespace-nowrap"
          >
            <FileText className="w-4 h-4" />
            <span>নতুন পোস্ট লিখুন</span>
          </Link>
        </div>
      </div>

      {/* 8 KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <div key={k.label} className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
            <div className="text-xs font-medium text-slate-500">{k.label}</div>
            <div className={`mt-2 text-2xl sm:text-3xl font-bold tabular-nums ${k.accent || 'text-[#682D91]'}`}>
              {k.value}
            </div>
            <div className="mt-1 text-[11px] text-slate-400">{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="text-sm font-bold text-[#682D91] mb-4">মাসিক রক্তদাতা নিবন্ধন (ডেমো)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_REGISTRATION_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="donors" name="নতুন রক্তদাতা" stroke="#682D91" fill="#682D91" fillOpacity={0.12} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="text-sm font-bold text-[#682D91] mb-4">রক্তের গ্রুপ অনুযায়ী বিভাজন</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={BLOOD_GROUP_DIST_DATA} dataKey="count" nameKey="group" cx="50%" cy="50%" innerRadius={48} outerRadius={82} paddingAngle={2}>
                  {BLOOD_GROUP_DIST_DATA.map((entry) => (
                    <Cell key={entry.group} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="text-sm font-bold text-[#682D91] mb-4">জেলাভিত্তিক রক্তদাতা পরিসংখ্যান</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DISTRICT_STATS_DATA} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis type="category" dataKey="district" width={62} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="donors" name="রক্তদাতা" fill="#ED1C24" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="text-sm font-bold text-[#682D91] mb-4">মাসিক রক্তদান প্রবণতা</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MONTHLY_REGISTRATION_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line type="monotone" dataKey="donations" name="রক্তদান" stroke="#ED1C24" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="text-sm font-bold text-[#682D91] mb-4">ক্যাম্পেইন পারফরম্যান্স</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CAMPAIGN_PERFORMANCE_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="target" name="লক্ষ্য" fill="#CBD5E1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="participants" name="অংশগ্রহণকারী" fill="#682D91" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#682D91] inline-flex items-center gap-2">
              <Droplets className="w-4 h-4 text-[#ED1C24]" />
              <span>সাম্প্রতিক রক্তের আবেদন</span>
            </h3>
            <Link to="/admin/blood-requests" className="text-xs font-semibold text-[#ED1C24] inline-flex items-center gap-1">
              <span>সব দেখুন</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-xs text-slate-500">
                <tr>
                  <th className="px-4 py-2.5">রোগী</th>
                  <th className="px-4 py-2.5">গ্রুপ</th>
                  <th className="px-4 py-2.5">জেলা</th>
                  <th className="px-4 py-2.5">অবস্থা</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {bloodRequests.slice(0, 5).map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-[#682D91]">{r.patientName}</td>
                    <td className="px-4 py-3 font-en font-bold text-[#ED1C24]">{r.bloodGroup}</td>
                    <td className="px-4 py-3 text-slate-600">{r.district}</td>
                    <td className="px-4 py-3"><StatusText label={r.status} variant={getRequestStatusVariant(r.status)} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-[#682D91] inline-flex items-center gap-2">
                <Users className="w-4 h-4 text-[#682D91]" />
                <span>সাম্প্রতিক নিবন্ধিত রক্তদাতা</span>
              </h3>
              <Link to="/admin/donors" className="text-xs font-semibold text-[#ED1C24]">সব</Link>
            </div>
            <div className="divide-y divide-slate-100 text-xs">
              {donors.slice(0, 4).map((d) => (
                <div key={d.id} className="py-2.5 flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-[#682D91]">{d.name}</div>
                    <div className="text-slate-500">{d.district} · {d.donorCode}</div>
                  </div>
                  <span className="font-en font-bold text-[#ED1C24]">{d.bloodGroup}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-[#682D91] inline-flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#682D91]" />
                <span>সাম্প্রতিক কার্যক্রম</span>
              </h3>
              <Link to="/admin/activities" className="text-xs font-semibold text-[#ED1C24]">সব</Link>
            </div>
            <div className="space-y-2.5 text-xs">
              {activities.slice(0, 3).map((a) => (
                <div key={a.id} className="flex items-start justify-between gap-2">
                  <span className="font-medium text-[#682D91] line-clamp-1">{a.title}</span>
                  <span className="text-slate-400 whitespace-nowrap">{formatBnDate(a.date)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick navigation cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'তহবিল ও ব্যয়', to: '/admin/finance', icon: HeartHandshake },
          { label: 'রিমাইন্ডার ব্যবস্থাপনা', to: '/admin/reminders', icon: Calendar },
          { label: 'অ্যানালিটিক্স রিপোর্ট', to: '/admin/analytics', icon: Droplets },
          { label: 'ওয়েবসাইট সেটিংস', to: '/admin/settings', icon: Users },
        ].map((q) => (
          <Link key={q.to} to={q.to} className="bg-white rounded-xl border border-slate-200 p-4 text-xs font-semibold text-[#682D91] hover:border-[#ED1C24]/50 flex items-center justify-between transition-colors">
            <span>{q.label}</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
          </Link>
        ))}
      </div>
    </div>
  );
};
