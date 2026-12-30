import React, { useState } from 'react';
import { Mail, MapPin, PhoneCall, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { AreaMap } from '../../components/common/AreaMap';
import { useDemoApp } from '../../context/DemoAppContext';
import { useToast } from '../../components/common/ToastProvider';

export const ContactPage: React.FC = () => {
  const { settings } = useDemoApp();
  const { showToast } = useToast();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    showToast('বার্তাটি ডেমো প্রিভিউতে গৃহীত হয়েছে (ইমেইল পাঠানো হয়নি)।', 'success');
  };

  return (
    <div>
      <PageHeader
        title="যোগাযোগ"
        description="আমাদের সাথে যেকোনো পরামর্শ, সহযোগিতা বা ক্যাম্পেইন সংক্রান্ত বিষয়ে যোগাযোগ করুন।"
        breadcrumbs={[{ label: 'যোগাযোগ' }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
              <h2 className="text-lg font-bold text-[#682D91]">যোগাযোগের ঠিকানা (নমুনা)</h2>
              <div className="flex items-start gap-3 text-sm text-slate-700">
                <MapPin className="w-5 h-5 text-[#ED1C24] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#682D91]">কার্যালয়</strong>
                  <span>{settings.address}</span>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm text-slate-700">
                <PhoneCall className="w-5 h-5 text-[#ED1C24] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#682D91]">হটলাইন (নমুনা)</strong>
                  <span>{settings.sampleHotline}</span>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm text-slate-700">
                <Mail className="w-5 h-5 text-[#ED1C24] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#682D91]">ইমেইল</strong>
                  <span className="font-en">{settings.email}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
            <h2 className="text-lg font-bold text-[#682D91] mb-5">বার্তা পাঠান (ডেমো ফর্ম)</h2>
            {sent ? (
              <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
                <CheckCircle2 className="w-10 h-10 text-[#00A651] mx-auto mb-2" />
                <p className="text-sm font-semibold text-emerald-900">
                  ধন্যবাদ! আপনার বার্তাটি ডেমো সেশনে প্রদর্শনের জন্য গ্রহণ করা হয়েছে।
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">আপনার নাম *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">ইমেইল *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm font-en"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">বিষয় *</label>
                  <input
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">বার্তা *</label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full p-3.5 rounded-lg border border-slate-200 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-[#ED1C24] hover:bg-[#C41219] text-white text-sm font-semibold"
                >
                  বার্তা পাঠান
                </button>
              </form>
            )}
          </div>
        </div>

        <AreaMap
          heightClass="h-[340px]"
          center={[23.7461, 90.3742]}
          zoom={12}
          markers={[
            {
              id: 'hq',
              lat: 23.7461,
              lng: 90.3742,
              title: 'এইচবিবি ওয়েলফেয়ার অ্যাসোসিয়েশন — নমুনা কার্যালয়',
              subtitle: 'ধানমন্ডি জোন, ঢাকা (আনুমানিক অবস্থান)',
              color: '#ED1C24',
            },
          ]}
        />
      </div>
    </div>
  );
};
