import React, { useRef, useState } from 'react';
import { Download, FileDown, Search } from 'lucide-react';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { PageHeader } from '../../components/common/PageHeader';
import { BrandLogo } from '../../components/common/BrandLogo';
import { EmptyState } from '../../components/common/EmptyState';
import { useDemoApp } from '../../context/DemoAppContext';
import { useToast } from '../../components/common/ToastProvider';
import { BloodGroupReport } from '../../types';
import { formatBnDate } from '../../utils/format';

export const BloodReportPage: React.FC = () => {
  const { bloodReports } = useDemoApp();
  const { showToast } = useToast();
  const cardRef = useRef<HTMLDivElement | null>(null);

  const [mode, setMode] = useState<'token' | 'mobile'>('token');
  const [query, setQuery] = useState('RS-BG-1024');
  const [result, setResult] = useState<BloodGroupReport | null>(bloodReports[0] || null);
  const [searched, setSearched] = useState(true);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    const found = bloodReports.find((r) =>
      mode === 'token'
        ? r.tokenNumber.toLowerCase() === q
        : r.searchMobileSuffix === q || r.maskedMobile.includes(q)
    );
    setResult(found || null);
    setSearched(true);
    if (!found) showToast('কোনো ডেমো রিপোর্ট পাওয়া যায়নি।', 'info');
  };

  const handleDownloadPng = async () => {
    if (!cardRef.current) return;
    try {
      const url = await toPng(cardRef.current, { pixelRatio: 2 });
      const a = document.createElement('a');
      a.download = `blood-report-${result?.tokenNumber || 'demo'}.png`;
      a.href = url;
      a.click();
      showToast('ডিজিটাল রিপোর্ট PNG হিসেবে ডাউনলোড হয়েছে।', 'success');
    } catch {
      showToast('ইমেজ ডাউনলোডে সমস্যা হয়েছে।', 'warning');
    }
  };

  const handleDownloadPdf = async () => {
    if (!cardRef.current) return;
    try {
      const url = await toPng(cardRef.current, { pixelRatio: 2 });
      const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a5' });
      pdf.addImage(url, 'PNG', 12, 14, pdf.internal.pageSize.getWidth() - 24, 118);
      pdf.save(`blood-report-${result?.tokenNumber || 'demo'}.pdf`);
      showToast('ডিজিটাল রিপোর্ট PDF হিসেবে ডাউনলোড হয়েছে।', 'success');
    } catch {
      showToast('PDF ডাউনলোডে সমস্যা হয়েছে।', 'warning');
    }
  };

  return (
    <div>
      <PageHeader
        title="ডিজিটাল রক্তের গ্রুপ রিপোর্ট অনুসন্ধান"
        description="ক্যাম্পেইন টোকেন নম্বর অথবা মোবাইল নম্বর দিয়ে আপনার ডিজিটাল রক্তের গ্রুপ রিপোর্ট দেখুন ও ডাউনলোড করুন।"
        breadcrumbs={[{ label: 'ব্লাড রিপোর্ট অনুসন্ধান' }]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-6 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
          <strong>ডেমো তথ্য বিজ্ঞপ্তি:</strong> এখানে প্রদর্শিত সকল রিপোর্ট কেবল উদাহরণ হিসেবে তৈরি ডেমো ডেটা। নমুনা টোকেন: <span className="font-mono font-semibold">RS-BG-1024</span>, <span className="font-mono font-semibold">RS-BG-1025</span>, <span className="font-mono font-semibold">RS-BG-1088</span> অথবা মোবাইল: <span className="font-mono font-semibold">01700000123</span>।
        </div>

        <form onSubmit={handleSearch} className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <button
              type="button"
              onClick={() => {
                setMode('token');
                setQuery('RS-BG-1024');
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
                mode === 'token' ? 'bg-[#682D91] text-white' : 'bg-slate-100 text-slate-700'
              }`}
            >
              টোকেন নম্বর
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('mobile');
                setQuery('01700000123');
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
                mode === 'mobile' ? 'bg-[#682D91] text-white' : 'bg-slate-100 text-slate-700'
              }`}
            >
              মোবাইল নম্বর
            </button>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={mode === 'token' ? 'টোকেন নম্বর লিখুন (যেমন: RS-BG-1024)' : 'মোবাইল নম্বর লিখুন (যেমন: 01700000123)'}
              className="flex-1 h-11 px-4 rounded-lg border border-slate-200 text-sm font-mono focus:border-[#ED1C24] focus:outline-none"
            />
            <button
              type="submit"
              className="h-11 px-6 rounded-lg bg-[#ED1C24] hover:bg-[#C41219] text-white text-sm font-semibold inline-flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              <span>রিপোর্ট খুঁজুন</span>
            </button>
          </div>
        </form>

        {searched && !result ? (
          <EmptyState
            title="রিপোর্ট পাওয়া যায়নি"
            description="প্রদত্ত টোকেন বা মোবাইল নম্বরের সাথে মিল পাওয়া যায়নি। নমুনা টোকেন RS-BG-1024 দিয়ে চেষ্টা করুন।"
            actionLabel="নমুনা রিপোর্ট দেখুন"
            onAction={() => {
              setMode('token');
              setQuery('RS-BG-1024');
              setResult(bloodReports[0] || null);
            }}
          />
        ) : (
          result && (
            <div className="space-y-5">
              <div
                ref={cardRef}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-md"
              >
                <div className="bg-[#682D91] text-white px-6 sm:px-8 py-5 flex items-center justify-between gap-4">
                  <BrandLogo variant="light" full />
                  <div className="text-right">
                    <div className="text-xs text-slate-300">ডিজিটাল রক্তের গ্রুপ রিপোর্ট</div>
                    <div className="text-sm font-mono font-semibold text-amber-300">{result.tokenNumber}</div>
                  </div>
                </div>
                <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-4 text-center p-6 rounded-2xl bg-red-50 border border-red-100">
                    <div className="text-xs font-semibold text-[#C41219]">শনাক্তকৃত রক্তের গ্রুপ</div>
                    <div className="mt-2 text-6xl font-bold text-[#ED1C24] font-en leading-none">
                      {result.bloodGroup}
                    </div>
                    <div className="mt-2 text-xs font-medium text-slate-600">
                      Rh ফ্যাক্টর: {result.rhFactor}
                    </div>
                  </div>
                  <div className="md:col-span-8 space-y-3 text-sm">
                    <div className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-500">অংশগ্রহণকারীর নাম</span>
                      <strong className="text-[#682D91]">{result.participantName}</strong>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-500">ক্যাম্পেইনের নাম</span>
                      <strong className="text-[#682D91] text-right">{result.campaignName}</strong>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-500">তারিখ</span>
                      <strong className="text-[#682D91]">{formatBnDate(result.campaignDate)}</strong>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-500">স্থান</span>
                      <strong className="text-[#682D91]">{result.venue}</strong>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-slate-500">পরীক্ষক</span>
                      <strong className="text-[#682D91] text-xs">{result.verifiedBy}</strong>
                    </div>
                  </div>
                </div>
                <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 text-[11px] text-slate-500 text-center">
                  সতর্কীকরণ: এটি একটি ফ্রন্টএন্ড ডেমো ডিজিটাল রিপোর্ট। যেকোনো রক্ত সঞ্চালনের আগে অবশ্যই ল্যাবে ক্রস-ম্যাচিং পরীক্ষা সম্পন্ন করুন।
                </div>
              </div>

              <div className="flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-[#682D91] hover:bg-slate-50"
                >
                  <Download className="w-4 h-4" />
                  <span>ইমেজ ডাউনলোড (PNG)</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#ED1C24] hover:bg-[#C41219] text-white text-sm font-semibold"
                >
                  <FileDown className="w-4 h-4" />
                  <span>PDF ডাউনলোড</span>
                </button>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};
