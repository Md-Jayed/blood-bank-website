import React, { useState } from 'react';
import { Plus, Shield, Power } from 'lucide-react';
import { useDemoApp } from '../../context/DemoAppContext';
import { Modal } from '../../components/common/Modal';
import { StatusText } from '../../components/common/StatusText';
import { useToast } from '../../components/common/ToastProvider';
import { AdminUser } from '../../types';

const ROLE_PERMS: Record<AdminUser['role'], string> = {
  'Super Admin': 'সকল মডিউল, অর্থ, ব্যবহারকারী ও সেটিংস পরিচালনা',
  Editor: 'রক্তদাতা, আবেদন, কার্যক্রম, ক্যাম্পেইন ও মডারেশন',
  Contributor: 'পোস্টের খসড়া তৈরি ও নির্ধারিত ক্যাম্পেইন আপডেট',
  Guest: 'শুধুমাত্র পাবলিক ওয়েবসাইট প্রিভিউ',
};

export const AdminUsersPage: React.FC = () => {
  const { users, setUsers, addLog } = useDemoApp();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', role: 'Editor' as AdminUser['role'], district: 'ঢাকা' });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setUsers((prev) => [
      { id: `usr-${Date.now()}`, name: form.name, email: form.email, role: form.role, district: form.district, lastActive: 'নতুন (ডেমো)', active: true },
      ...prev,
    ]);
    addLog('ব্যবহারকারী যুক্ত', 'ব্যবহারকারী ও রোল', `${form.name} (${form.role})`);
    showToast('ডেমো ব্যবহারকারী যুক্ত হয়েছে।', 'success');
    setOpen(false);
    setForm({ name: '', email: '', role: 'Editor', district: 'ঢাকা' });
  };

  const toggleActive = (u: AdminUser) => {
    setUsers((prev) => prev.map((x) => (x.id === u.id ? { ...x, active: !x.active } : x)));
    showToast(`${u.name} এর অ্যাকাউন্ট স্ট্যাটাস পরিবর্তিত হয়েছে।`, 'info');
  };

  const changeRole = (id: string, role: AdminUser['role']) => {
    setUsers((prev) => prev.map((x) => (x.id === id ? { ...x, role } : x)));
    showToast('ডেমো রোল পরিবর্তিত হয়েছে।', 'info');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#682D91]">ব্যবহারকারী ও রোল ব্যবস্থাপনা</h2>
          <p className="text-sm text-slate-500">ডেমো প্রিভিউ: প্রকৃত RBAC ও নিরাপত্তা ফেজ-২ (Supabase Auth) এ যুক্ত হবে।</p>
        </div>
        <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#ED1C24] text-white text-sm font-semibold">
          <Plus className="w-4 h-4" /> নতুন ব্যবহারকারী
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {(Object.keys(ROLE_PERMS) as AdminUser['role'][]).map((role) => (
          <div key={role} className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-center gap-1.5 text-sm font-bold text-[#682D91] font-en">
              <Shield className="w-4 h-4 text-[#ED1C24]" />
              <span>{role}</span>
            </div>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{ROLE_PERMS[role]}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">নাম</th>
                <th className="px-4 py-3">ইমেইল (ডেমো)</th>
                <th className="px-4 py-3">রোল</th>
                <th className="px-4 py-3">সর্বশেষ সক্রিয়</th>
                <th className="px-4 py-3">অবস্থা</th>
                <th className="px-4 py-3 text-right">নিয়ন্ত্রণ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-[#682D91]">{u.name}</td>
                  <td className="px-4 py-3 font-en text-slate-600">{u.email}</td>
                  <td className="px-4 py-3">
                    <select value={u.role} onChange={(e) => changeRole(u.id, e.target.value as AdminUser['role'])} className="h-8 px-2 rounded border border-slate-200 bg-white font-en text-xs">
                      <option value="Super Admin">Super Admin</option>
                      <option value="Editor">Editor</option>
                      <option value="Contributor">Contributor</option>
                      <option value="Guest">Guest</option>
                    </select>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{u.lastActive}</td>
                  <td className="px-4 py-3"><StatusText label={u.active ? 'সক্রিয়' : 'নিষ্ক্রিয়'} variant={u.active ? 'success' : 'neutral'} /></td>
                  <td className="px-4 py-3 text-right">
                    <button type="button" onClick={() => toggleActive(u)} className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-[#ED1C24]">
                      <Power className="w-3.5 h-3.5" /> {u.active ? 'বন্ধ করুন' : 'চালু করুন'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="নতুন ব্যবহারকারী যুক্ত করুন (ডেমো)">
        <form onSubmit={handleAdd} className="space-y-4 text-sm">
          <input type="text" required placeholder="পূর্ণ নাম" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-200" />
          <input type="email" required placeholder="email@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-200 font-en" />
          <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as AdminUser['role'] })} className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white font-en">
            <option value="Super Admin">Super Admin</option>
            <option value="Editor">Editor</option>
            <option value="Contributor">Contributor</option>
            <option value="Guest">Guest</option>
          </select>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold">বাতিল</button>
            <button type="submit" className="px-5 py-2 rounded-lg bg-[#ED1C24] text-white text-xs font-semibold">যুক্ত করুন</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
