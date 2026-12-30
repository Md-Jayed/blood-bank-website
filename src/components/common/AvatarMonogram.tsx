import React from 'react';
import { getInitials } from '../../utils/format';

interface AvatarMonogramProps {
  name: string;
  color?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZES = {
  sm: 'w-9 h-9 text-xs',
  md: 'w-11 h-11 text-sm',
  lg: 'w-14 h-14 text-base',
  xl: 'w-24 h-24 text-2xl',
};

export const AvatarMonogram: React.FC<AvatarMonogramProps> = ({
  name,
  color = '#102344',
  size = 'md',
  className = '',
}) => {
  return (
    <div
      className={`rounded-full text-white font-semibold flex items-center justify-center shrink-0 select-none ${SIZES[size]} ${className}`}
      style={{ backgroundColor: color }}
      aria-label={name}
    >
      {getInitials(name)}
    </div>
  );
};
