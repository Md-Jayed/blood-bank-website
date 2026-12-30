import React, { useState } from 'react';
import { Check, X, Trash2 } from 'lucide-react';
import { useDemoApp } from '../../context/DemoAppContext';
import { StatusText } from '../../components/common/StatusText';
import { useToast } from '../../components/common/ToastProvider';
import { GratitudeMessage } from '../../types';
import { formatBnDate } from '../../utils/format';

export const AdminGratitudePage: React.FC = () => {
  const { gratitudeMessages, setGratitudeMessages, addLog } = useDemoApp();
  const { showToast } = useToast();
  const [tab, setTab] = useState<'সব' | 'অপেক্ষমাণ' | 'অনুমোদিত' | 'বাতিল'>('সব');

  const filtered = gratitudeMessages.filter((g) => tab === 'সব' || g.status === tab);

  const setStatus = (g: GratitudeMessage, status: GratitudeMessage['status']) => {
    setGratitudeMessages((prev) => prev.map((x) => (x.id === g.id ? { ...x, status } : x)));
    addLog(`বার্তা ${status}`, 'কৃতজ্ঞতা ওয়াল', g.senderName);
    showToast(`বার্তাটি "${status}" করা হয়েছে।`, 'info');
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-[#102344]">কৃতজ্ঞতা ওয়াল মডারেশন</h2>
        <p className="text-sm text-slate-500">রক্তগ্রহীতাদের ধন্যবাদ বার্তা পর্যালোচনা, অনুমোদন বা বাতিল করুন।</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(['সব', 'অপেক্ষমাণ', 'অনুমোদিত', 'বাতিল'] as const).map((t) => (
          <button key={t} type="button" onClick={() => setTab(t)} className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${tab === t ? 'bg-[#102344] text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((g) => (
          <div key={g.id} className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs mb-2">
                <strong className="text-[#102344] text-sm">{g.senderName}</strong>
                <StatusText label={g.status} variant={g.status === 'অনুমোদিত' ? 'success' : g.status === 'বাতিল' ? 'danger' : 'warning'} />
              </div>
              <div className="text-xs text-slate-500 mb-3">{g.relation} · <span className="font-en font-bold text-[#D62828]">{g.bloodGroup}</span> · {formatBnDate(g.date)}</div>
              <p className="text-sm text-slate-700 leading-relaxed">{g.message}</p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
              <button type="button" onClick={() => setStatus(g, 'অনুমোদিত')} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-50 text-[#16A34A] text-xs font-semibold hover:bg-emerald-100"><Check className="w-3.5 h-3.5" /> অনুমোদন</button>
              <button type="button" onClick={() => setStatus(g, 'বাতিল')} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-50 text-amber-800 text-xs font-semibold hover:bg-amber-100"><X className="w-3.5 h-3.5" /> বাতিল</button>
              <button type="button" onClick={() => { setGratitudeMessages((prev) => prev.filter((x) => x.id !== g.id)); showToast('বার্তাটি মুছে ফেলা হয়েছে।', 'warning'); }} className="p-1.5 rounded-lg hover:bg-red-50 text-[#D62828]"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
