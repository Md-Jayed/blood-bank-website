import React from 'react';
import { useDemoApp } from '../../context/DemoAppContext';
import { formatBnDate, toBnNumber } from '../../utils/format';

export const DonorDonationsPage: React.FC = () => {
  const { currentDonor } = useDemoApp();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#102344]">রক্তদানের ইতিহাস</h1>
        <p className="text-sm text-slate-500 mt-1">
          মোট সফল রক্তদান: <strong className="text-[#D62828] tabular-nums">{toBnNumber(currentDonor.totalDonations)} বার</strong> (ডেমো রেকর্ড)।
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-5 py-3.5 font-semibold">তারিখ</th>
                <th className="px-5 py-3.5 font-semibold">হাসপাতাল / ক্যাম্প</th>
                <th className="px-5 py-3.5 font-semibold">জেলা</th>
                <th className="px-5 py-3.5 font-semibold">রোগীর ধরন</th>
                <th className="px-5 py-3.5 font-semibold text-right">ব্যাগ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {currentDonor.donationHistory.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3.5 whitespace-nowrap font-medium text-[#102344]">{formatBnDate(item.date)}</td>
                  <td className="px-5 py-3.5 text-slate-700">{item.hospital}</td>
                  <td className="px-5 py-3.5 text-slate-600">{item.district}</td>
                  <td className="px-5 py-3.5 text-slate-600">{item.patientType}</td>
                  <td className="px-5 py-3.5 text-right font-semibold tabular-nums text-[#D62828]">{toBnNumber(item.bags)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
