import React, { useState } from 'react';
import { Check, X, Eye } from 'lucide-react';
import { useDemoApp } from '../../context/DemoAppContext';
import { StatusText, getRequestStatusVariant } from '../../components/common/StatusText';
import { Modal } from '../../components/common/Modal';
import { useToast } from '../../components/common/ToastProvider';
import { BloodRequest, RequestStatus } from '../../types';
import { formatBnDate, toBnNumber } from '../../utils/format';

export const AdminBloodRequestsPage: React.FC = () => {
  const { bloodRequests, setBloodRequests, addLog } = useDemoApp();
  const { showToast } = useToast();
  const [statusFilter, setStatusFilter] = useState('সব');
  const [selected, setSelected] = useState<BloodRequest | null>(null);

  const filtered = bloodRequests.filter((r) => statusFilter === 'সব' || r.status === statusFilter);

  const updateStatus = (r: BloodRequest, status: RequestStatus) => {
    setBloodRequests((prev) => prev.map((x) => (x.id === r.id ? { ...x, status } : x)));
    addLog(`স্ট্যাটাস → ${status}`, 'রক্তের আবেদন', `${r.patientName} (${r.bloodGroup})`);
    showToast(`${r.patientName} এর আবেদন "${status}" হিসেবে চিহ্নিত হয়েছে।`, 'info');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#102344]">রক্তের আবেদন ব্যবস্থাপনা</h2>
          <p className="text-sm text-slate-500">সকল আবেদন অনুমোদন, প্রত্যাখ্যান বা সম্পন্ন হিসেবে চিহ্নিত করুন।</p>
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="h-9 px-3 rounded-lg border border-slate-200 text-xs bg-white">
          <option value="সব">সকল অবস্থা</option>
          <option value="জরুরি">জরুরি</option>
          <option value="অপেক্ষমাণ">অপেক্ষমাণ</option>
          <option value="অনুমোদিত">অনুমোদিত</option>
          <option value="সম্পন্ন">সম্পন্ন</option>
          <option value="বাতিল">বাতিল</option>
        </select>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 font-semibold">রোগী</th>
                <th className="px-4 py-3 font-semibold">গ্রুপ ও ব্যাগ</th>
                <th className="px-4 py-3 font-semibold">হাসপাতাল</th>
                <th className="px-4 py-3 font-semibold">প্রয়োজনের তারিখ</th>
                <th className="px-4 py-3 font-semibold">অবস্থা</th>
                <th className="px-4 py-3 font-semibold text-right">পদক্ষেপ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filtered.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-[#102344]">{r.patientName}</td>
                  <td className="px-4 py-3 font-en font-bold text-[#D62828]">{r.bloodGroup} · {toBnNumber(r.bags)} ব্যাগ</td>
                  <td className="px-4 py-3 text-slate-600">{r.hospitalName}, {r.district}</td>
                  <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{formatBnDate(r.requiredDate)}</td>
                  <td className="px-4 py-3"><StatusText label={r.status} variant={getRequestStatusVariant(r.status)} /></td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <button type="button" onClick={() => setSelected(r)} className="p-1.5 rounded hover:bg-slate-100 text-slate-600" title="দেখুন"><Eye className="w-4 h-4" /></button>
                      <button type="button" onClick={() => updateStatus(r, 'অনুমোদিত')} className="p-1.5 rounded hover:bg-emerald-50 text-[#16A34A]" title="অনুমোদন"><Check className="w-4 h-4" /></button>
                      <button type="button" onClick={() => updateStatus(r, 'বাতিল')} className="p-1.5 rounded hover:bg-red-50 text-[#D62828]" title="বাতিল"><X className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.patientName || ''}>
        {selected && (
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-slate-100"><span className="text-slate-500">হাসপাতাল</span><strong>{selected.hospitalName}</strong></div>
            <div className="flex justify-between py-2 border-b border-slate-100"><span className="text-slate-500">যোগাযোগকারী</span><strong>{selected.contactPerson}</strong></div>
            <div className="flex justify-between py-2 border-b border-slate-100"><span className="text-slate-500">রোগের বিবরণ</span><strong>{selected.diagnosis}</strong></div>
            <div className="pt-3 flex justify-end gap-2">
              <button type="button" onClick={() => { updateStatus(selected, 'সম্পন্ন'); setSelected(null); }} className="px-4 py-2 rounded-lg bg-[#16A34A] text-white text-xs font-semibold">সম্পন্ন চিহ্নিত করুন</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
