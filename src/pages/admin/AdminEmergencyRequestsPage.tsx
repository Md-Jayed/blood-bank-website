import React from 'react';
import { CheckCircle2, AlertTriangle, Pin } from 'lucide-react';
import { useDemoApp } from '../../context/DemoAppContext';
import { StatusText, getRequestStatusVariant } from '../../components/common/StatusText';
import { useToast } from '../../components/common/ToastProvider';
import { formatBnDate, toBnNumber } from '../../utils/format';

export const AdminEmergencyRequestsPage: React.FC = () => {
  const { bloodRequests, setBloodRequests, addLog } = useDemoApp();
  const { showToast } = useToast();

  const toggleBoard = (id: string, name: string) => {
    setBloodRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, isEmergencyBoard: !r.isEmergencyBoard } : r))
    );
    addLog('বোর্ড টগল', 'জরুরি আবেদন', name);
    showToast('হোমপেজ জরুরি বোর্ড প্রদর্শন পরিবর্তিত হয়েছে।', 'info');
  };

  const approveEmergency = (id: string, name: string) => {
    setBloodRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'অনুমোদিত', isEmergencyBoard: true } : r))
    );
    addLog('জরুরি অনুমোদন', 'জরুরি আবেদন', name);
    showToast('জরুরি আবেদনটি অনুমোদিত হয়ে হোমপেজে পিন করা হয়েছে।', 'success');
  };

  const urgent = bloodRequests.filter((r) => r.urgency !== 'সাধারণ' || r.isEmergencyBoard);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-[#102344]">জরুরি আবেদন অনুমোদন ও বোর্ড ব্যবস্থাপনা</h2>
        <p className="text-sm text-slate-500">হোমপেজের জরুরি বোর্ডে কোন আবেদনগুলো প্রদর্শিত হবে তা নিয়ন্ত্রণ করুন।</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {urgent.map((r) => (
          <div key={r.id} className="bg-white rounded-xl border border-red-200/80 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#D62828] text-white font-bold text-lg flex items-center justify-center font-en">
                    {r.bloodGroup}
                  </div>
                  <div>
                    <div className="font-bold text-[#102344]">{r.patientName}</div>
                    <div className="text-xs text-slate-500">{r.hospitalName}, {r.district}</div>
                  </div>
                </div>
                <StatusText label={r.status} variant={getRequestStatusVariant(r.status)} />
              </div>
              <p className="mt-3 text-xs text-slate-600">{r.diagnosis} · {toBnNumber(r.bags)} ব্যাগ · {formatBnDate(r.requiredDate)}</p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => approveEmergency(r.id, r.patientName)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#16A34A] text-white text-xs font-semibold hover:bg-emerald-700"
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> অনুমোদন
              </button>
              <button
                type="button"
                onClick={() => toggleBoard(r.id, r.patientName)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                  r.isEmergencyBoard
                    ? 'border-[#D62828] text-[#D62828] bg-red-50'
                    : 'border-slate-200 text-slate-700 bg-white'
                }`}
              >
                <Pin className="w-3.5 h-3.5" />
                {r.isEmergencyBoard ? 'বোর্ড থেকে সরান' : 'বোর্ডে পিন করুন'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {urgent.length === 0 && (
        <div className="p-8 text-center bg-white rounded-xl border border-slate-200 text-sm text-slate-500 flex flex-col items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-slate-400" />
          কোনো জরুরি আবেদন নেই।
        </div>
      )}
    </div>
  );
};
