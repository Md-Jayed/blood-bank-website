import React, { useState } from 'react';
import { Plus, Pencil, Trash2, CheckCircle2, Bold, Italic, List } from 'lucide-react';
import { useDemoApp } from '../../context/DemoAppContext';
import { IMAGES } from '../../data/demoData';
import { SmartImage } from '../../components/common/SmartImage';
import { ConfirmDialog, Modal } from '../../components/common/Modal';
import { StatusText } from '../../components/common/StatusText';
import { useToast } from '../../components/common/ToastProvider';
import { ActivityCategory, ContentStatus, SocialActivity } from '../../types';
import { formatBnDate } from '../../utils/format';

const CATS: ActivityCategory[] = [
  'রক্তের গ্রুপিং ক্যাম্পেইন',
  'শীতবস্ত্র বিতরণ',
  'ইফতার সামগ্রী বিতরণ',
  'বন্যার্তদের সহায়তা',
  'এতিমদের সহায়তা',
  'অন্যান্য মানবিক কার্যক্রম',
];

export const AdminActivitiesPage: React.FC = () => {
  const { activities, setActivities, addLog } = useDemoApp();
  const { showToast } = useToast();
  const [statusTab, setStatusTab] = useState<'সব' | ContentStatus>('সব');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<SocialActivity | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<SocialActivity | null>(null);

  const [form, setForm] = useState({
    title: '',
    category: CATS[0] as ActivityCategory,
    location: 'ঢাকা',
    excerpt: '',
    body: '',
    status: 'খসড়া' as ContentStatus,
    image: IMAGES.groupingCamp as string,
  });

  const filtered = activities.filter((a) => statusTab === 'সব' || a.status === statusTab);

  const openNew = () => {
    setEditing(null);
    setForm({ title: '', category: CATS[0], location: 'ঢাকা', excerpt: '', body: '', status: 'খসড়া', image: IMAGES.groupingCamp });
    setModalOpen(true);
  };

  const openEdit = (a: SocialActivity) => {
    setEditing(a);
    setForm({
      title: a.title,
      category: a.category,
      location: a.location,
      excerpt: a.excerpt,
      body: a.content.join('\n\n'),
      status: a.status,
      image: a.image,
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    if (editing) {
      setActivities((prev) =>
        prev.map((a) =>
          a.id === editing.id
            ? { ...a, title: form.title, category: form.category, location: form.location, excerpt: form.excerpt, content: form.body.split('\n\n').filter(Boolean), status: form.status, image: form.image }
            : a
        )
      );
      addLog('পোস্ট সম্পাদনা', 'কার্যক্রম ও পোস্ট', form.title);
      showToast('পোস্ট হালনাগাদ হয়েছে (ডেমো)।', 'success');
    } else {
      setActivities((prev) => [
        {
          id: `act-${Date.now()}`,
          slug: `activity-${Date.now()}`,
          title: form.title,
          category: form.category,
          excerpt: form.excerpt || form.title,
          content: form.body.split('\n\n').filter(Boolean),
          date: new Date().toISOString().slice(0, 10),
          location: form.location,
          district: 'ঢাকা',
          image: form.image,
          gallery: [form.image],
          beneficiariesCount: 100,
          volunteersCount: 15,
          status: form.status,
          author: 'অ্যাডমিন (ডেমো)',
        },
        ...prev,
      ]);
      addLog('নতুন পোস্ট তৈরি', 'কার্যক্রম ও পোস্ট', form.title);
      showToast('নতুন পোস্ট ডেমো তালিকায় যুক্ত হয়েছে।', 'success');
    }
    setModalOpen(false);
  };

  const publish = (a: SocialActivity) => {
    setActivities((prev) => prev.map((x) => (x.id === a.id ? { ...x, status: 'প্রকাশিত' } : x)));
    addLog('পোস্ট প্রকাশ', 'কার্যক্রম ও পোস্ট', a.title);
    showToast('পোস্টটি প্রকাশিত হিসেবে চিহ্নিত হয়েছে।', 'success');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#102344]">কার্যক্রম ও পোস্ট ব্যবস্থাপনা</h2>
          <p className="text-sm text-slate-500">খসড়া, অনুমোদনের অপেক্ষায় এবং প্রকাশিত পোস্ট পরিচালনা করুন।</p>
        </div>
        <button type="button" onClick={openNew} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#D62828] hover:bg-[#A4161A] text-white text-sm font-semibold">
          <Plus className="w-4 h-4" /> নতুন পোস্ট
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {(['সব', 'প্রকাশিত', 'অনুমোদনের অপেক্ষায়', 'খসড়া'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setStatusTab(t)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
              statusTab === t ? 'bg-[#102344] text-white' : 'bg-white border border-slate-200 text-slate-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((a) => (
          <div key={a.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="h-40 bg-slate-100">
              <SmartImage src={a.image} alt={a.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                  <span className="text-slate-500 truncate">{a.category}</span>
                  <StatusText
                    label={a.status}
                    variant={a.status === 'প্রকাশিত' ? 'success' : a.status === 'খসড়া' ? 'neutral' : 'warning'}
                    showIcon={false}
                  />
                </div>
                <h3 className="text-sm font-bold text-[#102344] leading-snug">{a.title}</h3>
                <div className="mt-1 text-[11px] text-slate-500">{formatBnDate(a.date)} · {a.location}</div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                {a.status !== 'প্রকাশিত' ? (
                  <button type="button" onClick={() => publish(a)} className="inline-flex items-center gap-1 text-xs font-semibold text-[#16A34A]">
                    <CheckCircle2 className="w-3.5 h-3.5" /> প্রকাশ
                  </button>
                ) : (
                  <span className="text-[11px] text-slate-400">লাইভ (ডেমো)</span>
                )}
                <div className="flex gap-1">
                  <button type="button" onClick={() => openEdit(a)} className="p-1.5 rounded hover:bg-slate-100 text-slate-600"><Pencil className="w-3.5 h-3.5" /></button>
                  <button type="button" onClick={() => setDeleteTarget(a)} className="p-1.5 rounded hover:bg-red-50 text-[#D62828]"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'পোস্ট সম্পাদনা' : 'নতুন কার্যক্রম পোস্ট'} size="lg">
        <form onSubmit={handleSave} className="space-y-4 text-sm">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">শিরোনাম *</label>
            <input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-200" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as ActivityCategory })} className="h-10 px-3 rounded-lg border border-slate-200 bg-white text-xs">
              {CATS.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <input type="text" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="স্থান" className="h-10 px-3 rounded-lg border border-slate-200 text-xs" />
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as ContentStatus })} className="h-10 px-3 rounded-lg border border-slate-200 bg-white text-xs">
              <option value="খসড়া">খসড়া</option>
              <option value="অনুমোদনের অপেক্ষায়">অনুমোদনের অপেক্ষায়</option>
              <option value="প্রকাশিত">প্রকাশিত</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">ছবি নির্বাচন (ডেমো গ্যালারি)</label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {Object.values(IMAGES).map((img) => (
                <button key={img} type="button" onClick={() => setForm({ ...form, image: img })} className={`h-14 rounded-lg overflow-hidden border-2 ${form.image === img ? 'border-[#D62828]' : 'border-transparent'}`}>
                  <SmartImage src={img} alt="বিকল্প ছবি" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">সংক্ষিপ্ত সারসংক্ষেপ</label>
            <input type="text" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-200" />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-700">মূল বিবরণ (রিচ টেক্সট ইউআই)</label>
              <div className="flex items-center gap-1 border border-slate-200 rounded-md p-0.5 text-slate-500">
                <button type="button" onClick={() => setForm((f) => ({ ...f, body: `${f.body} **গুরুত্বপূর্ণ**` }))} className="p-1 hover:bg-slate-100 rounded"><Bold className="w-3.5 h-3.5" /></button>
                <button type="button" onClick={() => setForm((f) => ({ ...f, body: `${f.body} *বিস্তারিত*` }))} className="p-1 hover:bg-slate-100 rounded"><Italic className="w-3.5 h-3.5" /></button>
                <button type="button" onClick={() => setForm((f) => ({ ...f, body: `${f.body}\n- পয়েন্ট` }))} className="p-1 hover:bg-slate-100 rounded"><List className="w-3.5 h-3.5" /></button>
              </div>
            </div>
            <textarea rows={5} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} className="w-full p-3 rounded-lg border border-slate-200" />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold">বাতিল</button>
            <button type="submit" className="px-5 py-2 rounded-lg bg-[#D62828] text-white text-xs font-semibold">সংরক্ষণ</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (!deleteTarget) return;
          setActivities((prev) => prev.filter((x) => x.id !== deleteTarget.id));
          showToast('পোস্ট ডেমো তালিকা থেকে মুছে ফেলা হয়েছে।', 'warning');
        }}
        title="পোস্ট মুছে ফেলবেন?"
        description={`"${deleteTarget?.title}" পোস্টটি মুছে ফেলা হবে।`}
      />
    </div>
  );
};
