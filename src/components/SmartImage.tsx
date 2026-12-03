import { useState } from 'react';
import { Wrench } from 'lucide-react';

interface SmartImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SmartImage({ src, alt, className = '', fallbackTitle }: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#112240] via-[#162D52] to-[#0A192F] text-slate-300 p-4 ${className}`}
      >
        <div className="w-10 h-10 rounded-lg bg-[#EA6A12]/15 border border-[#EA6A12]/30 flex items-center justify-center mb-2">
          <Wrench className="w-5 h-5 text-[#EA6A12]" aria-hidden="true" />
        </div>
        {fallbackTitle && (
          <span className="text-xs font-medium text-slate-300 text-center line-clamp-2">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
