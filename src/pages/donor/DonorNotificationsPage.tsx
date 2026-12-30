import React, { useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { DONOR_DEMO_NOTIFICATIONS } from '../../data/demoData';

export const DonorNotificationsPage: React.FC = () => {
  const [items, setItems] = useState(DONOR_DEMO_NOTIFICATIONS);

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#682D91]">নোটিফিকেশন</h1>
          <p className="text-sm text-slate-500 mt-1">রিমাইন্ডার ও জরুরি রক্তের আবেদনের ডেমো বার্তাসমূহ।</p>
        </div>
        <button
          type="button"
          onClick={markAllRead}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-[#682D91] hover:bg-slate-50"
        >
          <CheckCheck className="w-4 h-4" />
          <span>সব পঠিত চিহ্নিত করুন</span>
        </button>
      </div>

      <div className="space-y-3">
        {items.map((n) => (
          <div
            key={n.id}
            className={`rounded-2xl border p-5 flex gap-3.5 ${
              n.read ? 'bg-white border-slate-200' : 'bg-red-50/40 border-red-200'
            }`}
          >
            <Bell className={`w-5 h-5 shrink-0 mt-0.5 ${n.read ? 'text-slate-400' : 'text-[#ED1C24]'}`} />
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-bold text-[#682D91]">{n.title}</h2>
                <span className="text-xs text-slate-500">{n.time}</span>
              </div>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">{n.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
