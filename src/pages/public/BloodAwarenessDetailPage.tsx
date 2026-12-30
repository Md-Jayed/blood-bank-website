import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Clock, Calendar } from 'lucide-react';
import { useDemoApp } from '../../context/DemoAppContext';
import { PageHeader } from '../../components/common/PageHeader';
import { SmartImage } from '../../components/common/SmartImage';
import { formatBnDate } from '../../utils/format';

export const BloodAwarenessDetailPage: React.FC = () => {
  const { slug } = useParams();
  const { articles } = useDemoApp();

  const article = articles.find((a) => a.slug === slug) || articles[0];
  const related = articles.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <div>
      <PageHeader
        title={article.title}
        description={`${article.author} · ${article.authorRole}`}
        breadcrumbs={[
          { label: 'রক্ত সচেতনতা', to: '/blood-awareness' },
          { label: article.category },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mb-5">
          <span className="font-semibold text-[#ED1C24]">{article.category}</span>
          <span className="inline-flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {formatBnDate(article.date)}</span>
          <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {article.readTime}</span>
        </div>

        <div className="rounded-2xl overflow-hidden bg-slate-100 h-64 sm:h-96 mb-8">
          <SmartImage src={article.image} alt={article.title} className="w-full h-full object-cover" />
        </div>

        <article className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 space-y-5 text-base sm:text-lg text-slate-700 leading-[1.85]">
          <p className="font-semibold text-[#682D91]">{article.excerpt}</p>
          {article.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <div className="pt-6 border-t border-slate-100 text-xs text-slate-500">
            সতর্কীকরণ: এই নিবন্ধটি কেবল সাধারণ সচেতনতার জন্য। যেকোনো চিকিৎসা সংক্রান্ত সিদ্ধান্তের জন্য রেজিস্টার্ড চিকিৎসকের পরামর্শ নিন।
          </div>
        </article>

        <div className="mt-12">
          <h2 className="text-xl font-bold text-[#682D91] mb-4">আরও পড়ুন</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((item) => (
              <Link key={item.id} to={`/blood-awareness/${item.slug}`} className="bg-white rounded-2xl border border-slate-200 p-4 hover:border-slate-300 transition-colors">
                <div className="text-xs font-semibold text-[#ED1C24]">{item.category}</div>
                <h3 className="mt-1 text-sm font-bold text-[#682D91] leading-snug">{item.title}</h3>
                <div className="mt-2 text-xs text-slate-500">{item.readTime}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
