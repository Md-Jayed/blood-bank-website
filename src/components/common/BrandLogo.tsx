import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'dark', compact = false }) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#102344]';
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="36" height="36" rx="10" fill={variant === 'light' ? '#D62828' : '#D62828'} />
        <path
          d="M18 7.5C18 7.5 10.5 16.2 10.5 21.5C10.5 25.6421 13.8579 29 18 29C22.1421 29 25.5 25.6421 25.5 21.5C25.5 16.2 18 7.5 18 7.5Z"
          fill="#FFFFFF"
        />
        <path
          d="M13.5 22.8C15.2 20.6 16.7 19.8 18 19.8C19.3 19.8 20.8 20.6 22.5 22.8"
          stroke="#D62828"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="18" cy="17.2" r="1.4" fill="#D62828" />
      </svg>
      {!compact && (
        <span className={`text-xl font-bold tracking-tight ${textColor}`}>
          রক্তসেতু
        </span>
      )}
    </span>
  );
};
