import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import { BrandLogo } from '../../components/common/BrandLogo';

export const ForgotPasswordPage: React.FC = () => {
  const [value, setValue] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F7FB] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 p-7 sm:p-9">
        <Link to="/" className="inline-block mb-6">
          <BrandLogo />
        </Link>
        <h1 className="text-2xl font-bold text-[#682D91]">পাসওয়ার্ড পুনরুদ্ধার</h1>
        <p className="mt-1.5 text-sm text-slate-500">
          আপনার নিবন্ধিত ইমেইল বা মোবাইল নম্বর লিখুন (ডেমো ইন্টারফেস — কোনো SMS বা ইমেইল পাঠানো হবে না)।
        </p>

        {sent ? (
          <div className="mt-6 p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
            <CheckCircle2 className="w-9 h-9 text-[#00A651] mx-auto" />
            <p className="text-sm font-semibold text-emerald-900">
              পাসওয়ার্ড রিসেট প্রিভিউ সম্পন্ন হয়েছে। প্রকৃত বার্তা প্রেরণ ফেজ-২ এ যুক্ত হবে।
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">মোবাইল বা ইমেইল</label>
              <input
                type="text"
                required
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="email@example.com অথবা 017XXXXXXXX"
                className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full h-11 rounded-lg bg-[#682D91] hover:bg-[#4F1F70] text-white text-sm font-semibold"
            >
              রিসেট নির্দেশনা দেখুন (ডেমো)
            </button>
          </form>
        )}

        <Link
          to="/login"
          className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#ED1C24]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>লগইন পৃষ্ঠায় ফিরুন</span>
        </Link>
      </div>
    </div>
  );
};
