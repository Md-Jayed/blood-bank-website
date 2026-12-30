import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Calendar, MapPin, Share2, Users, HeartHandshake } from 'lucide-react';
import { useDemoApp } from '../../context/DemoAppContext';
import { PageHeader } from '../../components/common/PageHeader';
import { SmartImage } from '../../components/common/SmartImage';
import { useToast } from '../../components/common/ToastProvider';
import { formatBnDate, toBnNumber } from '../../utils/format';

export const ActivityDetailPage: React.FC = () => {
  const { slug } = useParams();
  const { activities } = useDemoApp();
  const { showToast } = useToast();

  const activity = activities.find((a) => a.slug === slug) || activities[0];
  const related = activities.filter((a) => a.id !== activity.id && a.status === 'প্রকাশিত').slice(0, 3);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('কার্যক্রমের লিংক কপি হয়েছে (ডেমো)', 'success');
    } catch {
      showToast('লিংক কপি করা যায়নি।', 'warning');
    }
  };

  return (
    <div>
      <PageHeader
        title={activity.title}
        description={`${activity.category} · ${formatBnDate(activity.date)} · ${activity.location}`}
        breadcrumbs={[
          { label: 'আমাদের কার্যক্রম', to: '/activities' },
          { label: activity.category },
        ]}
        action={
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-[#102344] hover:bg-slate-50"
          >
            <Share2 className="w-4 h-4" />
            <span>শেয়ার করুন</span>
          </button>
        }
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="rounded-2xl overflow-hidden bg-slate-100 h-72 sm:h-[420px] mb-6">
          <SmartImage src={activity.image} alt={activity.title} className="w-full h-full object-cover" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 bg-white rounded-2xl border border-slate-200 p-5 text-sm">
          <div>
            <span className="text-xs text-slate-500 flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> তারিখ</span>
            <strong className="text-[#102344] mt-1 block">{formatBnDate(activity.date)}</strong>
          </div>
          <div>
            <span className="text-xs text-slate-500 flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> অবস্থান</span>
            <strong className="text-[#102344] mt-1 block">{activity.district}</strong>
          </div>
          <div>
            <span className="text-xs text-slate-500 flex items-center gap-1"><Users className="w-3.5 h-3.5" /> উপকারভোগী</span>
            <strong className="text-[#102344] mt-1 block tabular-nums">{toBnNumber(activity.beneficiariesCount)} জন</strong>
          </div>
          <div>
            <span className="text-xs text-slate-500 flex items-center gap-1"><HeartHandshake className="w-3.5 h-3.5" /> স্বেচ্ছাসেবক</span>
            <strong className="text-[#102344] mt-1 block tabular-nums">{toBnNumber(activity.volunteersCount)} জন</strong>
          </div>
        </div>

        <article className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4 text-base text-slate-700 leading-relaxed">
          {activity.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </article>

        {activity.gallery.length > 1 && (
          <div className="mt-8">
            <h2 className="text-xl font-bold text-[#102344] mb-4">ছবির গ্যালারি</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {activity.gallery.map((img, i) => (
                <div key={i} className="h-48 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                  <SmartImage src={img} alt={`${activity.title} - ছবি ${i + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-12">
          <h2 className="text-xl font-bold text-[#102344] mb-4">সম্পর্কিত কার্যক্রম</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((item) => (
              <Link key={item.id} to={`/activities/${item.slug}`} className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-slate-300 transition-colors">
                <div className="h-40 bg-slate-100">
                  <SmartImage src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-4">
                  <div className="text-xs text-[#D62828] font-semibold">{item.category}</div>
                  <h3 className="mt-1 text-sm font-bold text-[#102344] leading-snug">{item.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
