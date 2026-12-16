import React, { useState, useEffect } from 'react';
import { Camera, Cloud, Sparkles } from 'lucide-react';

export function ImageWithFallback({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  fallbackLabel = 'Photo Coming Soon',
}) {
  const [status, setStatus] = useState(src ? 'loading' : 'error');

  useEffect(() => {
    setStatus(src ? 'loading' : 'error');
  }, [src]);

  return (
    <div className={`relative overflow-hidden bg-baby-blue/50 ${wrapperClassName}`}>
      {status === 'loading' && (
        <div
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-baby-blue via-cloud-white to-sky-primary/40 flex items-center justify-center"
          aria-hidden="true"
        >
          <Sparkles className="w-6 h-6 text-sky-accent animate-spin" />
        </div>
      )}

      {status === 'error' ? (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-cloud-white via-baby-blue/80 to-sky-primary/45 p-4 text-center">
          <div className="relative w-12 h-12 rounded-2xl bg-white/95 border border-sky-primary/60 flex items-center justify-center shadow-soft-blue mb-2.5">
            <Camera className="w-5 h-5 text-sky-deep" />
            <Cloud className="w-3.5 h-3.5 text-sky-accent fill-baby-blue absolute -top-1.5 -right-1.5" />
          </div>
          <span className="text-xs font-display font-bold text-dark-navy tracking-wide">
            {fallbackLabel}
          </span>
          <span className="mt-0.5 text-[10px] font-medium text-sky-deep/90">
            Nifuji Costume Rental
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`transition-opacity duration-300 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          } ${className}`}
        />
      )}
    </div>
  );
}
