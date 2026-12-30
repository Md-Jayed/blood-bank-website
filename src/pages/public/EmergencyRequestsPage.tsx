import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Plus } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { EmptyState } from '../../components/common/EmptyState';
import { StatusText, getRequestStatusVariant } from '../../components/common/StatusText';
import { Modal } from '../../components/common/Modal';
import { useDemoApp } from '../../context/DemoAppContext';
import { BD_DISTRICTS, BLOOD_GROUPS } from '../../data/locations';
import { formatBnDate, toBnNumber } from '../../utils/format';
import { BloodRequest } from '../../types';

export const EmergencyRequestsPage: React.FC = () => {
  const { bloodRequests } = useDemoApp();
  const [group, setGroup] = useState('');
  const [district, setDistrict] = useState('');
  const [status, setStatus] = useState('');
  const [selected, setSelected] = useState<BloodRequest | null>(null);

  const filtered = useMemo(() => {
    return bloodRequests.filter((r) => {
      if (group && r.bloodGroup !== group) return false;
      if (district && r.district !== district) return false;
      if (status && r.status !== status) return false;
      return true;
    });
  }, [bloodRequests, group, district, status]);

  return (
    <div>
      <PageHeader
        title="জরুরি রক্তের আবেদনসমূহ"
        description="সকল ডেমো রক্তের আবেদন রক্তের গ্রুপ, জেলা এবং অবস্থা অনুযায়ী ফিল্টার করে দেখুন।"
        breadcrumbs={[{ label: 'জরুরি রক্তের আবেদন' }]}
        action={
          <Link
            to="/blood-request"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#ED1C24] hover:bg-[#C41219] text-white text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>নতুন আবেদন</span>
          </Link>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 mb-6 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <select value={group} onChange={(e) => setGroup(e.target.value)} className="h-10 px-3 rounded-lg border border-slate-200 text-sm bg-white">
            <option value="">সকল রক্তের গ্রুপ</option>
            {BLOOD_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
          <select value={district} onChange={(e) => setDistrict(e.target.value)} className="h-10 px-3 rounded-lg border border-slate-200 text-sm bg-white">
            <option value="">সকল জেলা</option>
            {BD_DISTRICTS.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="h-10 px-3 rounded-lg border border-slate-200 text-sm bg-white">
            <option value="">সকল অবস্থা</option>
            <option value="জরুরি">জরুরি</option>
            <option value="অপেক্ষমাণ">অপেক্ষমাণ</option>
            <option value="অনুমোদিত">অনুমোদিত</option>
            <option value="সম্পন্ন">সম্পন্ন</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="কোনো আবেদন পাওয়া যায়নি"
            description="নির্বাচিত ফিল্টারে কোনো ডেমো আবেদন নেই।"
            actionLabel="ফিল্টার পরিষ্কার করুন"
            onAction={() => {
              setGroup('');
              setDistrict('');
              setStatus('');
            }}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((req) => (
              <article key={req.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#ED1C24] text-white font-bold text-lg flex items-center justify-center font-en">
                      {req.bloodGroup}
                    </div>
                    <StatusText label={req.status} variant={getRequestStatusVariant(req.status)} />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#682D91]">{req.patientName}</h3>
                  <p className="mt-1 text-xs text-slate-600">{req.diagnosis}</p>
                  <div className="mt-3 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                      <span>{req.hospitalName}, {req.upazila}, {req.district}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{formatBnDate(req.requiredDate)} · {req.requiredTime} · {toBnNumber(req.bags)} ব্যাগ</span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(req)}
                  className="mt-4 w-full py-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-[#682D91] transition-colors"
                >
                  বিস্তারিত দেখুন
                </button>
              </article>
            ))}
          </div>
        )}
      </div>

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.patientName || ''} subtitle="রক্তের আবেদনের বিস্তারিত (ডেমো)">
        {selected && (
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500">রক্তের গ্রুপ</span>
              <strong className="text-[#ED1C24] font-en">{selected.bloodGroup} ({toBnNumber(selected.bags)} ব্যাগ)</strong>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500">হাসপাতাল</span>
              <strong className="text-[#682D91] text-right">{selected.hospitalName}</strong>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500">যোগাযোগকারী</span>
              <strong className="text-[#682D91]">{selected.contactPerson}</strong>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500">ফোন (মাস্ককৃত ডেমো)</span>
              <strong className="text-[#682D91] font-mono text-xs">{selected.maskedPhone}</strong>
            </div>
            <div className="pt-3 flex justify-end gap-2.5">
              <Link to="/emergency-poster" className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-[#682D91]">
                পোস্টার তৈরি
              </Link>
              <Link to={`/find-donors?group=${encodeURIComponent(selected.bloodGroup)}`} className="px-4 py-2 rounded-lg bg-[#ED1C24] text-white text-xs font-semibold">
                ডোনার খুঁজুন
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
