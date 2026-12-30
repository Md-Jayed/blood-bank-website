import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Bell, Calendar, Droplets, CheckCircle2, ArrowRight } from 'lucide-react';
import { useDemoApp } from '../../context/DemoAppContext';
import { DONOR_DEMO_NOTIFICATIONS } from '../../data/demoData';
import { formatBnDate, toBnNumber } from '../../utils/format';

export const DonorOverviewPage: React.FC = () => {
  const { currentDonor, toggleCurrentDonorAvailability } = useDemoApp();

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#102344]">স্বাগতম, {currentDonor.name}</h1>
          <p className="text-sm text-slate-500 mt-1">
            রক্তদাতা আইডি: <span className="font-mono">{currentDonor.donorCode}</span> · এটি প্রদর্শনের জন্য ডেমো ড্যাশবোর্ড।
          </p>
        </div>
        <button
          type="button"
          onClick={toggleCurrentDonorAvailability}
          className={`px-4 py-2.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
            currentDonor.available
              ? 'bg-emerald-50 text-[#16A34A] border border-emerald-200 hover:bg-emerald-100'
              : 'bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100'
          }`}
        >
          অবস্থা পরিবর্তন: {currentDonor.available ? 'রক্তদানে প্রস্তুত' : 'বিশ্রামে আছেন'}
        </button>
      </div>

      {/* 4 Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="text-xs text-slate-500">আমার রক্তের গ্রুপ</div>
          <div className="mt-2 text-3xl font-bold text-[#D62828] font-en">{currentDonor.bloodGroup}</div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="text-xs text-slate-500">মোট রক্তদান</div>
          <div className="mt-2 text-3xl font-bold text-[#102344] tabular-nums">{toBnNumber(currentDonor.totalDonations)} বার</div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="text-xs text-slate-500">বর্তমান অবস্থা</div>
          <div className={`mt-2 text-lg font-bold ${currentDonor.available ? 'text-[#16A34A]' : 'text-[#D97706]'}`}>
            {currentDonor.available ? 'প্রস্তুত আছেন' : 'বিশ্রামে আছেন'}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="text-xs text-slate-500">পরবর্তী রিমাইন্ডার</div>
          <div className="mt-2 text-base font-bold text-[#102344]">{formatBnDate(currentDonor.nextEligibleDate)}</div>
        </div>
      </div>

      {/* Profile completion */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="text-base font-bold text-[#102344]">প্রোফাইল সম্পূর্ণতা</h2>
            <p className="text-xs text-slate-500">সঠিক তথ্য যাচাইকৃত রক্তদাতা হিসেবে দ্রুত সংযোগ নিশ্চিত করে।</p>
          </div>
          <span className="text-lg font-bold text-[#16A34A] tabular-nums">৮৫%</span>
        </div>
        <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
          <div className="h-full bg-[#16A34A] rounded-full w-[85%]" />
        </div>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" /> রক্তের গ্রুপ নিশ্চিত</span>
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" /> এলাকা যুক্ত হয়েছে</span>
          <Link to="/donor-dashboard/profile" className="text-[#D62828] font-semibold hover:underline">
            বাকি তথ্য হালনাগাদ করুন →
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Timeline */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-[#102344]">সাম্প্রতিক রক্তদানের ইতিহাস</h2>
            <Link to="/donor-dashboard/donations" className="text-xs font-semibold text-[#D62828] inline-flex items-center gap-1">
              <span>সব দেখুন</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {currentDonor.donationHistory.map((d) => (
              <div key={d.id} className="py-3.5 flex items-start justify-between gap-4">
                <div className="flex gap-3">
                  <div className="w-9 h-9 rounded-lg bg-red-50 text-[#D62828] flex items-center justify-center shrink-0">
                    <Droplets className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#102344]">{d.hospital}</div>
                    <div className="text-xs text-slate-500">{d.patientType} · {d.district}</div>
                  </div>
                </div>
                <div className="text-xs text-slate-500 whitespace-nowrap flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatBnDate(d.date)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Badges & Notifications */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="text-base font-bold text-[#102344] mb-3 inline-flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#F59E0B]" />
              <span>অর্জিত সম্মাননা</span>
            </h2>
            <div className="space-y-2 text-sm text-slate-700">
              {currentDonor.badges.map((b) => (
                <div key={b} className="flex items-center gap-2 py-1">
                  <Award className="w-4 h-4 text-[#D62828]" />
                  <span className="font-medium">{b}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-[#102344] inline-flex items-center gap-1.5">
                <Bell className="w-4 h-4 text-[#D62828]" />
                <span>সাম্প্রতিক বিজ্ঞপ্তি</span>
              </h2>
              <Link to="/donor-dashboard/notifications" className="text-xs font-semibold text-[#D62828]">সব</Link>
            </div>
            <div className="space-y-3 text-xs">
              {DONOR_DEMO_NOTIFICATIONS.slice(0, 2).map((n) => (
                <div key={n.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="font-bold text-[#102344]">{n.title}</div>
                  <p className="text-slate-600 mt-0.5 leading-relaxed">{n.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
