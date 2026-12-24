import React from 'react';

interface WordmarkProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: 'text-sm',
  md: 'text-xl',
  lg: 'text-3xl',
};

const iconSizes = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
};

export const Wordmark: React.FC<WordmarkProps> = ({ className = '', size = 'md' }) => {
  return (
    <div className={`inline-flex items-center gap-2 font-semibold select-none group ${className}`}>
      {/* Precision viewfinder aperture glyph */}
      <svg
        className={`${iconSizes[size]} text-[var(--text-ink)] shrink-0`}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="currentColor" strokeWidth="2" />
        <path d="M9 7.5L15.5 12L9 16.5V7.5Z" fill="currentColor" />
      </svg>
      <span className={`font-extrabold [font-stretch:84%] tracking-[-0.01em] text-[var(--text-ink)] ${sizeClasses[size]}`}>
        CREOVLY
      </span>
    </div>
  );
};

export default Wordmark;
