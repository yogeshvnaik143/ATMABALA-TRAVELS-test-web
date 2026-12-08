import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  fallbackTitle,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-slate-100 dark:bg-[#0F1623] ${aspectClass} ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-[#0A0E17] dark:to-[#131B2E] p-6 text-center">
          <ImageOff className="h-6 w-6 text-slate-400 dark:text-slate-500" aria-hidden="true" />
          <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
            {fallbackTitle || alt}
          </span>
        </div>
      )}
    </div>
  );
}
