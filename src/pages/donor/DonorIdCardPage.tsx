import React, { useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Download, FileDown, BadgeCheck } from 'lucide-react';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { useDemoApp } from '../../context/DemoAppContext';
import { BrandLogo } from '../../components/common/BrandLogo';
import { AvatarMonogram } from '../../components/common/AvatarMonogram';
import { useToast } from '../../components/common/ToastProvider';
import { formatBnDate, toBnNumber } from '../../utils/format';

export const DonorIdCardPage: React.FC = () => {
  const { currentDonor } = useDemoApp();
  const { showToast } = useToast();
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleDownloadPng = async () => {
    if (!cardRef.current) return;
    try {
      const url = await toPng(cardRef.current, { pixelRatio: 2 });
      const a = document.createElement('a');
      a.download = `donor-id-${currentDonor.donorCode}.png`;
      a.href = url;
      a.click();
      showToast('ডিজিটাল ডোনার আইডি কার্ড PNG হিসেবে ডাউনলোড হয়েছে।', 'success');
    } catch {
      showToast('আইডি কার্ড ডাউনলোডে সমস্যা হয়েছে।', 'warning');
    }
  };

  const handleDownloadPdf = async () => {
    if (!cardRef.current) return;
    try {
      const url = await toPng(cardRef.current, { pixelRatio: 2 });
      const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a6' });
      pdf.addImage(url, 'PNG', 8, 10, pdf.internal.pageSize.getWidth() - 16, 85);
      pdf.save(`donor-id-${currentDonor.donorCode}.pdf`);
      showToast('ডিজিটাল ডোনার আইডি কার্ড PDF হিসেবে ডাউনলোড হয়েছে।', 'success');
    } catch {
      showToast('PDF তৈরিতে সমস্যা হয়েছে।', 'warning');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#682D91]">আমার ডিজিটাল ডোনার আইডি কার্ড</h1>
          <p className="text-sm text-slate-500 mt-1">QR কোডযুক্ত ডেমো সদস্য কার্ড — PNG অথবা PDF আকারে ডাউনলোড করুন।</p>
        </div>
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={handleDownloadPng}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-[#682D91] hover:bg-slate-50"
          >
            <Download className="w-4 h-4" />
            <span>PNG</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#ED1C24] hover:bg-[#C41219] text-white text-xs font-semibold"
          >
            <FileDown className="w-4 h-4" />
            <span>PDF ডাউনলোড</span>
          </button>
        </div>
      </div>

      <div className="flex justify-center py-4">
        <div
          ref={cardRef}
          className="w-full max-w-[540px] rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-white"
        >
          <div className="bg-[#682D91] text-white px-6 py-4 flex items-center justify-between gap-4">
            <BrandLogo variant="light" full />
            <div className="text-right">
              <div className="text-[11px] text-slate-200">স্বেচ্ছাসেবী রক্তদাতা পরিচয়পত্র</div>
              <div className="text-xs font-mono font-semibold text-amber-300">{currentDonor.donorCode}</div>
            </div>
          </div>

          <div className="p-6 flex flex-col sm:flex-row items-center gap-6">
            <AvatarMonogram name={currentDonor.name} color={currentDonor.avatarColor} size="xl" />
            <div className="flex-1 text-center sm:text-left min-w-0">
              <div className="flex items-center justify-center sm:justify-start gap-1.5">
                <h2 className="text-xl font-bold text-[#682D91]">{currentDonor.name}</h2>
                {currentDonor.verified && <BadgeCheck className="w-5 h-5 text-[#00A651]" />}
              </div>
              <div className="text-xs text-slate-500 font-en">{currentDonor.nameEn}</div>
              <div className="mt-3 flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs text-slate-600">
                <span className="px-3 py-1 rounded-lg bg-[#ED1C24] text-white font-bold font-en text-sm">
                  {currentDonor.bloodGroup}
                </span>
                <span>{currentDonor.upazila}, {currentDonor.district}</span>
              </div>
              <div className="mt-3 text-xs text-slate-500">
                মোট রক্তদান: <strong className="text-[#682D91] tabular-nums">{toBnNumber(currentDonor.totalDonations)} বার</strong> · সদস্য: {formatBnDate(currentDonor.memberSince)}
              </div>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 shrink-0">
              <QRCodeSVG
                value={`HBBWA-DEMO:${currentDonor.donorCode}:${currentDonor.bloodGroup}`}
                size={88}
                fgColor="#682D91"
              />
            </div>
          </div>

          <div className="px-6 py-2.5 bg-[#F2EEF6] border-t border-[#682D91]/15 text-[11px] text-[#682D91] flex justify-between items-center font-medium">
            <span>মানবতার প্রয়োজনে, হাটহাজারীর কল্যাণে</span>
            <span className="font-en font-semibold">DEMO ID</span>
          </div>
        </div>
      </div>
    </div>
  );
};
