import React, { useState } from 'react';
import { useDemoApp } from '../../context/DemoAppContext';
import { useToast } from '../../components/common/ToastProvider';

const TABS = [
  'প্রতিষ্ঠানের তথ্য',
  'ব্র্যান্ডিং',
  'যোগাযোগ',
  'সোশ্যাল মিডিয়া',
  'গোপনীয়তা',
  'SMS ও ইমেইল UI',
  'রিমাইন্ডার ও সাধারণ',
];

export const AdminSettingsPage: React.FC = () => {
  const { settings, setSettings, addLog } = useDemoApp();
  const { showToast } = useToast();
  const [tab, setTab] = useState(TABS[0]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addLog('সেটিংস হালনাগাদ', 'ওয়েবসাইট সেটিংস', tab);
    showToast('ডেমো সেটিংস বর্তমান সেশনের জন্য সংরক্ষিত হয়েছে।', 'success');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#682D91]">ওয়েবসাইট সেটিংস</h2>
        <p className="text-sm text-slate-500">সকল পরিবর্তন বর্তমান ফ্রন্টএন্ড ডেমো সেশনে প্রতিফলিত হবে।</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button key={t} type="button" onClick={() => setTab(t)} className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${tab === t ? 'bg-[#682D91] text-white' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'}`}>
            {t}
          </button>
        ))}
      </div>

      <form onSubmit={handleSave} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 max-w-3xl space-y-5 text-sm">
        {tab === 'প্রতিষ্ঠানের তথ্য' && (
          <>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">সংগঠনের নাম (বাংলা)</label>
              <input type="text" value={settings.orgName} onChange={(e) => setSettings({ ...settings, orgName: e.target.value })} className="w-full h-11 px-3.5 rounded-lg border border-slate-200" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">সংগঠনের নাম (ইংরেজি)</label>
              <input type="text" value={settings.orgNameEn} onChange={(e) => setSettings({ ...settings, orgNameEn: e.target.value })} className="w-full h-11 px-3.5 rounded-lg border border-slate-200 font-en" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">স্লোগান / ট্যাগলাইন</label>
              <input type="text" value={settings.tagline} onChange={(e) => setSettings({ ...settings, tagline: e.target.value })} className="w-full h-11 px-3.5 rounded-lg border border-slate-200" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">জরুরি ঘোষণা স্ট্রিপ বার্তা</label>
              <input type="text" value={settings.emergencyHeadline} onChange={(e) => setSettings({ ...settings, emergencyHeadline: e.target.value })} className="w-full h-11 px-3.5 rounded-lg border border-slate-200" />
            </div>
          </>
        )}

        {tab === 'ব্র্যান্ডিং' && (
          <div className="space-y-5">
            <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 bg-[#F8F7FB]">
              <img
                src="/assets/aistudio/logo-04_0e7ca045.png"
                alt="এইচবিবি ওয়েলফেয়ার অ্যাসোসিয়েশন লোগো"
                className="w-16 h-16 rounded-full object-contain bg-white ring-1 ring-[#682D91]/20 shrink-0"
              />
              <div>
                <div className="font-bold text-[#682D91]">এইচবিবি ওয়েলফেয়ার অ্যাসোসিয়েশন</div>
                <div className="text-xs text-slate-600 mt-0.5">মানবতার প্রয়োজনে, হাটহাজারীর কল্যাণে</div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: 'প্রাথমিক বেগুনি', hex: '#682D91' },
                { label: 'সেবা সবুজ', hex: '#00A651' },
                { label: 'রক্ত লাল', hex: '#ED1C24' },
              ].map((c) => (
                <div key={c.hex} className="p-3 rounded-xl border border-slate-200">
                  <div className="h-12 rounded-lg mb-2" style={{ backgroundColor: c.hex }} />
                  <div className="text-xs font-semibold text-[#682D91]">{c.label}</div>
                  <div className="text-[11px] font-mono text-slate-500">{c.hex}</div>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500">ফন্ট: বাংলায় Hind Siliguri এবং ইংরেজিতে Inter ব্যবহৃত হচ্ছে।</p>
          </div>
        )}

        {tab === 'যোগাযোগ' && (
          <>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">ইমেইল (নমুনা)</label>
              <input type="email" value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })} className="w-full h-11 px-3.5 rounded-lg border border-slate-200 font-en" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">হটলাইন (নমুনা লেবেলসহ)</label>
              <input type="text" value={settings.sampleHotline} onChange={(e) => setSettings({ ...settings, sampleHotline: e.target.value })} className="w-full h-11 px-3.5 rounded-lg border border-slate-200" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">ঠিকানা (নমুনা)</label>
              <input type="text" value={settings.address} onChange={(e) => setSettings({ ...settings, address: e.target.value })} className="w-full h-11 px-3.5 rounded-lg border border-slate-200" />
            </div>
          </>
        )}

        {tab === 'সোশ্যাল মিডিয়া' && (
          <>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Facebook URL</label>
              <input type="url" value={settings.facebookUrl} onChange={(e) => setSettings({ ...settings, facebookUrl: e.target.value })} className="w-full h-11 px-3.5 rounded-lg border border-slate-200 font-en" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">YouTube URL</label>
              <input type="url" value={settings.youtubeUrl} onChange={(e) => setSettings({ ...settings, youtubeUrl: e.target.value })} className="w-full h-11 px-3.5 rounded-lg border border-slate-200 font-en" />
            </div>
          </>
        )}

        {tab === 'গোপনীয়তা' && (
          <div className="space-y-4">
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" checked={settings.hideDonorPhone} onChange={(e) => setSettings({ ...settings, hideDonorPhone: e.target.checked })} className="mt-1" />
              <span>
                <strong className="block text-[#682D91]">পাবলিক প্রোফাইলে ফোন নম্বর গোপন রাখুন</strong>
                <span className="text-xs text-slate-500">দাতাদের ব্যক্তিগত নিরাপত্তার জন্য সুপারিশকৃত।</span>
              </span>
            </label>
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" checked={settings.hideExactAddress} onChange={(e) => setSettings({ ...settings, hideExactAddress: e.target.checked })} className="mt-1" />
              <span>
                <strong className="block text-[#682D91]">মানচিত্রে কেবল আনুমানিক এলাকা দেখান</strong>
                <span className="text-xs text-slate-500">কখনো সঠিক বাসার অবস্থান প্রদর্শিত হবে না।</span>
              </span>
            </label>
          </div>
        )}

        {tab === 'SMS ও ইমেইল UI' && (
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900">
              নিরাপত্তার কারণে কোনো API Key এখানে সংরক্ষণ করা হয় না। ফেজ-২ এ ব্যাকএন্ড সার্ভার বা Supabase Edge Function থেকে SMS/Email সেবা সংযুক্ত হবে।
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">SMS গেটওয়ে নোট</label>
              <input type="text" value={settings.smsProviderLabel} onChange={(e) => setSettings({ ...settings, smsProviderLabel: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-200" />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">ইমেইল সেবা নোট</label>
              <input type="text" value={settings.emailProviderLabel} onChange={(e) => setSettings({ ...settings, emailProviderLabel: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-200" />
            </div>
          </div>
        )}

        {tab === 'রিমাইন্ডার ও সাধারণ' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">ডিফল্ট রিমাইন্ডার ব্যবধান</label>
              <select value={settings.reminderIntervalDays} onChange={(e) => setSettings({ ...settings, reminderIntervalDays: Number(e.target.value) as 90 | 120 })} className="h-10 px-3 rounded-lg border border-slate-200 bg-white">
                <option value={90}>৯০ দিন</option>
                <option value={120}>১২০ দিন</option>
              </select>
            </div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={settings.maintenanceMode} onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })} />
              <span className="text-sm text-[#682D91]">রক্ষণাবেক্ষণ মোড (ডেমো টগল)</span>
            </label>
          </div>
        )}

        <div className="pt-4 border-t border-slate-100">
          <button type="submit" className="px-6 py-2.5 rounded-lg bg-[#ED1C24] hover:bg-[#C41219] text-white text-sm font-semibold">
            সংরক্ষণ করুন (ডেমো)
          </button>
        </div>
      </form>
    </div>
  );
};
