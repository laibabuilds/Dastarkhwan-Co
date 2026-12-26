import React, { useEffect, useRef, useState } from 'react';
import { Utensils } from 'lucide-react';
import { cn } from '../utils/format';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  imagePosition?: string;
  imageScale?: number;
  imageFilter?: string;
}

export function SafeImage({
  src,
  alt,
  className,
  containerClassName,
  fallbackTitle,
  loading = 'lazy',
  fetchPriority,
  imagePosition,
  imageScale,
  imageFilter,
}: SafeImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setHasError(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'relative flex flex-col items-center justify-center bg-[#1e1714] text-[#d6c5b3] p-6 text-center overflow-hidden',
          containerClassName,
          className
        )}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 25%, rgba(200, 125, 75, 0.42), transparent 55%), radial-gradient(circle at 75% 75%, rgba(169, 79, 57, 0.25), transparent 55%)',
          }}
        />
        <Utensils className="relative w-7 h-7 text-[#e0a458] mb-3" strokeWidth={1.4} />
        <span className="relative font-serif text-lg tracking-wide text-[#f4ede4]">
          {fallbackTitle ?? alt}
        </span>
        <span className="relative text-xs text-[#a49282] mt-1">Dastarkhwan &amp; Co.</span>
      </div>
    );
  }

  return (
    <div className={cn('relative overflow-hidden bg-[#1b1411]', containerClassName)}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#261d19] via-[#1b1411] to-[#261d19]"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        decoding={loading === 'eager' ? 'sync' : 'async'}
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        style={{
          objectPosition: imagePosition ?? 'center center',
          transform: imageScale && imageScale !== 1 ? `scale(${imageScale})` : undefined,
          filter: imageFilter,
        }}
        className={cn(
          'w-full h-full object-cover transition-opacity duration-300',
          loaded ? 'opacity-100' : 'opacity-0',
          className
        )}
      />
    </div>
  );
}
