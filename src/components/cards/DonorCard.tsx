import React from 'react';
import { Link } from 'react-router-dom';
import { BadgeCheck, Droplets, MapPin } from 'lucide-react';
import { Donor } from '../../types';
import { AvatarMonogram } from '../common/AvatarMonogram';
import { StatusText } from '../common/StatusText';
import { toBnNumber } from '../../utils/format';

interface DonorCardProps {
  donor: Donor;
  onRequestBlood: (donor: Donor) => void;
}

export const DonorCard: React.FC<DonorCardProps> = ({ donor, onRequestBlood }) => {
  return (
    <article className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between hover:border-slate-300 transition-colors">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <AvatarMonogram name={donor.name} color={donor.avatarColor} size="lg" />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="text-base font-bold text-[#102344] truncate">{donor.name}</h3>
                {donor.verified && (
                  <BadgeCheck className="w-4 h-4 text-[#16A34A] shrink-0" aria-label="যাচাইকৃত রক্তদাতা" />
                )}
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">
                  {donor.upazila}, {donor.district}
                </span>
              </div>
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#D62828]/10 text-[#A4161A] font-bold text-lg flex items-center justify-center shrink-0 tabular-nums font-en">
            {donor.bloodGroup}
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1.5 text-slate-600">
            <Droplets className="w-3.5 h-3.5 text-[#D62828]" />
            <span>
              মোট দান: <strong className="text-[#102344] tabular-nums">{toBnNumber(donor.totalDonations)} বার</strong>
            </span>
          </div>
          <StatusText
            label={donor.available ? 'রক্তদানে প্রস্তুত' : 'বিশ্রামে আছেন'}
            variant={donor.available ? 'success' : 'warning'}
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5">
        <Link
          to={`/donor/${donor.id}`}
          className="inline-flex items-center justify-center px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 text-[#102344] hover:bg-slate-50 transition-colors whitespace-nowrap"
        >
          প্রোফাইল দেখুন
        </Link>
        <button
          type="button"
          onClick={() => onRequestBlood(donor)}
          className="inline-flex items-center justify-center px-3 py-2 text-xs font-semibold rounded-lg bg-[#D62828] text-white hover:bg-[#A4161A] transition-colors whitespace-nowrap"
        >
          রক্তের অনুরোধ
        </button>
      </div>
    </article>
  );
};
