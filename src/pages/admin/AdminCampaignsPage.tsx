import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import { useDemoApp } from '../../context/DemoAppContext';
import { StatusText } from '../../components/common/StatusText';
import { useToast } from '../../components/common/ToastProvider';
import { formatBnDate, toBnNumber } from '../../utils/format';

export const AdminCampaignsPage: React.FC = () => {
  const { campaigns, campaignApplications, setCampaignApplications, addLog } = useDemoApp();
  const { showToast } = useToast();
  const [tab, setTab] = useState<'campaigns' | 'applications'>('campaigns');

  const updateAppStatus = (id: string, name: string, status: 'অনুমোদিত' | 'বাতিল') => {
    setCampaignApplications((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    addLog(`আবেদন ${status}`, 'ক্যাম্পেইন ব্যবস্থাপনা', name);
    showToast(`${name} এর আবেদন "${status}" করা হয়েছে।`, 'info');
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-[#102344]">ক্যাম্পেইন ব্যবস্থাপনা</h2>
        <p className="text-sm text-slate-500">আসন্ন, চলমান ও সম্পন্ন ক্যাম্পেইন এবং প্রাতিষ্ঠানিক আবেদনসমূহ।</p>
      </div>

      <div className="inline-flex p-1 rounded-lg bg-slate-200/70">
        <button type="button" onClick={() => setTab('campaigns')} className={`px-4 py-1.5 rounded-md text-xs font-semibold ${tab === 'campaigns' ? 'bg-white text-[#102344] shadow-sm' : 'text-slate-600'}`}>
          সকল ক্যাম্পেইন ({toBnNumber(campaigns.length)})
        </button>
        <button type="button" onClick={() => setTab('applications')} className={`px-4 py-1.5 rounded-md text-xs font-semibold ${tab === 'applications' ? 'bg-white text-[#102344] shadow-sm' : 'text-slate-600'}`}>
          প্রাতিষ্ঠানিক আবেদন ({toBnNumber(campaignApplications.length)})
        </button>
      </div>

      {tab === 'campaigns' ? (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-xs text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">ক্যাম্পেইনের নাম</th>
                  <th className="px-4 py-3">ধরন</th>
                  <th className="px-4 py-3">তারিখ ও স্থান</th>
                  <th className="px-4 py-3">অংশগ্রহণকারী</th>
                  <th className="px-4 py-3">অবস্থা</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {campaigns.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-[#102344]">{c.title}</td>
                    <td className="px-4 py-3 text-slate-600">{c.category}</td>
                    <td className="px-4 py-3 text-slate-600">{formatBnDate(c.date)} · {c.district}</td>
                    <td className="px-4 py-3 tabular-nums font-medium">{toBnNumber(c.registeredParticipants)} / {toBnNumber(c.expectedParticipants)}</td>
                    <td className="px-4 py-3"><StatusText label={c.status} variant={c.status === 'চলমান' ? 'success' : c.status === 'আসন্ন' ? 'navy' : 'neutral'} showIcon={false} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-xs text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">প্রতিষ্ঠান</th>
                  <th className="px-4 py-3">যোগাযোগকারী</th>
                  <th className="px-4 py-3">এলাকা</th>
                  <th className="px-4 py-3">সম্ভাব্য সংখ্যা</th>
                  <th className="px-4 py-3">অবস্থা</th>
                  <th className="px-4 py-3 text-right">পদক্ষেপ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {campaignApplications.map((a) => (
                  <tr key={a.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-[#102344]">{a.institutionName}</td>
                    <td className="px-4 py-3 text-slate-600">{a.contactPerson} ({a.maskedPhone})</td>
                    <td className="px-4 py-3 text-slate-600">{a.upazila}, {a.district}</td>
                    <td className="px-4 py-3 tabular-nums">{toBnNumber(a.expectedParticipants)} জন</td>
                    <td className="px-4 py-3"><StatusText label={a.status} variant={a.status === 'অনুমোদিত' ? 'success' : a.status === 'বাতিল' ? 'danger' : 'warning'} /></td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <button type="button" onClick={() => updateAppStatus(a.id, a.institutionName, 'অনুমোদিত')} className="p-1.5 rounded hover:bg-emerald-50 text-[#16A34A]"><Check className="w-4 h-4" /></button>
                        <button type="button" onClick={() => updateAppStatus(a.id, a.institutionName, 'বাতিল')} className="p-1.5 rounded hover:bg-red-50 text-[#D62828]"><X className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
