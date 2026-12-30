import React from 'react';
import { PageHeader } from '../../components/common/PageHeader';
import { SmartImage } from '../../components/common/SmartImage';
import { AvatarMonogram } from '../../components/common/AvatarMonogram';
import { IMAGES, ORG_LEADERS } from '../../data/demoData';

export const AboutPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        title="আমাদের সম্পর্কে"
        description="এইচবিবি ওয়েলফেয়ার অ্যাসোসিয়েশন — মানবতার সেবায়, স্বচ্ছতা ও সহমর্মিতার সাথে স্বেচ্ছাসেবী রক্তদান এবং সমাজকল্যাণ কার্যক্রম পরিচালনাকারী প্ল্যাটফর্ম।"
        breadcrumbs={[{ label: 'আমাদের সম্পর্কে' }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#682D91]">আমাদের ইতিহাস ও পরিচিতি</h2>
            <p className="text-base text-slate-600 leading-relaxed">
              একটি বিশ্ববিদ্যালয়ের ক্ষুদ্র স্বেচ্ছাসেবী দল হিসেবে শুরু হয়ে এইচবিবি ওয়েলফেয়ার অ্যাসোসিয়েশন আজ দেশের বিভিন্ন জেলায় জরুরি রক্তদান সমন্বয়, বিনামূল্যে ব্লাড গ্রুপিং ক্যাম্পেইন, থ্যালাসেমিয়া সচেতনতা এবং দুর্যোগকালীন মানবিক ত্রাণ সহায়তায় কাজ করে যাচ্ছে।
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              প্রযুক্তির মাধ্যমে রক্তদাতা ও রোগীর পরিবারের মধ্যে নিরাপদ, দ্রুত ও গোপনীয়তা-সুরক্ষিত সংযোগ স্থাপন করাই আমাদের মূল লক্ষ্য। (নোট: এই ওয়েবসাইটের সমস্ত তথ্য ডেমো হিসেবে ব্যবহৃত।)
            </p>
          </div>
          <div className="lg:col-span-6 h-72 sm:h-96 rounded-2xl overflow-hidden bg-slate-100">
            <SmartImage src={IMAGES.groupingCamp} alt="এইচবিবি ওয়েলফেয়ার অ্যাসোসিয়েশন স্বেচ্ছাসেবী দল" className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'আমাদের লক্ষ্য (Mission)',
              text: 'রক্তের অভাবে যেন কোনো প্রাণ ঝরে না যায়, সে লক্ষ্যে দেশব্যাপী যাচাইকৃত ও স্বেচ্ছাসেবী রক্তদাতা নেটওয়ার্ক গড়ে তোলা।',
            },
            {
              title: 'আমাদের দৃষ্টিভঙ্গি (Vision)',
              text: 'একটি থ্যালাসেমিয়া-মুক্ত, সচেতন ও মানবিক বাংলাদেশ যেখানে প্রত্যেক সুস্থ মানুষ নিয়মিত রক্তদানকে সামাজিক দায়িত্ব হিসেবে গ্রহণ করবে।',
            },
            {
              title: 'মূল মূল্যবোধ (Core Values)',
              text: 'স্বচ্ছতা, গোপনীয়তা সুরক্ষা, অরাজনৈতিক মানবিক সেবা, বৈজ্ঞানিক নিরাপত্তা এবং সমতা।',
            },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-2xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-[#682D91]">{item.title}</h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        <div>
          <h2 className="text-2xl font-bold text-[#682D91] mb-6">নেতৃত্ব ও সমন্বয় পর্ষদ (ডেমো)</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ORG_LEADERS.map((leader) => (
              <div key={leader.name} className="bg-white rounded-2xl border border-slate-200 p-6 text-center">
                <div className="flex justify-center">
                  <AvatarMonogram name={leader.name} color={leader.avatarColor} size="xl" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#682D91]">{leader.name}</h3>
                <div className="text-xs font-semibold text-[#ED1C24] mt-1">{leader.role}</div>
                <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">{leader.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
