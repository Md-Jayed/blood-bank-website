import React, { useRef, useState } from 'react';
import { Download, Share2, FileDown } from 'lucide-react';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { PageHeader } from '../../components/common/PageHeader';
import { BrandLogo } from '../../components/common/BrandLogo';
import { BLOOD_GROUPS } from '../../data/locations';
import { useToast } from '../../components/common/ToastProvider';
import { BloodGroup } from '../../types';
import { toBnNumber } from '../../utils/format';

export const EmergencyPosterPage: React.FC = () => {
  const posterRef = useRef<HTMLDivElement | null>(null);
  const { showToast } = useToast();
  const [downloading, setDownloading] = useState(false);

  const [form, setForm] = useState({
    patientName: 'মিসেস সালমা খাতুন',
    bloodGroup: 'O-' as BloodGroup,
    bags: 2,
    hospitalName: 'ঢাকা মেডিকেল কলেজ হাসপাতাল',
    location: 'শাহবাগ, ঢাকা',
    dateTime: '২৮ ডিসেম্বর ২০২৬, দুপুর ২:০০ টা',
    contactNumber: '০১৭০০-০০০০০০ (নমুনা নম্বর)',
    note: 'প্রসূতি জটিলতা — জরুরি ভিত্তিতে ফ্রেশ রক্ত প্রয়োজন।',
  });

  const handleDownloadPng = async () => {
    if (!posterRef.current) return;
    setDownloading(true);
    try {
      const dataUrl = await toPng(posterRef.current, { pixelRatio: 2, cacheBust: true });
      const link = document.createElement('a');
      link.download = `emergency-blood-${form.bloodGroup}.png`;
      link.href = dataUrl;
      link.click();
      showToast('জরুরি পোস্টার PNG হিসেবে ডাউনলোড হয়েছে।', 'success');
    } catch {
      showToast('পোস্টার ডাউনলোডে সমস্যা হয়েছে, পুনরায় চেষ্টা করুন।', 'warning');
    } finally {
      setDownloading(false);
    }
  };

  const handleDownloadPdf = async () => {
    if (!posterRef.current) return;
    setDownloading(true);
    try {
      const dataUrl = await toPng(posterRef.current, { pixelRatio: 2, cacheBust: true });
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const width = pdf.internal.pageSize.getWidth() - 24;
      const height = width * 1.15;
      pdf.addImage(dataUrl, 'PNG', 12, 16, width, height);
      pdf.save(`emergency-blood-${form.bloodGroup}.pdf`);
      showToast('জরুরি পোস্টার PDF হিসেবে ডাউনলোড হয়েছে।', 'success');
    } catch {
      showToast('PDF তৈরিতে সমস্যা হয়েছে।', 'warning');
    } finally {
      setDownloading(false);
    }
  };

  const handleShare = async () => {
    const shareText = `জরুরি রক্তের প্রয়োজন!\nরক্তের গ্রুপ: ${form.bloodGroup} (${toBnNumber(form.bags)} ব্যাগ)\nরোগী: ${form.patientName}\nহাসপাতাল: ${form.hospitalName}, ${form.location}\nসময়: ${form.dateTime}\nযোগাযোগ: ${form.contactNumber}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `জরুরি ${form.bloodGroup} রক্তের প্রয়োজন`, text: shareText });
      } else {
        await navigator.clipboard.writeText(shareText);
        showToast('পোস্টারের তথ্য ক্লিপবোর্ডে কপি হয়েছে।', 'success');
      }
    } catch {
      showToast('শেয়ার বাতিল করা হয়েছে।', 'info');
    }
  };

  return (
    <div>
      <PageHeader
        title="জরুরি রক্তের পোস্টার জেনারেটর"
        description="তথ্য পূরণ করে মুহূর্তেই সামাজিক মাধ্যমে শেয়ার করার উপযোগী জরুরি পোস্টার তৈরি করুন এবং PNG বা PDF হিসেবে ডাউনলোড করুন।"
        breadcrumbs={[{ label: 'জরুরি পোস্টার জেনারেটর' }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#682D91]">পোস্টারের তথ্য দিন</h2>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">রোগীর নাম</label>
              <input
                type="text"
                value={form.patientName}
                onChange={(e) => setForm({ ...form, patientName: e.target.value })}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">রক্তের গ্রুপ</label>
                <select
                  value={form.bloodGroup}
                  onChange={(e) => setForm({ ...form, bloodGroup: e.target.value as BloodGroup })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm bg-white font-en font-bold"
                >
                  {BLOOD_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">ব্যাগ সংখ্যা</label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={form.bags}
                  onChange={(e) => setForm({ ...form, bags: Number(e.target.value) })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm tabular-nums"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">হাসপাতালের নাম</label>
              <input
                type="text"
                value={form.hospitalName}
                onChange={(e) => setForm({ ...form, hospitalName: e.target.value })}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">এলাকা / ঠিকানা</label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">প্রয়োজনের তারিখ ও সময়</label>
              <input
                type="text"
                value={form.dateTime}
                onChange={(e) => setForm({ ...form, dateTime: e.target.value })}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">যোগাযোগের নম্বর</label>
              <input
                type="text"
                value={form.contactNumber}
                onChange={(e) => setForm({ ...form, contactNumber: e.target.value })}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">সংক্ষিপ্ত বার্তা</label>
              <textarea
                rows={2}
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
                className="w-full p-3 rounded-lg border border-slate-200 text-sm"
              />
            </div>

            <div className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                disabled={downloading}
                onClick={handleDownloadPng}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-[#ED1C24] hover:bg-[#C41219] text-white text-xs font-semibold disabled:opacity-60"
              >
                <Download className="w-4 h-4" />
                <span>PNG ডাউনলোড</span>
              </button>
              <button
                type="button"
                disabled={downloading}
                onClick={handleDownloadPdf}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-[#682D91] hover:bg-[#4F1F70] text-white text-xs font-semibold disabled:opacity-60"
              >
                <FileDown className="w-4 h-4" />
                <span>PDF ডাউনলোড</span>
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border border-slate-200 text-[#682D91] hover:bg-slate-50 text-xs font-semibold"
              >
                <Share2 className="w-4 h-4" />
                <span>শেয়ার</span>
              </button>
            </div>
          </div>

          {/* Live Poster Preview */}
          <div className="lg:col-span-7 flex justify-center">
            <div
              ref={posterRef}
              className="w-full max-w-[520px] rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-white"
            >
              <div className="bg-[#ED1C24] text-white px-7 py-6 flex items-center justify-between gap-4">
                <BrandLogo variant="light" full />
                <div className="text-right text-xs font-semibold tracking-wide opacity-95">
                  জরুরি রক্তের আবেদন
                </div>
              </div>

              <div className="bg-[#682D91] text-white px-7 py-7 text-center">
                <div className="text-sm text-amber-300 font-semibold">জরুরি ভিত্তিতে রক্ত প্রয়োজন</div>
                <div className="mt-2 text-7xl sm:text-8xl font-bold font-en tracking-tight leading-none">
                  {form.bloodGroup}
                </div>
                <div className="mt-3 text-lg font-semibold">
                  প্রয়োজনীয় পরিমাণ: {toBnNumber(form.bags)} ব্যাগ
                </div>
              </div>

              <div className="p-7 space-y-4 bg-white">
                <div className="grid grid-cols-1 gap-3 text-sm">
                  <div className="flex justify-between gap-4 py-2 border-b border-slate-100">
                    <span className="text-slate-500 shrink-0">রোগীর নাম</span>
                    <strong className="text-[#682D91] text-right">{form.patientName || '—'}</strong>
                  </div>
                  <div className="flex justify-between gap-4 py-2 border-b border-slate-100">
                    <span className="text-slate-500 shrink-0">হাসপাতাল</span>
                    <strong className="text-[#682D91] text-right">{form.hospitalName || '—'}</strong>
                  </div>
                  <div className="flex justify-between gap-4 py-2 border-b border-slate-100">
                    <span className="text-slate-500 shrink-0">অবস্থান</span>
                    <strong className="text-[#682D91] text-right">{form.location || '—'}</strong>
                  </div>
                  <div className="flex justify-between gap-4 py-2 border-b border-slate-100">
                    <span className="text-slate-500 shrink-0">তারিখ ও সময়</span>
                    <strong className="text-[#682D91] text-right">{form.dateTime || '—'}</strong>
                  </div>
                </div>

                {form.note && (
                  <p className="text-xs text-slate-600 bg-slate-50 rounded-xl p-3.5 text-center leading-relaxed">
                    {form.note}
                  </p>
                )}

                <div className="rounded-xl bg-red-50 border border-red-100 p-4 text-center">
                  <div className="text-xs text-[#C41219] font-semibold">যোগাযোগ করুন</div>
                  <div className="mt-1 text-xl font-bold text-[#682D91] tabular-nums">
                    {form.contactNumber || '—'}
                  </div>
                </div>

                <div className="pt-2 text-center text-[11px] text-slate-400">
                  এইচবিবি ওয়েলফেয়ার অ্যাসোসিয়েশন · মানবতার সেবায় একসাথে (ডেমো পোস্টার ডিজাইন)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
