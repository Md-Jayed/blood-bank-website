import React, { useMemo, useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Download, Plus } from 'lucide-react';
import { useDemoApp } from '../../context/DemoAppContext';
import { Modal } from '../../components/common/Modal';
import { useToast } from '../../components/common/ToastProvider';
import { exportToCsv, formatBDT, formatBnDate } from '../../utils/format';

export const AdminFinancePage: React.FC = () => {
  const { transactions, setTransactions, addLog } = useDemoApp();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    type: 'আয়' as 'আয়' | 'ব্যয়',
    title: '',
    project: 'সাধারণ তহবিল',
    category: 'অনুদান',
    amount: 5000,
  });

  const totals = useMemo(() => {
    const income = transactions.filter((t) => t.type === 'আয়').reduce((s, t) => s + t.amount, 0);
    const expense = transactions.filter((t) => t.type === 'ব্যয়').reduce((s, t) => s + t.amount, 0);
    return { income, expense, balance: income - expense };
  }, [transactions]);

  const chartData = [
    { name: 'মোট আয়', amount: totals.income },
    { name: 'মোট ব্যয়', amount: totals.expense },
    { name: 'অবশিষ্ট তহবিল', amount: totals.balance },
  ];

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `${form.type === 'আয়' ? 'TXN' : 'VCH'}-DM-${Math.floor(300 + Math.random() * 600)}`;
    setTransactions((prev) => [
      {
        id: `fin-${Date.now()}`,
        type: form.type,
        title: form.title,
        project: form.project,
        category: form.category,
        amount: form.amount,
        date: new Date().toISOString().slice(0, 10),
        reference: ref,
        recordedBy: 'অ্যাডমিন (ডেমো)',
      },
      ...prev,
    ]);
    addLog(`লেনদেন যুক্ত (${form.type})`, 'তহবিল ও ব্যয়', `${form.title} (${ref})`);
    showToast('নতুন লেনদেন ডেমো লেজারে যুক্ত হয়েছে।', 'success');
    setOpen(false);
    setForm({ type: 'আয়', title: '', project: 'সাধারণ তহবিল', category: 'অনুদান', amount: 5000 });
  };

  const handleExport = () => {
    exportToCsv(
      'roktosetu-finance-demo.csv',
      ['Reference', 'Type', 'Title', 'Project', 'Amount (BDT)', 'Date'],
      transactions.map((t) => [t.reference, t.type, t.title, t.project, t.amount, t.date])
    );
    showToast('ডেমো আর্থিক প্রতিবেদন CSV হিসেবে ডাউনলোড হয়েছে।', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#102344]">তহবিল ও ব্যয় ব্যবস্থাপনা</h2>
          <p className="text-sm text-slate-500">স্বচ্ছ হিসাব সংরক্ষণ ও প্রকল্পভিত্তিক তহবিল অগ্রগতি (ডেমো ডেটা)।</p>
        </div>
        <div className="flex gap-2.5">
          <button type="button" onClick={handleExport} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-[#102344]">
            <Download className="w-4 h-4" /> রিপোর্ট এক্সপোর্ট
          </button>
          <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#D62828] hover:bg-[#A4161A] text-white text-xs font-semibold">
            <Plus className="w-4 h-4" /> লেনদেন যুক্ত
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="text-xs text-slate-500">মোট সংগৃহীত তহবিল</div>
          <div className="mt-2 text-2xl sm:text-3xl font-bold text-[#16A34A] tabular-nums">{formatBDT(totals.income)}</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="text-xs text-slate-500">মোট ব্যয়</div>
          <div className="mt-2 text-2xl sm:text-3xl font-bold text-[#D62828] tabular-nums">{formatBDT(totals.expense)}</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="text-xs text-slate-500">অবশিষ্ট তহবিল</div>
          <div className="mt-2 text-2xl sm:text-3xl font-bold text-[#102344] tabular-nums">{formatBDT(totals.balance)}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="text-sm font-bold text-[#102344] mb-4">আয়-ব্যয় তুলনামূলক চিত্র</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="amount" name="টাকা" fill="#102344" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="text-sm font-bold text-[#102344]">প্রকল্পভিত্তিক তহবিল অগ্রগতি</h3>
          {[
            { name: 'শীতবস্ত্র বিতরণ ২০২৬', raised: 345000, goal: 400000 },
            { name: 'থ্যালাসেমিয়া শিশু সহায়তা', raised: 195000, goal: 300000 },
            { name: 'গ্রুপিং ক্যাম্পেইন তহবিল', raised: 85000, goal: 120000 },
          ].map((p) => {
            const pct = Math.min(100, Math.round((p.raised / p.goal) * 100));
            return (
              <div key={p.name}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-[#102344]">{p.name}</span>
                  <span className="tabular-nums text-slate-600">{formatBDT(p.raised)} / {formatBDT(p.goal)}</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-[#16A34A] rounded-full" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">রেফারেন্স</th>
                <th className="px-4 py-3">বিবরণ</th>
                <th className="px-4 py-3">প্রকল্প</th>
                <th className="px-4 py-3">ধরন</th>
                <th className="px-4 py-3">তারিখ</th>
                <th className="px-4 py-3 text-right">পরিমাণ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {transactions.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-slate-500">{t.reference}</td>
                  <td className="px-4 py-3 font-semibold text-[#102344]">{t.title}</td>
                  <td className="px-4 py-3 text-slate-600">{t.project}</td>
                  <td className={`px-4 py-3 font-semibold ${t.type === 'আয়' ? 'text-[#16A34A]' : 'text-[#D62828]'}`}>{t.type}</td>
                  <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{formatBnDate(t.date)}</td>
                  <td className={`px-4 py-3 text-right font-bold tabular-nums ${t.type === 'আয়' ? 'text-[#16A34A]' : 'text-[#D62828]'}`}>
                    {t.type === 'আয়' ? '+' : '-'} {formatBDT(t.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="নতুন আর্থিক লেনদেন যুক্ত করুন (ডেমো)">
        <form onSubmit={handleAdd} className="space-y-4 text-sm">
          <div className="grid grid-cols-2 gap-3">
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as 'আয়' | 'ব্যয়' })} className="h-10 px-3 rounded-lg border border-slate-200 bg-white">
              <option value="আয়">আয়</option>
              <option value="ব্যয়">ব্যয়</option>
            </select>
            <input type="number" min={1} required value={form.amount} onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })} className="h-10 px-3 rounded-lg border border-slate-200 tabular-nums" />
          </div>
          <input type="text" required placeholder="লেনদেনের বিবরণ" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-200" />
          <input type="text" placeholder="প্রকল্পের নাম" value={form.project} onChange={(e) => setForm({ ...form, project: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-200" />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold">বাতিল</button>
            <button type="submit" className="px-5 py-2 rounded-lg bg-[#D62828] text-white text-xs font-semibold">সংরক্ষণ</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
