import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { BD_DISTRICTS, getUpazilasByDistrict } from '../../data/locations';
import { useDemoApp } from '../../context/DemoAppContext';
import { useToast } from '../../components/common/ToastProvider';

export const CampaignApplicationPage: React.FC = () => {
  const { setCampaignApplications, addLog } = useDemoApp();
  const { showToast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    institutionName: '',
    contactPerson: '',
    mobile: '',
    district: 'ঢাকা',
    upazila: 'ধানমন্ডি',
    expectedParticipants: 200,
    preferredDate: '',
    description: '',
  });

  const upazilas = useMemo(() => getUpazilasByDistrict(form.district), [form.district]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCampaignApplications((prev) => [
      {
        id: `app-${Date.now()}`,
        institutionName: form.institutionName.trim(),
        contactPerson: form.contactPerson.trim(),
        maskedPhone: form.mobile.length >= 6 ? `${form.mobile.slice(0, 3)}XX-XXX${form.mobile.slice(-3)}` : '০১৭XX-XXX০০০',
        district: form.district,
        upazila: form.upazila,
        expectedParticipants: form.expectedParticipants,
        preferredDate: form.preferredDate || new Date().toISOString().slice(0, 10),
        description: form.description.trim(),
        status: 'অপেক্ষমাণ',
        submittedAt: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
    addLog('ক্যাম্পেইন আবেদন', 'ক্যাম্পেইন ব্যবস্থাপনা', form.institutionName.trim());
    setSubmitted(true);
    showToast('ক্যাম্পেইন আবেদন ডেমো তালিকায় যুক্ত হয়েছে।', 'success');
  };

  return (
    <div>
      <PageHeader
        title="ক্যাম্পেইন আয়োজনের আবেদন"
        description="আপনার স্কুল, কলেজ, বিশ্ববিদ্যালয় বা সামাজিক প্রতিষ্ঠানে বিনামূল্যে ব্লাড গ্রুপিং অথবা রক্তদান ক্যাম্পেইন আয়োজন করতে আবেদন করুন।"
        breadcrumbs={[
          { label: 'ক্যাম্পেইন', to: '/campaigns' },
          { label: 'আবেদন ফর্ম' },
        ]}
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {submitted ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
            <CheckCircle2 className="w-12 h-12 text-[#16A34A] mx-auto mb-3" />
            <h2 className="text-xl font-bold text-[#102344]">আবেদন গৃহীত হয়েছে (ডেমো)</h2>
            <p className="mt-2 text-sm text-slate-600">
              অ্যাডমিন ড্যাশবোর্ডের ক্যাম্পেইন আবেদন তালিকায় আপনার আবেদনটি দেখতে পারবেন।
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Link to="/campaigns" className="px-5 py-2.5 rounded-lg bg-[#102344] text-white text-sm font-semibold">
                ক্যাম্পেইন তালিকা
              </Link>
              <Link to="/admin/campaigns" className="px-5 py-2.5 rounded-lg border border-slate-200 text-[#102344] text-sm font-semibold">
                অ্যাডমিন ভিউ (ডেমো)
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-base font-bold text-[#102344] pb-2 border-b border-slate-100 mb-4">
                ০১. প্রতিষ্ঠানের তথ্য
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">প্রতিষ্ঠানের নাম *</label>
                  <input
                    type="text"
                    required
                    value={form.institutionName}
                    onChange={(e) => setForm({ ...form, institutionName: e.target.value })}
                    placeholder="স্কুল, কলেজ, বিশ্ববিদ্যালয় বা ক্লাবের নাম"
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">যোগাযোগকারী ব্যক্তি *</label>
                    <input
                      type="text"
                      required
                      value={form.contactPerson}
                      onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">মোবাইল নম্বর *</label>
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
              </div>
            </div>

            <div>
              <h2 className="text-base font-bold text-[#102344] pb-2 border-b border-slate-100 mb-4">
                ০২. স্থান ও সম্ভাব্য সময়সূচি
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">জেলা *</label>
                  <select
                    value={form.district}
                    onChange={(e) => {
                      const next = e.target.value;
                      setForm({ ...form, district: next, upazila: getUpazilasByDistrict(next)[0] || '' });
                    }}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm bg-white"
                  >
                    {BD_DISTRICTS.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">থানা / উপজেলা *</label>
                  <select
                    value={form.upazila}
                    onChange={(e) => setForm({ ...form, upazila: e.target.value })}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm bg-white"
                  >
                    {upazilas.map((u) => <option key={u} value={u}>{u}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">সম্ভাব্য অংশগ্রহণকারী *</label>
                  <input
                    type="number"
                    min={20}
                    required
                    value={form.expectedParticipants}
                    onChange={(e) => setForm({ ...form, expectedParticipants: Number(e.target.value) })}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">পছন্দের তারিখ *</label>
                  <input
                    type="date"
                    required
                    value={form.preferredDate}
                    onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">বিস্তারিত বিবরণ</label>
              <textarea
                rows={4}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="ক্যাম্পেইনের উদ্দেশ্য, ভেন্যুর সুবিধা ও প্রয়োজনীয় সহায়তা উল্লেখ করুন"
                className="w-full p-3.5 rounded-lg border border-slate-200 text-sm"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg bg-[#D62828] hover:bg-[#A4161A] text-white text-sm font-semibold transition-colors"
              >
                ডেমো আবেদন জমা দিন
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
