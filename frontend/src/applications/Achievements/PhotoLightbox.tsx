import React, { useEffect, useState, useRef } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import type { HackathonPhoto } from '../../types/achievement.types';
import { SmartImage } from './SmartImage';

interface PhotoLightboxProps {
  photos: HackathonPhoto[];
  currentIndex: number;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.25;

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  photos,
  currentIndex,
  onChangeIndex,
  onClose,
}) => {
  const [zoom, setZoom] = useState<number>(1);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const activePhoto = photos[currentIndex];

  useEffect(() => {
    setZoom(1);
  }, [currentIndex]);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowRight' && photos.length > 1) {
        e.preventDefault();
        onChangeIndex((currentIndex + 1) % photos.length);
      } else if (e.key === 'ArrowLeft' && photos.length > 1) {
        e.preventDefault();
        onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
      } else if (e.key === '-') {
        e.preventDefault();
        setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
      } else if (e.key === '0') {
        e.preventDefault();
        setZoom(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, photos.length, onChangeIndex, onClose]);

  if (!activePhoto) return null;

  const hasMultiple = photos.length > 1;
  const handlePrev = () => onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
  const handleNext = () => onChangeIndex((currentIndex + 1) % photos.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photograph viewer: ${activePhoto.title}`}
      className="absolute inset-0 z-40 flex flex-col bg-neutral-950/96 text-white select-none"
    >
      {/* Top Toolbar */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-black/50 px-3 py-2.5 sm:px-5">
        <div className="min-w-0 flex items-center gap-2.5">
          <span className="rounded-md bg-white/10 px-2 py-0.5 text-xs font-mono tabular-nums text-neutral-200">
            {currentIndex + 1} / {photos.length}
          </span>
          <h3 className="truncate text-xs sm:text-sm font-medium text-white">
            {activePhoto.title}
          </h3>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() =>
              setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))))
            }
            disabled={zoom <= MIN_ZOOM}
            aria-label="Zoom out"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <ZoomOut className="h-4 w-4" aria-hidden="true" />
          </button>

          <span className="hidden sm:inline-block w-12 text-center text-xs font-mono text-neutral-300">
            {Math.round(zoom * 100)}%
          </span>

          <button
            type="button"
            onClick={() =>
              setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))))
            }
            disabled={zoom >= MAX_ZOOM}
            aria-label="Zoom in"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <ZoomIn className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setZoom(1)}
            disabled={zoom === 1}
            aria-label="Reset zoom"
            title="Reset zoom"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="ml-1 flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 hover:bg-white/25 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A84FF]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Scrollable Stage */}
      <div className="relative flex-1 min-h-0 overflow-auto flex items-center justify-center p-4 sm:p-8">
        {hasMultiple && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous photograph"
            className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 items-center justify-center rounded-full bg-black/60 hover:bg-black/80 border border-white/15 text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        <div
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'center center',
          }}
          className="transition-transform duration-150 motion-reduce:transition-none flex items-center justify-center max-w-full max-h-full"
        >
          <SmartImage
            key={activePhoto.id}
            src={activePhoto.fullUrl}
            alt={activePhoto.alt}
            width={activePhoto.width}
            height={activePhoto.height}
            priority={true}
            objectFit="contain"
            className="max-h-[70vh] max-w-full rounded-lg bg-black/40"
            imgClassName="max-h-[70vh] w-auto max-w-full object-contain"
          />
        </div>

        {hasMultiple && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next photograph"
            className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 items-center justify-center rounded-full bg-black/60 hover:bg-black/80 border border-white/15 text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Bottom Metadata & Mobile Controls */}
      <div className="shrink-0 border-t border-white/10 bg-black/60 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-300">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-medium text-neutral-200">
            {activePhoto.typeLabel}
          </span>
          <span className="font-mono text-[11px] text-neutral-400">
            {activePhoto.width}×{activePhoto.height}
          </span>
          {activePhoto.privacyStatus === 'pending_privacy_review' && activePhoto.privacyNote && (
            <span className="inline-flex items-center gap-1 text-[11px] text-amber-300">
              <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{activePhoto.privacyNote}</span>
            </span>
          )}
        </div>

        {hasMultiple && (
          <div className="flex sm:hidden items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photograph"
              className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-white active:bg-white/20"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photograph"
              className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-white active:bg-white/20"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
