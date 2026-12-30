import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { BrandLogo } from '../../components/common/BrandLogo';

export const RegisterPage: React.FC = () => {
  const [form, setForm] = useState({ name: '', mobile: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.mobile.trim()) {
      setError('নাম এবং মোবাইল নম্বর আবশ্যক।');
      return;
    }
    if (form.password.length < 6) {
      setError('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।');
      return;
    }
    if (form.password !== form.confirm) {
      setError('পাসওয়ার্ড দুটি মেলেনি।');
      return;
    }
    setError('');
    setDone(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 p-7 sm:p-9">
        <Link to="/" className="inline-block mb-6">
          <BrandLogo />
        </Link>
        <h1 className="text-2xl font-bold text-[#102344]">অ্যাকাউন্ট নিবন্ধন (ডেমো)</h1>
        <p className="mt-1.5 text-sm text-slate-500">
          রক্তদাতা হিসেবে পূর্ণাঙ্গ প্রোফাইল তৈরি করতে চাইলে{' '}
          <Link to="/donor-registration" className="text-[#D62828] font-semibold hover:underline">
            রক্তদাতা নিবন্ধন ফর্ম
          </Link>{' '}
          ব্যবহার করুন।
        </p>

        {done ? (
          <div className="mt-6 p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-[#16A34A] mx-auto" />
            <div className="text-sm font-semibold text-emerald-900">
              ডেমো ফর্ম যাচাইকরণ সফল হয়েছে। প্রকৃত অ্যাকাউন্ট তৈরির জন্য ব্যাকএন্ড সংযুক্ত নয়।
            </div>
            <Link to="/login" className="inline-block text-xs font-semibold text-[#102344] underline">
              লগইন পৃষ্ঠায় ফিরে যান
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-[#A4161A] flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">পূর্ণ নাম</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">মোবাইল নম্বর</label>
              <input
                type="tel"
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                placeholder="017XXXXXXXX"
                className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm font-en"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">ইমেইল</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm font-en"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">পাসওয়ার্ড</label>
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">নিশ্চিত করুন</label>
                <input
                  type="password"
                  value={form.confirm}
                  onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full h-11 rounded-lg bg-[#D62828] hover:bg-[#A4161A] text-white text-sm font-semibold"
            >
              নিবন্ধন যাচাই করুন (ডেমো)
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-xs text-slate-600">
          আগে থেকেই অ্যাকাউন্ট আছে?{' '}
          <Link to="/login" className="font-semibold text-[#D62828] hover:underline">
            লগইন করুন
          </Link>
        </p>
      </div>
    </div>
  );
};
