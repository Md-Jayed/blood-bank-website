import React from 'react';
import { PageHeader } from '../../components/common/PageHeader';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export const LegalPage: React.FC<LegalPageProps> = ({ mode }) => {
  const isPrivacy = mode === 'privacy';
  return (
    <div>
      <PageHeader
        title={isPrivacy ? 'গোপনীয়তা নীতি' : 'ব্যবহারের শর্তাবলি'}
        description="ফ্রন্টএন্ড ডেমো সংস্করণের জন্য নমুনা নীতিমালা।"
        breadcrumbs={[{ label: isPrivacy ? 'গোপনীয়তা নীতি' : 'ব্যবহারের শর্তাবলি' }]}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
          {isPrivacy ? (
            <>
              <h2 className="text-lg font-bold text-[#682D91]">১. রক্তদাতার ব্যক্তিগত তথ্যের সুরক্ষা</h2>
              <p>এইচবিবি ওয়েলফেয়ার অ্যাসোসিয়েশন সর্বদা রক্তদাতার মোবাইল নম্বর ও সঠিক বাসার ঠিকানা সর্বজনীন প্রোফাইল থেকে গোপন রাখার নীতি অনুসরণ করে। মানচিত্রে কেবল আনুমানিক এলাকা প্রদর্শিত হয়।</p>
              <h2 className="text-lg font-bold text-[#682D91]">২. ডেমো ডেটা বিজ্ঞপ্তি</h2>
              <p>বর্তমান ফেজ-১ সংস্করণে কোনো ব্যাকএন্ড বা ডেটাবেস সংযুক্ত নেই। সকল তথ্য আপনার ব্রাউজারে কেবল প্রদর্শনের উদ্দেশ্যে সাময়িকভাবে সংরক্ষিত থাকে।</p>
            </>
          ) : (
            <>
              <h2 className="text-lg font-bold text-[#682D91]">১. মানবিক ব্যবহার</h2>
              <p>এই প্ল্যাটফর্মটি কেবল স্বেচ্ছায় রক্তদান, জরুরি রোগী সহায়তা এবং সামাজিক কল্যাণমূলক কার্যক্রমে ব্যবহারের জন্য নির্মিত। রক্তের বিনিময়ে কোনো প্রকার অর্থ লেনদেন কঠোরভাবে নিষিদ্ধ।</p>
              <h2 className="text-lg font-bold text-[#682D91]">২. চিকিৎসকের পরামর্শ ও ক্রস-ম্যাচিং</h2>
              <p>যেকোনো রক্ত সঞ্চালনের আগে অনুমোদিত হাসপাতাল বা ব্লাড ব্যাংকে প্রয়োজনীয় স্ক্রিনিং ও ক্রস-ম্যাচিং পরীক্ষা সম্পন্ন করা বাধ্যতামূলক।</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
