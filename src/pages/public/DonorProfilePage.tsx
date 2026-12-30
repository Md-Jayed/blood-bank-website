import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Award,
  BadgeCheck,
  Calendar,
  Droplets,
  MapPin,
  Share2,
  ShieldCheck,
  Heart,
} from 'lucide-react';
import { useDemoApp } from '../../context/DemoAppContext';
import { PageHeader } from '../../components/common/PageHeader';
import { AvatarMonogram } from '../../components/common/AvatarMonogram';
import { StatusText } from '../../components/common/StatusText';
import { Modal } from '../../components/common/Modal';
import { useToast } from '../../components/common/ToastProvider';
import { formatBnDate, toBnNumber } from '../../utils/format';

export const DonorProfilePage: React.FC = () => {
  const { id } = useParams();
  const { donors } = useDemoApp();
  const { showToast } = useToast();
  const [requestOpen, setRequestOpen] = useState(false);

  const donor = donors.find((d) => d.id === id) || donors[0];

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('প্রোফাইল লিংক কপি হয়েছে (ডেমো)', 'success');
    } catch {
      showToast('লিংক কপি করা যায়নি, ব্রাউজার অ্যাড্রেস বার থেকে কপি করুন।', 'warning');
    }
  };

  return (
    <div>
      <PageHeader
        title={donor.name}
        description={`রক্তদাতা আইডি: ${donor.donorCode} · গোপনীয়তা রক্ষায় ব্যক্তিগত ফোন নম্বর ও সঠিক বাসার ঠিকানা প্রদর্শিত হয় না।`}
        breadcrumbs={[
          { label: 'রক্তদাতা খুঁজুন', to: '/find-donors' },
          { label: donor.name },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left summary card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center">
              <div className="flex justify-center">
                <AvatarMonogram name={donor.name} color={donor.avatarColor} size="xl" />
              </div>
              <div className="mt-4 flex items-center justify-center gap-1.5">
                <h2 className="text-xl font-bold text-[#682D91]">{donor.name}</h2>
                {donor.verified && <BadgeCheck className="w-5 h-5 text-[#00A651]" />}
              </div>
              <p className="text-xs text-slate-500 font-en mt-0.5">{donor.nameEn} · {donor.donorCode}</p>

              <div className="mt-4 flex items-center justify-center gap-3">
                <span className="px-4 py-1.5 rounded-xl bg-[#ED1C24] text-white font-bold text-lg font-en">
                  {donor.bloodGroup}
                </span>
                <StatusText
                  label={donor.available ? 'রক্তদানে প্রস্তুত' : 'বিশ্রামে আছেন'}
                  variant={donor.available ? 'success' : 'warning'}
                />
              </div>

              <div className="mt-5 pt-5 border-t border-slate-100 space-y-2.5 text-sm text-slate-600 text-left">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    এলাকা
                  </span>
                  <strong className="text-[#682D91]">
                    {donor.upazila}, {donor.district}
                  </strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5">
                    <Droplets className="w-4 h-4 text-[#ED1C24]" />
                    মোট রক্তদান
                  </span>
                  <strong className="text-[#682D91] tabular-nums">
                    {toBnNumber(donor.totalDonations)} বার
                  </strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    শেষ রক্তদান
                  </span>
                  <strong className="text-[#682D91]">{formatBnDate(donor.lastDonationDate)}</strong>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => setRequestOpen(true)}
                  className="w-full py-2.5 rounded-lg bg-[#ED1C24] hover:bg-[#C41219] text-white text-sm font-semibold transition-colors"
                >
                  রক্তের জন্য অনুরোধ করুন
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  className="w-full py-2.5 rounded-lg border border-slate-200 text-[#682D91] hover:bg-slate-50 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                  <span>শেয়ার করুন</span>
                </button>
              </div>
            </div>

            <div className="bg-[#682D91] text-white rounded-2xl p-5 text-xs leading-relaxed">
              <div className="flex items-center gap-2 font-semibold mb-2">
                <ShieldCheck className="w-4 h-4 text-[#2ED573]" />
                <span>দাতার গোপনীয়তা সুরক্ষা</span>
              </div>
              <p className="text-slate-300">
                ব্যক্তিগত নিরাপত্তার স্বার্থে রক্তদাতার মোবাইল নম্বর ও সঠিক বাসার ঠিকানা সর্বজনীনভাবে প্রদর্শন করা হয় না। অনুরোধের পর অনুমোদিত সমন্বয়ক যোগাযোগ স্থাপন করবেন।
              </p>
            </div>
          </div>

          {/* Right details */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-[#682D91]">পরিচিতি</h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{donor.bio}</p>

              <div className="mt-6 pt-5 border-t border-slate-100">
                <h4 className="text-sm font-bold text-[#682D91] mb-3 inline-flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#F59E0B]" />
                  <span>অর্জিত সম্মাননা</span>
                </h4>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-700">
                  {donor.badges.map((b) => (
                    <span key={b} className="inline-flex items-center gap-1.5 font-medium">
                      <Award className="w-3.5 h-3.5 text-[#ED1C24]" />
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-[#682D91] mb-4">রক্তদানের ইতিহাস (ডেমো)</h3>
              {donor.donationHistory.length === 0 ? (
                <p className="text-sm text-slate-500">এখনো কোনো বিস্তারিত রেকর্ড যুক্ত করা হয়নি।</p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {donor.donationHistory.map((item) => (
                    <div key={item.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
                      <div>
                        <div className="font-semibold text-[#682D91]">{item.hospital}</div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          {item.patientType} · {item.district}
                        </div>
                      </div>
                      <div className="text-xs text-slate-600 sm:text-right">
                        <div className="font-semibold text-[#682D91]">{formatBnDate(item.date)}</div>
                        <div className="tabular-nums">{toBnNumber(item.bags)} ব্যাগ</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-[#682D91] mb-4 inline-flex items-center gap-2">
                <Heart className="w-4 h-4 text-[#ED1C24]" />
                <span>কৃতজ্ঞতা বার্তা</span>
              </h3>
              {donor.gratitudeNotes.length === 0 ? (
                <p className="text-sm text-slate-500">এই প্রোফাইলে এখনো কোনো কৃতজ্ঞতা বার্তা যুক্ত হয়নি।</p>
              ) : (
                <div className="space-y-4">
                  {donor.gratitudeNotes.map((g) => (
                    <div key={g.id} className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                      <p className="text-sm text-slate-700 leading-relaxed">{g.message}</p>
                      <div className="mt-2 text-xs text-slate-500">
                        <strong className="text-[#682D91]">{g.from}</strong> · {formatBnDate(g.date)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Modal
        open={requestOpen}
        onClose={() => setRequestOpen(false)}
        title="রক্তের অনুরোধ (ফ্রন্টএন্ড ডেমো)"
        subtitle={`${donor.name} (${donor.bloodGroup})`}
      >
        <p className="text-sm text-slate-600 leading-relaxed mb-4">
          পূর্ণাঙ্গ অনুরোধ পাঠাতে আমাদের জরুরি রক্তের আবেদন ফর্ম ব্যবহার করুন অথবা ডিরেক্টরি থেকে অনুরোধ জমা দিন। এটি ডেমো সংস্করণ হওয়ায় কোনো বাস্তব কল বা SMS পাঠানো হয় না।
        </p>
        <div className="flex justify-end gap-2.5">
          <button
            type="button"
            onClick={() => setRequestOpen(false)}
            className="px-4 py-2 rounded-lg border border-slate-200 text-sm text-slate-700"
          >
            বন্ধ করুন
          </button>
          <Link
            to="/blood-request"
            className="px-4 py-2 rounded-lg bg-[#ED1C24] text-white text-sm font-semibold hover:bg-[#C41219]"
          >
            জরুরি আবেদন ফর্মে যান
          </Link>
        </div>
      </Modal>
    </div>
  );
};
