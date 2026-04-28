import React from 'react';

type EvidenceProps = {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
};

export const Evidence = ({ src, alt, caption, className = '' }: EvidenceProps) => {
  return (
    <div className={`relative inline-block rotate-1 hover:rotate-0 transition-transform duration-500 ${className}`}>
      {/* Paperclip */}
      <div className="absolute -top-4 -left-2 z-10 text-[var(--color-outline)] opacity-80">
        <svg width="24" height="48" viewBox="0 0 24 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 40V12C12 8.68629 14.6863 6 18 6C21.3137 6 24 8.68629 24 12V36C24 41.5228 19.5228 46 14 46C8.47715 46 4 41.5228 4 36V12C4 5.37258 9.37258 0 16 0C22.6274 0 28 5.37258 28 12V40" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </div>
      
      {/* Photo / Evidence */}
      <div className="bg-[var(--color-surface-container-low)] p-3 pb-8 shadow-ambient">
        <div className="relative w-full overflow-hidden bg-black aspect-square max-w-[300px]">
          <img src={src} alt={alt} className="object-cover w-full h-full grayscale-[50%] contrast-125" />
        </div>
        {caption && (
          <p className="font-mono text-xs text-[var(--color-on-surface-variant)] mt-4 text-center tracking-widest uppercase">
            {caption}
          </p>
        )}
      </div>
    </div>
  );
};
