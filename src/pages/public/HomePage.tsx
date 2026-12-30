import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  ArrowRight,
  Calendar,
  MapPin,
  Droplets,
  HeartHandshake,
  Users,
  Clock,
  Quote,
} from 'lucide-react';
import { BD_DISTRICTS, BLOOD_GROUPS, getUpazilasByDistrict } from '../../data/locations';
import { IMAGES } from '../../data/demoData';
import { useDemoApp } from '../../context/DemoAppContext';
import { SmartImage } from '../../components/common/SmartImage';
import { AnimatedCounter } from '../../components/common/AnimatedCounter';
import { StatusText, getRequestStatusVariant } from '../../components/common/StatusText';
import { Modal } from '../../components/common/Modal';
import { formatBnDate, toBnNumber } from '../../utils/format';
import { BloodRequest } from '../../types';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { bloodRequests, activities, campaigns, articles, gratitudeMessages } = useDemoApp();

  const [bloodGroup, setBloodGroup] = useState('');
  const [district, setDistrict] = useState('');
  const [upazila, setUpazila] = useState('');
  const [selectedRequest, setSelectedRequest] = useState<BloodRequest | null>(null);

  const upazilas = useMemo(() => (district ? getUpazilasByDistrict(district) : []), [district]);

  const emergencyRequests = bloodRequests.filter((r) => r.isEmergencyBoard).slice(0, 4);
  const publishedActivities = activities.filter((a) => a.status === 'প্রকাশিত').slice(0, 4);
  const upcomingCampaigns = campaigns.filter((c) => c.status !== 'সম্পন্ন').slice(0, 3);
  const featuredArticles = articles.slice(0, 3);
  const approvedGratitude = gratitudeMessages.filter((g) => g.status === 'অনুমোদিত').slice(0, 3);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (bloodGroup) params.set('group', bloodGroup);
    if (district) params.set('district', district);
    if (upazila) params.set('upazila', upazila);
    navigate(`/find-donors?${params.toString()}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200/80 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-center"
            >
              <p className="text-sm font-semibold text-[#00A651] mb-3">
                এইচবিবি ওয়েলফেয়ার অ্যাসোসিয়েশন · মানবতার প্রয়োজনে, হাটহাজারীর কল্যাণে
              </p>
              <h1 className="text-3xl sm:text-5xl font-bold text-[#682D91] leading-[1.18] tracking-tight">
                রক্তের অভাবে থেমে থাকবে না কোনো প্রাণ
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                আপনার এক ব্যাগ রক্ত বাঁচাতে পারে একটি জীবন। মানবতার সেবায় এগিয়ে আসুন, রক্তদানে অংশ নিন।
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/find-donors"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#ED1C24] text-white font-semibold text-sm sm:text-base hover:bg-[#C41219] transition-colors whitespace-nowrap"
                >
                  <Search className="w-4 h-4" />
                  <span>রক্তদাতা খুঁজুন</span>
                </Link>
                <Link
                  to="/donor-registration"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-[#682D91]/20 text-[#682D91] font-semibold text-sm sm:text-base hover:bg-slate-50 transition-colors whitespace-nowrap"
                >
                  <span>রক্তদাতা হিসেবে নিবন্ধন করুন</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
                <span>গোপনীয়তা-সুরক্ষিত ডিরেক্টরি</span>
                <span aria-hidden="true">·</span>
                <span>জরুরি পোস্টার ও রিপোর্ট টুল</span>
                <span aria-hidden="true">·</span>
                <span>ফ্রন্টএন্ড ডেমো সংস্করণ</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-2xl overflow-hidden shadow-lg bg-slate-100">
                <SmartImage
                  src={IMAGES.heroDonation}
                  alt="স্বেচ্ছাসেবী রক্তদান ক্যাম্পেইন, ঢাকা বাংলাদেশ"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#682D91]/80 via-[#682D91]/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <div className="text-xs text-slate-200">মানবিক ক্যাম্পেইন · ঢাকা</div>
                    <div className="text-lg font-bold mt-0.5">এক ব্যাগ রক্ত, তিনটি জীবনের আশা</div>
                  </div>
                  <Link
                    to="/emergency-poster"
                    className="px-3.5 py-2 rounded-lg bg-white/95 text-[#682D91] text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap"
                  >
                    জরুরি পোস্টার তৈরি করুন
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Quick Donor Search Panel */}
          <form
            onSubmit={handleQuickSearch}
            className="mt-10 bg-[#F8F7FB] border border-slate-200 rounded-2xl p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h2 className="text-base font-bold text-[#682D91]">দ্রুত রক্তদাতা অনুসন্ধান</h2>
              <span className="text-xs text-slate-500">ডেমো তালিকায় রক্তের গ্রুপ ও এলাকা অনুযায়ী খুঁজুন</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div>
                <label htmlFor="quick-bg" className="block text-xs font-semibold text-slate-600 mb-1.5">
                  রক্তের গ্রুপ
                </label>
                <select
                  id="quick-bg"
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-[#682D91] focus:border-[#ED1C24] focus:outline-none"
                >
                  <option value="">সকল গ্রুপ</option>
                  {BLOOD_GROUPS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="quick-district" className="block text-xs font-semibold text-slate-600 mb-1.5">
                  জেলা নির্বাচন
                </label>
                <select
                  id="quick-district"
                  value={district}
                  onChange={(e) => {
                    setDistrict(e.target.value);
                    setUpazila('');
                  }}
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-[#682D91] focus:border-[#ED1C24] focus:outline-none"
                >
                  <option value="">সকল জেলা</option>
                  {BD_DISTRICTS.map((d) => (
                    <option key={d.name} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="quick-upazila" className="block text-xs font-semibold text-slate-600 mb-1.5">
                  থানা / উপজেলা নির্বাচন
                </label>
                <select
                  id="quick-upazila"
                  value={upazila}
                  disabled={!district}
                  onChange={(e) => setUpazila(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-[#682D91] focus:border-[#ED1C24] focus:outline-none disabled:bg-slate-100 disabled:text-slate-400"
                >
                  <option value="">সকল থানা / উপজেলা</option>
                  {upazilas.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-lg bg-[#682D91] text-white text-sm font-semibold hover:bg-[#4F1F70] transition-colors"
                >
                  <Search className="w-4 h-4" />
                  <span>ডোনার খুঁজুন</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Live Statistics (Demo Values) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap items-end justify-between gap-2 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#682D91]">আমাদের সম্মিলিত মানবিক পরিসংখ্যান</h2>
            <p className="text-sm text-slate-500 mt-1">প্রদর্শনের উদ্দেশ্যে ব্যবহৃত ডেমো পরিসংখ্যান (ব্যাকএন্ড সংযুক্ত নয়)</p>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {[
            { label: 'মোট রক্তদাতা', value: 12450, suffix: '+', note: 'ডেমো নিবন্ধিত সংখ্যা', icon: Users },
            { label: 'সফল রক্তদান', value: 8920, suffix: '+', note: '২০১৯–২০২৬ (ডেমো)', icon: Droplets },
            { label: 'সম্পন্ন ক্যাম্পেইন', value: 146, suffix: 'টি', note: 'দেশব্যাপী আয়োজন', icon: Calendar },
            { label: 'সক্রিয় স্বেচ্ছাসেবক', value: 680, suffix: '+', note: 'স্বেচ্ছাসেবী নেটওয়ার্ক', icon: HeartHandshake },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-slate-600">{stat.label}</span>
                  <Icon className="w-4 h-4 text-[#ED1C24] shrink-0" />
                </div>
                <div className="mt-3 text-2xl sm:text-4xl font-bold text-[#682D91]">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-1.5 text-xs text-slate-500">{stat.note}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Emergency Blood Request Board */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#682D91]">জরুরি রক্তের আবেদন বোর্ড</h2>
            <p className="text-sm text-slate-600 mt-1">অতি জরুরি রোগীদের পাশে দাঁড়ান — প্রদর্শিত সব আবেদন ডেমো ডেটা।</p>
          </div>
          <Link
            to="/emergency-requests"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#ED1C24] hover:text-[#C41219] transition-colors whitespace-nowrap"
          >
            <span>সকল জরুরি আবেদন</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {emergencyRequests.map((req) => (
            <article
              key={req.id}
              className="bg-white rounded-2xl border border-red-200/80 p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="w-14 h-14 rounded-xl bg-[#ED1C24] text-white font-bold text-xl flex items-center justify-center shrink-0 font-en">
                    {req.bloodGroup}
                  </div>
                  <StatusText label={req.urgency} variant={getRequestStatusVariant(req.urgency)} />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#682D91]">{req.patientName}</h3>
                <p className="mt-1 text-xs text-slate-500">
                  প্রয়োজন: <strong className="text-[#682D91] tabular-nums">{toBnNumber(req.bags)} ব্যাগ</strong> · {req.requiredTime}
                </p>
                <div className="mt-3 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                    <span className="leading-snug">{req.hospitalName}, {req.district}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{formatBnDate(req.requiredDate)}</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRequest(req)}
                className="mt-5 w-full py-2.5 rounded-lg bg-red-50 text-[#C41219] hover:bg-[#ED1C24] hover:text-white text-xs font-semibold transition-colors"
              >
                বিস্তারিত দেখুন
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Latest Activities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#682D91]">সাম্প্রতিক মানবিক কার্যক্রম</h2>
            <p className="text-sm text-slate-600 mt-1">রক্তের গ্রুপিং, শীতবস্ত্র, ইফতার ও দুর্যোগ সহায়তায় আমাদের মাঠপর্যায়ের উদ্যোগ।</p>
          </div>
          <Link
            to="/activities"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#682D91] hover:text-[#ED1C24] transition-colors whitespace-nowrap"
          >
            <span>সব কার্যক্রম দেখুন</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {publishedActivities.map((act) => (
            <article
              key={act.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col sm:flex-row"
            >
              <div className="sm:w-48 h-52 sm:h-auto shrink-0 bg-slate-100">
                <SmartImage src={act.image} alt={act.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-5 flex flex-col justify-between flex-1">
                <div>
                  <div className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
                    <span className="font-semibold text-[#ED1C24]">{act.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{formatBnDate(act.date)}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-[#682D91] leading-snug">{act.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">{act.excerpt}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                  <span className="text-slate-500 truncate">{act.location}</span>
                  <Link
                    to={`/activities/${act.slug}`}
                    className="font-semibold text-[#682D91] hover:text-[#ED1C24] whitespace-nowrap shrink-0"
                  >
                    বিস্তারিত পড়ুন
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Upcoming Campaigns */}
      <section className="bg-white border-y border-slate-200/80 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#682D91]">আসন্ন ও চলমান ক্যাম্পেইন</h2>
              <p className="text-sm text-slate-600 mt-1">শিক্ষাপ্রতিষ্ঠান ও কমিউনিটিতে আমাদের পরবর্তী আয়োজনসমূহ।</p>
            </div>
            <div className="flex items-center gap-4">
              <Link
                to="/campaign-application"
                className="text-sm font-semibold text-[#ED1C24] hover:text-[#C41219] whitespace-nowrap"
              >
                ক্যাম্পেইনের আবেদন করুন
              </Link>
              <Link
                to="/campaigns"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#682D91] hover:text-[#ED1C24] whitespace-nowrap"
              >
                <span>সব দেখুন</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingCampaigns.map((cmp) => (
              <article key={cmp.id} className="rounded-2xl border border-slate-200 overflow-hidden flex flex-col bg-[#F8F7FB]">
                <div className="h-44 bg-slate-200">
                  <SmartImage src={cmp.image} alt={cmp.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="text-slate-500">{cmp.category}</span>
                      <StatusText
                        label={cmp.status}
                        variant={cmp.status === 'চলমান' ? 'success' : 'navy'}
                        showIcon={false}
                      />
                    </div>
                    <h3 className="mt-2 text-lg font-bold text-[#682D91] leading-snug">{cmp.title}</h3>
                    <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{cmp.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{formatBnDate(cmp.date)} · {cmp.timeRange}</span>
                      </div>
                    </div>
                    <div className="mt-4">
                      <div className="flex justify-between text-xs text-slate-600 mb-1.5 tabular-nums">
                        <span>নিবন্ধিত অংশগ্রহণকারী</span>
                        <span className="font-semibold text-[#682D91]">
                          {toBnNumber(cmp.registeredParticipants)} / {toBnNumber(cmp.expectedParticipants)}
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className="h-full bg-[#ED1C24] rounded-full"
                          style={{
                            width: `${Math.min(100, Math.round((cmp.registeredParticipants / cmp.expectedParticipants) * 100))}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  <Link
                    to="/campaigns"
                    className="mt-5 block text-center py-2.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-[#682D91] hover:bg-slate-50 transition-colors"
                  >
                    বিস্তারিত তথ্য
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Blood Awareness */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#682D91]">রক্ত সচেতনতা ও স্বাস্থ্য শিক্ষা</h2>
            <p className="text-sm text-slate-600 mt-1">নিরাপদ রক্তদান, থ্যালাসেমিয়া প্রতিরোধ এবং সুস্থ জীবনযাপনের নির্ভরযোগ্য তথ্য।</p>
          </div>
          <Link
            to="/blood-awareness"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#682D91] hover:text-[#ED1C24] whitespace-nowrap"
          >
            <span>সকল প্রবন্ধ</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredArticles.map((art) => (
            <article key={art.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col">
              <div className="h-44 bg-slate-100">
                <SmartImage src={art.image} alt={art.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs text-slate-500 flex items-center gap-1.5">
                    <span className="font-semibold text-[#ED1C24]">{art.category}</span>
                    <span aria-hidden="true">·</span>
                    <Clock className="w-3 h-3" />
                    <span>{art.readTime}</span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-[#682D91] leading-snug">{art.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-2 leading-relaxed">{art.excerpt}</p>
                </div>
                <Link
                  to={`/blood-awareness/${art.slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#682D91] hover:text-[#ED1C24]"
                >
                  <span>প্রবন্ধটি পড়ুন</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Gratitude Wall */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="mb-7">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#682D91]">কৃতজ্ঞতা ওয়াল</h2>
          <p className="text-sm text-slate-600 mt-1">রক্তগ্রহীতা ও তাঁদের পরিবারের ভালোবাসা ও ধন্যবাদ বার্তা।</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {approvedGratitude.map((g) => (
            <blockquote
              key={g.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between"
            >
              <div>
                <Quote className="w-6 h-6 text-[#ED1C24]/40 mb-3" />
                <p className="text-sm text-slate-700 leading-relaxed">{g.message}</p>
              </div>
              <footer className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                <div>
                  <div className="font-bold text-[#682D91]">{g.senderName}</div>
                  <div className="text-slate-500">{g.relation}</div>
                </div>
                <span className="font-en font-bold text-[#ED1C24]">{g.bloodGroup}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Volunteer CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="rounded-3xl bg-[#682D91] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold leading-snug">
              মানবতার সেবক হতে আজই আমাদের স্বেচ্ছাসেবী দলে যুক্ত হোন
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              জরুরি রক্ত সমন্বয়, ক্যাম্পাস ব্লাড গ্রুপিং ক্যাম্পেইন এবং দুর্যোগকালীন ত্রাণ কার্যক্রমে অংশ নিয়ে সমাজে ইতিবাচক পরিবর্তন আনুন।
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/volunteer"
              className="px-6 py-3 rounded-lg bg-[#ED1C24] hover:bg-[#C41219] text-white font-semibold text-sm transition-colors whitespace-nowrap"
            >
              স্বেচ্ছাসেবক হিসেবে আবেদন
            </Link>
            <Link
              to="/blood-report"
              className="px-6 py-3 rounded-lg bg-white/10 hover:bg-white/15 text-white font-semibold text-sm transition-colors whitespace-nowrap"
            >
              গ্রুপিং রিপোর্ট খুঁজুন
            </Link>
          </div>
        </div>
      </section>

      {/* Request Details Modal */}
      <Modal
        open={Boolean(selectedRequest)}
        onClose={() => setSelectedRequest(null)}
        title="জরুরি রক্তের আবেদনের বিবরণ (ডেমো)"
        subtitle={selectedRequest ? `${selectedRequest.hospitalName}, ${selectedRequest.district}` : undefined}
      >
        {selectedRequest && (
          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between p-4 rounded-xl bg-red-50 border border-red-100">
              <div>
                <div className="text-xs text-[#C41219]">রোগীর নাম</div>
                <div className="text-base font-bold text-[#682D91]">{selectedRequest.patientName}</div>
                <div className="text-xs text-slate-600 mt-0.5">{selectedRequest.diagnosis}</div>
              </div>
              <div className="w-14 h-14 rounded-xl bg-[#ED1C24] text-white font-bold text-xl flex items-center justify-center font-en">
                {selectedRequest.bloodGroup}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-slate-50">
                <span className="text-slate-500 block">প্রয়োজনীয় পরিমাণ</span>
                <strong className="text-[#682D91] text-sm">{toBnNumber(selectedRequest.bags)} ব্যাগ</strong>
              </div>
              <div className="p-3 rounded-lg bg-slate-50">
                <span className="text-slate-500 block">প্রয়োজনের তারিখ ও সময়</span>
                <strong className="text-[#682D91] text-sm">{formatBnDate(selectedRequest.requiredDate)}</strong>
              </div>
              <div className="p-3 rounded-lg bg-slate-50">
                <span className="text-slate-500 block">যোগাযোগকারী</span>
                <strong className="text-[#682D91] text-sm">{selectedRequest.contactPerson}</strong>
              </div>
              <div className="p-3 rounded-lg bg-slate-50">
                <span className="text-slate-500 block">ফোন (মাস্ককৃত ডেমো)</span>
                <strong className="text-[#682D91] text-sm font-mono">{selectedRequest.maskedPhone}</strong>
              </div>
            </div>
            {selectedRequest.note && (
              <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg leading-relaxed">
                <strong>অতিরিক্ত তথ্য:</strong> {selectedRequest.note}
              </p>
            )}
            <div className="pt-2 flex flex-wrap justify-end gap-2.5">
              <Link
                to="/emergency-poster"
                className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-[#682D91] hover:bg-slate-50"
              >
                জরুরি পোস্টার তৈরি করুন
              </Link>
              <Link
                to={`/find-donors?group=${encodeURIComponent(selectedRequest.bloodGroup)}&district=${encodeURIComponent(selectedRequest.district)}`}
                className="px-4 py-2 rounded-lg bg-[#ED1C24] text-white text-xs font-semibold hover:bg-[#C41219]"
              >
                ম্যাচিং ডোনার খুঁজুন
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
