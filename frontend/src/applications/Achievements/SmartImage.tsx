import React, { useState, useEffect, useRef } from 'react';
import { ImageOff, RefreshCw } from 'lucide-react';

interface SmartImageProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  width?: number | null;
  height?: number | null;
  priority?: boolean;
  isPdfPreview?: boolean;
  objectFit?: 'cover' | 'contain';
  className?: string;
  imgClassName?: string;
}

const MAX_AUTO_RETRIES = 2;

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
  priority = false,
  isPdfPreview = false,
  objectFit = 'cover',
  className = '',
  imgClassName = '',
}) => {
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const retryTimerRef = useRef<number | null>(null);

  // Reset image status cleanly when source URL changes
  useEffect(() => {
    setLoaded(false);
    setHasError(false);
    setRetryCount(0);
    return () => {
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
      }
    };
  }, [src]);

  // Append bounded cache-buster only after a retry attempt (useful for cold ImageKit PDF rasterization)
  const resolvedSrc =
    retryCount > 0
      ? `${src}${src.includes('?') ? '&' : '?'}ik_retry=${retryCount}`
      : src;

  const handleLoad = () => {
    setLoaded(true);
    setHasError(false);
  };

  const handleError = () => {
    // Bounded automatic retry only for ImageKit PDF preview preparation latency
    if (isPdfPreview && retryCount < MAX_AUTO_RETRIES) {
      const delay = retryCount === 0 ? 1500 : 3000;
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
      }
      retryTimerRef.current = window.setTimeout(() => {
        setRetryCount((prev) => prev + 1);
      }, delay);
      return;
    }

    setLoaded(false);
    setHasError(true);
  };

  const handleManualRetry = (e: React.MouseEvent) => {
    e.stopPropagation();
    setHasError(false);
    setLoaded(false);
    setRetryCount((prev) => prev + 1);
  };

  return (
    <div
      className={`relative overflow-hidden bg-neutral-100 dark:bg-[#1C1C1E] ${className}`}
    >
      {/* Neutral skeleton placeholder until image decodes */}
      {!loaded && !hasError && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-neutral-200/75 dark:bg-[#242424] motion-safe:animate-pulse"
        />
      )}

      {!hasError ? (
        <img
          src={resolvedSrc}
          srcSet={retryCount === 0 ? srcSet : undefined}
          sizes={retryCount === 0 ? sizes : undefined}
          alt={alt}
          width={width ?? undefined}
          height={height ?? undefined}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={handleLoad}
          onError={handleError}
          className={`block h-full w-full transition-opacity duration-300 motion-reduce:transition-none ${
            objectFit === 'contain' ? 'object-contain' : 'object-cover'
          } ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-3 text-center text-neutral-500 dark:text-[#8E8E93]">
          <ImageOff className="h-5 w-5 opacity-70" aria-hidden="true" />
          <span className="text-[11px] leading-tight">
            {isPdfPreview ? 'Preview unavailable' : 'Image failed to load'}
          </span>
          <button
            type="button"
            onClick={handleManualRetry}
            className="inline-flex items-center gap-1 rounded-lg border border-black/10 dark:border-[#383838] bg-white dark:bg-[#242424] px-2.5 py-1 text-[11px] font-medium text-neutral-700 dark:text-[#F5F5F5] hover:bg-neutral-50 dark:hover:bg-[#303030] transition-colors cursor-pointer"
          >
            <RefreshCw className="h-3 w-3" aria-hidden="true" />
            <span>Retry</span>
          </button>
        </div>
      )}
    </div>
  );
};
