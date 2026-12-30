import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  full?: boolean;
}

export const LOGO_SRC = '/assets/aistudio/logo-04_0e7ca045.png';

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  compact = false,
  full = false,
}) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#682D91]';
  const ringClass =
    variant === 'light'
      ? 'ring-2 ring-white/90 bg-white'
      : 'ring-1 ring-[#682D91]/15 bg-white';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <img
        src={LOGO_SRC}
        alt="এইচবিবি ওয়েলফেয়ার অ্যাসোসিয়েশন লোগো"
        width={compact ? 36 : 40}
        height={compact ? 36 : 40}
        className={`${compact ? 'w-9 h-9' : 'w-10 h-10'} rounded-full object-contain shrink-0 ${ringClass}`}
      />
      {!compact && (
        <span className={`font-bold tracking-tight leading-none ${textColor} ${full ? 'text-base sm:text-lg' : 'text-sm sm:text-base'}`}>
          {full ? 'এইচবিবি ওয়েলফেয়ার অ্যাসোসিয়েশন' : 'এইচবিবি ওয়েলফেয়ার'}
        </span>
      )}
    </span>
  );
};
