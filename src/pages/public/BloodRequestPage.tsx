import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { BD_DISTRICTS, BLOOD_GROUPS, getUpazilasByDistrict } from '../../data/locations';
import { useDemoApp } from '../../context/DemoAppContext';
import { useToast } from '../../components/common/ToastProvider';
import { BloodGroup } from '../../types';

export const BloodRequestPage: React.FC = () => {
  const { setBloodRequests, addLog } = useDemoApp();
  const { showToast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    patientName: '',
    bloodGroup: 'O+' as BloodGroup,
    bags: 1,
    hospitalName: '',
    district: 'ঢাকা',
    upazila: 'শাহবাগ',
    requiredDate: new Date().toISOString().slice(0, 10),
    requiredTime: 'সকাল ১০:০০ টা',
    contactPerson: '',
    mobile: '',
    urgency: 'জরুরি' as 'অতি জরুরি' | 'জরুরি' | 'সাধারণ',
    note: '',
  });

  const upazilas = useMemo(() => getUpazilasByDistrict(form.district), [form.district]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.patientName.trim() || !form.hospitalName.trim() || !form.contactPerson.trim()) {
      showToast('অনুগ্রহ করে সকল আবশ্যক ঘর পূরণ করুন।', 'warning');
      return;
    }
    const masked =
      form.mobile.length >= 6
        ? `${form.mobile.slice(0, 3)}XX-XXX${form.mobile.slice(-3)} (ডেমো)`
        : '০১৭XX-XXX০০০ (ডেমো)';

    setBloodRequests((prev) => [
      {
        id: `req-${Date.now()}`,
        patientName: form.patientName.trim(),
        bloodGroup: form.bloodGroup,
        bags: form.bags,
        hospitalName: form.hospitalName.trim(),
        district: form.district,
        upazila: form.upazila,
        requiredDate: form.requiredDate,
        requiredTime: form.requiredTime,
        contactPerson: form.contactPerson.trim(),
        maskedPhone: masked,
        urgency: form.urgency,
        status: form.urgency === 'অতি জরুরি' ? 'জরুরি' : 'অপেক্ষমাণ',
        diagnosis: form.note.trim() || 'জরুরি রক্ত প্রয়োজন',
        note: form.note.trim(),
        isEmergencyBoard: form.urgency !== 'সাধারণ',
        createdAt: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
    addLog('নতুন রক্তের আবেদন', 'রক্তের আবেদন', `${form.bloodGroup} · ${form.hospitalName}`);
    setSubmitted(true);
    showToast('ডেমো আবেদন তালিকাভুক্ত হয়েছে (বাস্তব নোটিফিকেশন পাঠানো হয়নি)।', 'success');
  };

  return (
    <div>
      <PageHeader
        title="জরুরি রক্তের আবেদন"
        description="সঠিক তথ্য দিয়ে ফর্মটি পূরণ করুন। সাবমিট করলে আবেদনটি বর্তমান সেশনের জরুরি আবেদন বোর্ডে যুক্ত হবে।"
        breadcrumbs={[{ label: 'রক্তের আবেদন' }]}
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex gap-3 items-start text-sm text-[#C41219]">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong>জরুরি বিজ্ঞপ্তি:</strong> এটি একটি ফ্রন্টএন্ড ডেমো প্ল্যাটফর্ম। বাস্তব জরুরি চিকিৎসার ক্ষেত্রে নিকটস্থ সরকারি হাসপাতাল বা অনুমোদিত ব্লাড ব্যাংকের সাথে সরাসরি যোগাযোগ করুন।
          </div>
        </div>

        {submitted ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
            <CheckCircle2 className="w-12 h-12 text-[#00A651] mx-auto mb-3" />
            <h2 className="text-xl font-bold text-[#682D91]">আবেদনটি ডেমো তালিকায় যুক্ত হয়েছে</h2>
            <p className="mt-2 text-sm text-slate-600">
              আপনি এখন জরুরি আবেদন বোর্ডে সেটি দেখতে পারবেন অথবা সামাজিক মাধ্যমে শেয়ার করার জন্য জরুরি পোস্টার তৈরি করতে পারবেন।
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/emergency-requests" className="px-5 py-2.5 rounded-lg bg-[#682D91] text-white text-sm font-semibold">
                জরুরি তালিকা দেখুন
              </Link>
              <Link to="/emergency-poster" className="px-5 py-2.5 rounded-lg bg-[#ED1C24] text-white text-sm font-semibold">
                জরুরি পোস্টার তৈরি করুন
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">রোগীর নাম *</label>
                <input
                  type="text"
                  required
                  value={form.patientName}
                  onChange={(e) => setForm({ ...form, patientName: e.target.value })}
                  placeholder="রোগীর নাম লিখুন"
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">রক্তের গ্রুপ *</label>
                  <select
                    value={form.bloodGroup}
                    onChange={(e) => setForm({ ...form, bloodGroup: e.target.value as BloodGroup })}
                    className="w-full h-11 px-3 rounded-lg border border-slate-200 text-sm bg-white font-en font-semibold"
                  >
                    {BLOOD_GROUPS.map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">ব্যাগ সংখ্যা *</label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={form.bags}
                    onChange={(e) => setForm({ ...form, bags: Number(e.target.value) })}
                    className="w-full h-11 px-3 rounded-lg border border-slate-200 text-sm tabular-nums"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">হাসপাতালের নাম *</label>
              <input
                type="text"
                required
                value={form.hospitalName}
                onChange={(e) => setForm({ ...form, hospitalName: e.target.value })}
                placeholder="হাসপাতাল ও ওয়ার্ড/বিভাগ লিখুন"
                className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">জেলা *</label>
                <select
                  value={form.district}
                  onChange={(e) => {
                    const nextDist = e.target.value;
                    setForm({ ...form, district: nextDist, upazila: getUpazilasByDistrict(nextDist)[0] || '' });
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
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">প্রয়োজনের তারিখ *</label>
                <input
                  type="date"
                  required
                  value={form.requiredDate}
                  onChange={(e) => setForm({ ...form, requiredDate: e.target.value })}
                  className="w-full h-11 px-3 rounded-lg border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">সময় *</label>
                <input
                  type="text"
                  required
                  value={form.requiredTime}
                  onChange={(e) => setForm({ ...form, requiredTime: e.target.value })}
                  className="w-full h-11 px-3 rounded-lg border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">জরুরি মাত্রা</label>
                <select
                  value={form.urgency}
                  onChange={(e) => setForm({ ...form, urgency: e.target.value as 'অতি জরুরি' | 'জরুরি' | 'সাধারণ' })}
                  className="w-full h-11 px-3 rounded-lg border border-slate-200 text-sm bg-white"
                >
                  <option value="অতি জরুরি">অতি জরুরি</option>
                  <option value="জরুরি">জরুরি</option>
                  <option value="সাধারণ">সাধারণ</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">যোগাযোগকারীর নাম *</label>
                <input
                  type="text"
                  required
                  value={form.contactPerson}
                  onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                  placeholder="রোগীর আত্মীয় বা অভিভাবক"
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
                  placeholder="017XXXXXXXX (ডেমো প্রদর্শনে মাস্ক হবে)"
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm font-en"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">অতিরিক্ত তথ্য</label>
              <textarea
                rows={3}
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
                placeholder="রোগের ধরন, হিমোগ্লোবিন মাত্রা বা বিশেষ নির্দেশনা"
                className="w-full p-3.5 rounded-lg border border-slate-200 text-sm"
              />
            </div>

            <div className="pt-2 flex flex-wrap justify-end gap-3">
              <Link to="/emergency-requests" className="px-5 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                জরুরি তালিকা দেখুন
              </Link>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg bg-[#ED1C24] hover:bg-[#C41219] text-white text-sm font-semibold transition-colors"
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
