import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowRight } from 'lucide-react';
import { BrandLogo } from '../../components/common/BrandLogo';
import { SmartImage } from '../../components/common/SmartImage';
import { IMAGES } from '../../data/demoData';
import { useToast } from '../../components/common/ToastProvider';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || password.length < 4) {
      setError('সঠিক মোবাইল/ইমেইল এবং পাসওয়ার্ড দিন (ডেমো প্রিভিউর জন্য যেকোনো ৪+ অক্ষর)।');
      return;
    }
    setError('');
    showToast('ডেমো লগইন প্রিভিউ চালু হয়েছে (প্রকৃত অথেনটিকেশন সংযুক্ত নয়)।', 'info');
    navigate('/donor-dashboard');
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#F8F7FB]">
      <div className="hidden lg:block lg:col-span-6 relative bg-[#682D91]">
        <SmartImage src={IMAGES.heroDonation} alt="এইচবিবি ওয়েলফেয়ার অ্যাসোসিয়েশন" className="w-full h-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#682D91] via-[#682D91]/50 to-transparent" />
        <div className="absolute bottom-12 left-12 right-12 text-white">
          <BrandLogo variant="light" />
          <h2 className="mt-6 text-3xl font-bold leading-snug">
            আপনার এক ব্যাগ রক্ত বাঁচাতে পারে একটি জীবন
          </h2>
          <p className="mt-3 text-sm text-slate-200 max-w-md leading-relaxed">
            রক্তদাতা হিসেবে আপনার প্রোফাইল, ডিজিটাল আইডি কার্ড, রক্তদানের ইতিহাস ও রিমাইন্ডার সহজে পরিচালনা করুন।
          </p>
        </div>
      </div>

      <div className="lg:col-span-6 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 p-7 sm:p-9">
          <Link to="/" className="lg:hidden inline-block mb-6">
            <BrandLogo />
          </Link>
          <h1 className="text-2xl font-bold text-[#682D91]">লগইন করুন</h1>
          <p className="mt-1.5 text-sm text-slate-500">
            ফ্রন্টএন্ড ডেমো ইউআই — কোনো প্রকৃত অথেনটিকেশন সার্ভার সংযুক্ত নেই।
          </p>

          {error && (
            <div className="mt-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-[#C41219] flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">মোবাইল নম্বর অথবা ইমেইল</label>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="017XXXXXXXX অথবা email@example.com"
                className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm focus:border-[#ED1C24] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">পাসওয়ার্ড</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm focus:border-[#ED1C24] focus:outline-none"
              />
            </div>
            <div className="flex items-center justify-between text-xs">
              <label className="inline-flex items-center gap-2 text-slate-600 cursor-pointer">
                <input type="checkbox" className="rounded border-slate-300 text-[#ED1C24]" />
                <span>মনে রাখুন</span>
              </label>
              <Link to="/forgot-password" className="font-semibold text-[#ED1C24] hover:underline">
                পাসওয়ার্ড ভুলে গেছেন?
              </Link>
            </div>
            <button
              type="submit"
              className="w-full h-11 rounded-lg bg-[#ED1C24] hover:bg-[#C41219] text-white text-sm font-semibold transition-colors"
            >
              লগইন (ডেমো প্রিভিউ)
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 space-y-2.5">
            <div className="text-xs text-slate-500 text-center">দ্রুত ডেমো ড্যাশবোর্ড প্রিভিউ</div>
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                to="/donor-dashboard"
                className="py-2 rounded-lg border border-slate-200 text-center text-xs font-semibold text-[#682D91] hover:bg-slate-50 inline-flex items-center justify-center gap-1"
              >
                <span>ডোনার ভিউ</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/admin"
                className="py-2 rounded-lg bg-[#682D91] text-center text-xs font-semibold text-white hover:bg-[#4F1F70] inline-flex items-center justify-center gap-1"
              >
                <span>অ্যাডমিন ভিউ</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-slate-600">
            নতুন অ্যাকাউন্ট প্রয়োজন?{' '}
            <Link to="/register" className="font-semibold text-[#ED1C24] hover:underline">
              নিবন্ধন করুন
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
