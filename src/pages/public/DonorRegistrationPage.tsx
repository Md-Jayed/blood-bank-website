import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowLeft, ArrowRight, Upload } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { BD_DISTRICTS, BLOOD_GROUPS, getUpazilasByDistrict } from '../../data/locations';
import { useDemoApp } from '../../context/DemoAppContext';
import { useToast } from '../../components/common/ToastProvider';
import { BloodGroup } from '../../types';
import { toBnNumber } from '../../utils/format';

const STEPS = [
  'ব্যক্তিগত তথ্য',
  'রক্ত সংক্রান্ত তথ্য',
  'ঠিকানা ও এলাকা',
  'অ্যাকাউন্ট তথ্য',
  'পর্যালোচনা ও জমা',
];

export const DonorRegistrationPage: React.FC = () => {
  const { setDonors, addLog } = useDemoApp();
  const { showToast } = useToast();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    email: '',
    gender: 'পুরুষ' as 'পুরুষ' | 'মহিলা' | 'অন্যান্য',
    dob: '',
    photoName: '',
    bloodGroup: 'O+' as BloodGroup,
    lastDonationDate: '',
    district: 'ঢাকা',
    upazila: 'ধানমন্ডি',
    password: '',
    confirmPassword: '',
    consent: false,
  });

  const upazilas = useMemo(() => getUpazilasByDistrict(form.district), [form.district]);

  const validateStep = (idx: number): boolean => {
    setError('');
    if (idx === 0) {
      if (!form.fullName.trim()) {
        setError('পূর্ণ নাম লিখুন।');
        return false;
      }
      if (!/^01\d{9}$/.test(form.mobile.trim())) {
        setError('সঠিক ১১ সংখ্যার বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।');
        return false;
      }
    }
    if (idx === 1 && !form.bloodGroup) {
      setError('রক্তের গ্রুপ নির্বাচন করুন।');
      return false;
    }
    if (idx === 2 && (!form.district || !form.upazila)) {
      setError('জেলা এবং থানা/উপজেলা নির্বাচন করুন।');
      return false;
    }
    if (idx === 3) {
      if (form.password.length < 6) {
        setError('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।');
        return false;
      }
      if (form.password !== form.confirmPassword) {
        setError('দুটি পাসওয়ার্ড একই হয়নি।');
        return false;
      }
      if (!form.consent) {
        setError('গোপনীয়তা নীতিতে সম্মতি প্রদান করুন।');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(STEPS.length - 1, s + 1));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dObj = BD_DISTRICTS.find((d) => d.name === form.district);
    setDonors((prev) => [
      {
        id: `dnr-${Date.now()}`,
        donorCode: `RS-D-2026-${Math.floor(200 + Math.random() * 799)}`,
        name: form.fullName.trim(),
        nameEn: form.fullName.trim(),
        bloodGroup: form.bloodGroup,
        gender: form.gender,
        age: form.dob ? Math.max(18, new Date().getFullYear() - new Date(form.dob).getFullYear()) : 24,
        district: form.district,
        upazila: form.upazila,
        areaLabel: `${form.upazila} আনুমানিক এলাকা`,
        lat: (dObj?.lat ?? 23.8103) + (Math.random() - 0.5) * 0.04,
        lng: (dObj?.lng ?? 90.4125) + (Math.random() - 0.5) * 0.04,
        totalDonations: form.lastDonationDate ? 1 : 0,
        lastDonationDate: form.lastDonationDate || '',
        nextEligibleDate: '—',
        available: true,
        verified: false,
        memberSince: new Date().toISOString().slice(0, 10),
        badges: ['নবীন রক্তদাতা'],
        bio: 'এইচবিবি ওয়েলফেয়ার অ্যাসোসিয়েশনে সদ্য নিবন্ধিত স্বেচ্ছাসেবী রক্তদাতা (ডেমো)।',
        donationHistory: [],
        gratitudeNotes: [],
        avatarColor: '#ED1C24',
      },
      ...prev,
    ]);
    addLog('নতুন নিবন্ধন', 'রক্তদাতা ব্যবস্থাপনা', `${form.fullName.trim()} (${form.bloodGroup})`);
    setSubmitted(true);
    showToast('ডেমো তালিকায় রক্তদাতা হিসেবে যুক্ত হয়েছেন (ব্যাকএন্ড সংযুক্ত নয়)।', 'success');
  };

  if (submitted) {
    return (
      <div>
        <PageHeader
          title="নিবন্ধন সম্পন্ন (ডেমো)"
          breadcrumbs={[{ label: 'রক্তদাতা নিবন্ধন' }]}
        />
        <div className="max-w-xl mx-auto px-4 py-14">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-[#00A651] flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-[#682D91]">ধন্যবাদ, {form.fullName}!</h2>
            <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
              আপনার তথ্য বর্তমান সেশনের ডেমো রক্তদাতা তালিকায় যুক্ত করা হয়েছে। প্রকৃত ডেটাবেস সংরক্ষণ ও যাচাইকরণ ফেজ-২ (Supabase সংযোগের পর) চালু হবে।
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/find-donors"
                className="px-5 py-2.5 rounded-lg bg-[#ED1C24] text-white text-sm font-semibold hover:bg-[#C41219]"
              >
                ডোনার ডিরেক্টরি দেখুন
              </Link>
              <Link
                to="/donor-dashboard"
                className="px-5 py-2.5 rounded-lg border border-slate-200 text-[#682D91] text-sm font-semibold hover:bg-slate-50"
              >
                ডোনার ড্যাশবোর্ড (ডেমো)
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="রক্তদাতা হিসেবে নিবন্ধন করুন"
        description="৫টি সহজ ধাপে স্বেচ্ছাসেবী রক্তদাতা হিসেবে যুক্ত হোন। এটি ফ্রন্টএন্ড ডেমো ফর্ম — কোনো বাস্তব অ্যাকাউন্ট তৈরি হবে না।"
        breadcrumbs={[{ label: 'রক্তদাতা নিবন্ধন' }]}
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="grid grid-cols-5 gap-2">
            {STEPS.map((label, idx) => (
              <div key={label} className="text-center">
                <div
                  className={`h-2 rounded-full transition-colors ${
                    idx <= step ? 'bg-[#ED1C24]' : 'bg-slate-200'
                  }`}
                />
                <div
                  className={`mt-2 text-[11px] sm:text-xs font-medium truncate ${
                    idx === step ? 'text-[#ED1C24] font-bold' : idx < step ? 'text-[#682D91]' : 'text-slate-400'
                  }`}
                >
                  {toBnNumber(idx + 1)}. {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#682D91] mb-1">
            ধাপ {toBnNumber(step + 1)}: {STEPS[step]}
          </h2>
          <p className="text-xs text-slate-500 mb-6">প্রয়োজনীয় ঘরগুলো সঠিক তথ্য দিয়ে পূরণ করুন।</p>

          {error && (
            <div className="mb-5 p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-[#C41219]">
              {error}
            </div>
          )}

          {step === 0 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">পূর্ণ নাম *</label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="আপনার পূর্ণ নাম লিখুন"
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm focus:border-[#ED1C24] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">মোবাইল নম্বর *</label>
                  <input
                    type="tel"
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    placeholder="017XXXXXXXX"
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm font-en focus:border-[#ED1C24] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">ইমেইল (ঐচ্ছিক)</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="example@email.com"
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm font-en focus:border-[#ED1C24] focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">লিঙ্গ</label>
                  <select
                    value={form.gender}
                    onChange={(e) => setForm({ ...form, gender: e.target.value as 'পুরুষ' | 'মহিলা' | 'অন্যান্য' })}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm bg-white"
                  >
                    <option value="পুরুষ">পুরুষ</option>
                    <option value="মহিলা">মহিলা</option>
                    <option value="অন্যান্য">অন্যান্য</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">জন্ম তারিখ</label>
                  <input
                    type="date"
                    value={form.dob}
                    onChange={(e) => setForm({ ...form, dob: e.target.value })}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">প্রোফাইল ছবি (ডেমো আপলোড)</label>
                <label className="flex items-center justify-center gap-2 h-14 px-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 text-xs text-slate-600 cursor-pointer hover:border-[#ED1C24] transition-colors">
                  <Upload className="w-4 h-4" />
                  <span>{form.photoName || 'ছবি নির্বাচন করুন (JPG/PNG)'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => setForm({ ...form, photoName: e.target.files?.[0]?.name || '' })}
                  />
                </label>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">আপনার রক্তের গ্রুপ *</label>
                <div className="grid grid-cols-4 gap-2.5">
                  {BLOOD_GROUPS.map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setForm({ ...form, bloodGroup: g })}
                      className={`h-12 rounded-xl font-bold font-en border transition-colors ${
                        form.bloodGroup === g
                          ? 'bg-[#ED1C24] text-white border-[#ED1C24]'
                          : 'bg-white text-[#682D91] border-slate-200 hover:border-[#ED1C24]/50'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">সর্বশেষ রক্তদানের তারিখ (যদি থাকে)</label>
                <input
                  type="date"
                  value={form.lastDonationDate}
                  onChange={(e) => setForm({ ...form, lastDonationDate: e.target.value })}
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm"
                />
                <p className="mt-1.5 text-xs text-slate-500">আগে কখনো রক্ত না দিয়ে থাকলে এই ঘরটি ফাঁকা রাখুন।</p>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">জেলা *</label>
                <select
                  value={form.district}
                  onChange={(e) => {
                    const nextDist = e.target.value;
                    const nextUps = getUpazilasByDistrict(nextDist);
                    setForm({ ...form, district: nextDist, upazila: nextUps[0] || '' });
                  }}
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm bg-white"
                >
                  {BD_DISTRICTS.map((d) => (
                    <option key={d.name} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">থানা / উপজেলা *</label>
                <select
                  value={form.upazila}
                  onChange={(e) => setForm({ ...form, upazila: e.target.value })}
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm bg-white"
                >
                  {upazilas.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">পাসওয়ার্ড *</label>
                  <input
                    type="password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="কমপক্ষে ৬ অক্ষর"
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">পাসওয়ার্ড নিশ্চিত করুন *</label>
                  <input
                    type="password"
                    value={form.confirmPassword}
                    onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                    placeholder="পুনরায় পাসওয়ার্ড লিখুন"
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm"
                  />
                </div>
              </div>
              <label className="flex items-start gap-2.5 text-sm text-slate-700 pt-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                  className="mt-1 rounded border-slate-300 text-[#ED1C24] focus:ring-[#ED1C24]"
                />
                <span>
                  আমি সম্মত যে আমার ফোন নম্বর ও সঠিক ঠিকানা গোপন থাকবে এবং জরুরি প্রয়োজনে কেবল অনুমোদিত সমন্বয়কের মাধ্যমে যোগাযোগ করা হবে।
                </span>
              </label>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-3 text-sm bg-slate-50 rounded-xl p-5 border border-slate-200">
              <div className="flex justify-between py-1.5 border-b border-slate-200/70">
                <span className="text-slate-500">পূর্ণ নাম</span>
                <strong className="text-[#682D91]">{form.fullName}</strong>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200/70">
                <span className="text-slate-500">মোবাইল নম্বর</span>
                <strong className="text-[#682D91] font-en">{form.mobile}</strong>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200/70">
                <span className="text-slate-500">রক্তের গ্রুপ</span>
                <strong className="text-[#ED1C24] font-en">{form.bloodGroup}</strong>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200/70">
                <span className="text-slate-500">লিঙ্গ</span>
                <strong className="text-[#682D91]">{form.gender}</strong>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-500">অবস্থান</span>
                <strong className="text-[#682D91]">
                  {form.upazila}, {form.district}
                </strong>
              </div>
            </div>
          )}

          <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => {
                setError('');
                setStep((s) => Math.max(0, s - 1));
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>পূর্ববর্তী</span>
            </button>

            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#682D91] text-white text-sm font-semibold hover:bg-[#4F1F70]"
              >
                <span>পরবর্তী ধাপ</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg bg-[#ED1C24] text-white text-sm font-semibold hover:bg-[#C41219]"
              >
                ডেমো নিবন্ধন সম্পন্ন করুন
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
