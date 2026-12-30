import React, { useState } from 'react';
import { Award, CheckCircle2, HeartHandshake, Users, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { AvatarMonogram } from '../../components/common/AvatarMonogram';
import { useDemoApp } from '../../context/DemoAppContext';
import { BD_DISTRICTS } from '../../data/locations';
import { useToast } from '../../components/common/ToastProvider';
import { toBnNumber } from '../../utils/format';

export const VolunteerPage: React.FC = () => {
  const { volunteers, setVolunteers, addLog } = useDemoApp();
  const { showToast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: '',
    mobile: '',
    district: 'ঢাকা',
    role: 'ক্যাম্পাস স্বেচ্ছাসেবক',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setVolunteers((prev) => [
      {
        id: `vol-${Date.now()}`,
        name: form.name.trim(),
        role: form.role,
        district: form.district,
        upazila: 'সদর',
        joinedDate: new Date().toISOString().slice(0, 10),
        points: 50,
        campaignsAttended: 0,
        bloodDrivesLed: 0,
        status: 'সক্রিয়',
        avatarColor: '#ED1C24',
      },
      ...prev,
    ]);
    addLog('নতুন স্বেচ্ছাসেবক আবেদন', 'স্বেচ্ছাসেবক', form.name.trim());
    setSubmitted(true);
    showToast('ডেমো স্বেচ্ছাসেবক তালিকায় যুক্ত হয়েছে।', 'success');
  };

  return (
    <div>
      <PageHeader
        title="স্বেচ্ছাসেবক হোন"
        description="তরুণদের শক্তি ও মানবিক দায়বদ্ধতায় গড়ে তুলি একটি নিরাপদ ও সহমর্মী বাংলাদেশ।"
        breadcrumbs={[{ label: 'স্বেচ্ছাসেবক' }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: HeartHandshake, title: 'মানবিক নেতৃত্বের বিকাশ', text: 'জরুরি রক্ত সমন্বয় ও ত্রাণ ব্যবস্থাপনার মাধ্যমে বাস্তব নেতৃত্বের অভিজ্ঞতা অর্জন করুন।' },
            { icon: Users, title: 'দেশব্যাপী নেটওয়ার্ক', text: 'শিক্ষাপ্রতিষ্ঠান ও জেলা পর্যায়ে ৬৮০+ তরুণ স্বেচ্ছাসেবকের সাথে একসাথে কাজ করার সুযোগ।' },
            { icon: ShieldCheck, title: 'সম্মাননা ও সনদপত্র', text: 'সক্রিয় অবদানের ভিত্তিতে ডিজিটাল পয়েন্ট, ব্যাজ ও বার্ষিক স্বেচ্ছাসেবক সনদ প্রদান।' },
          ].map((b) => {
            const Icon = b.icon;
            return (
              <div key={b.title} className="bg-white rounded-2xl border border-slate-200 p-6">
                <Icon className="w-7 h-7 text-[#ED1C24] mb-3" />
                <h2 className="text-lg font-bold text-[#682D91]">{b.title}</h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{b.text}</p>
              </div>
            );
          })}
        </div>

        {/* Featured Volunteers */}
        <div>
          <h2 className="text-2xl font-bold text-[#682D91] mb-5">আমাদের উল্লেখযোগ্য স্বেচ্ছাসেবক (ডেমো)</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {volunteers.slice(0, 6).map((v) => (
              <div key={v.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center gap-4">
                <AvatarMonogram name={v.name} color={v.avatarColor} size="lg" />
                <div className="min-w-0">
                  <div className="font-bold text-[#682D91] truncate">{v.name}</div>
                  <div className="text-xs text-slate-500">{v.role} · {v.district}</div>
                  <div className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#ED1C24] tabular-nums">
                    <Award className="w-3.5 h-3.5" />
                    <span>{toBnNumber(v.points)} পয়েন্ট</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Application Form */}
        <div className="max-w-2xl bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#682D91] mb-1">স্বেচ্ছাসেবক নিবন্ধন ফর্ম (ডেমো)</h2>
          <p className="text-xs text-slate-500 mb-6">আপনার আগ্রহ জানান — এটি বর্তমান সেশনের ডেমো তালিকায় যুক্ত হবে।</p>
          {submitted ? (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-900">
              <CheckCircle2 className="w-5 h-5 text-[#00A651] shrink-0" />
              <span>ধন্যবাদ! আপনার আবেদন ডেমো স্বেচ্ছাসেবক তালিকায় যুক্ত হয়েছে।</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">পূর্ণ নাম *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">মোবাইল নম্বর *</label>
                  <input
                    type="tel"
                    required
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    placeholder="017XXXXXXXX"
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm font-en"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">জেলা</label>
                  <select
                    value={form.district}
                    onChange={(e) => setForm({ ...form, district: e.target.value })}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm bg-white"
                  >
                    {BD_DISTRICTS.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">পছন্দের বিভাগ</label>
                  <select
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm bg-white"
                  >
                    <option>ক্যাম্পাস স্বেচ্ছাসেবক</option>
                    <option>জরুরি রক্ত সমন্বয়ক</option>
                    <option>ত্রাণ লজিস্টিকস</option>
                    <option>কনটেন্ট ও সচেতনতা</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg bg-[#ED1C24] hover:bg-[#C41219] text-white text-sm font-semibold transition-colors"
              >
                আবেদন জমা দিন
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
