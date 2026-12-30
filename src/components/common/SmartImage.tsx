import React, { useState } from 'react';
import { HeartHandshake } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#682D91] via-[#4F1F70] to-[#C41219] text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <HeartHandshake className="w-8 h-8 mb-2 opacity-90" />
        <span className="text-sm font-medium max-w-[22ch] leading-snug opacity-95">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
