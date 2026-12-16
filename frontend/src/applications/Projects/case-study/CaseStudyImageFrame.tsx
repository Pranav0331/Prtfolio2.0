import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import type { Project, ProjectScreenshot } from '../../../types/project.types';
import { renderProjectGlyph } from './caseStudyTheme';

interface CaseStudyImageFrameProps {
  project: Project;
  src?: string;
  thumbSrc?: string;
  alt: string;
  caption?: string;
  hostLabel?: string;
  width?: number;
  height?: number;
  sizes?: string;
  eager?: boolean;
  onExpand?: (screenshot: ProjectScreenshot) => void;
  className?: string;
}

/**
 * Minimal editorial screenshot presentation preserving natural aspect ratios,
 * sharp full-width readability, responsive srcSet loading, and click-to-expand Lightbox.
 */
export const CaseStudyImageFrame: React.FC<CaseStudyImageFrameProps> = ({
  project,
  src,
  thumbSrc,
  alt,
  caption,
  hostLabel,
  width = 1600,
  height = 836,
  sizes = '(max-width: 768px) 100vw, 800px',
  eager = false,
  onExpand,
  className = '',
}) => {
  const [imageError, setImageError] = useState(false);

  const handleOpen = () => {
    if (!src || imageError || !onExpand) return;
    onExpand({
      id: `${project.id}-${src}`,
      src,
      thumbSrc,
      alt,
      caption,
      width,
      height,
    });
  };

  return (
    <figure className={`min-w-0 ${className}`}>
      <div className="overflow-hidden rounded-lg border border-black/10 dark:border-white/10 bg-[#FFFFFF] dark:bg-[#181818]">
        {hostLabel && (
          <div className="flex items-center justify-between border-b border-black/[0.06] dark:border-white/[0.07] bg-[#F4F4F2] dark:bg-[#1E1E1E] px-3 py-1.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-black/15 dark:bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-black/15 dark:bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-black/15 dark:bg-white/20" />
            </div>
            <span className="max-w-[70%] truncate text-[10px] font-mono text-[#737373] dark:text-[#8E8E8E]">
              {hostLabel}
            </span>
            <div className="w-6 flex justify-end">
              {src && !imageError && onExpand && (
                <button
                  type="button"
                  onClick={handleOpen}
                  aria-label={`Expand ${alt}`}
                  title="Expand screenshot"
                  className="rounded p-0.5 text-[#737373] hover:text-[#171717] dark:text-[#8E8E8E] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
                >
                  <Maximize2 className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>
        )}

        <div className="relative aspect-[1600/836] w-full bg-[#F2F2F0] dark:bg-[#141414] flex items-center justify-center overflow-hidden">
          {src && !imageError ? (
            <button
              type="button"
              onClick={handleOpen}
              className="group relative h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-500"
              aria-label={`Expand ${alt}`}
            >
              <img
                src={src}
                srcSet={thumbSrc ? `${thumbSrc} 640w, ${src} 1600w` : undefined}
                sizes={thumbSrc ? sizes : undefined}
                alt={alt}
                width={width}
                height={height}
                loading={eager ? 'eager' : 'lazy'}
                decoding="async"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.008]"
              />
              <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded border border-black/10 dark:border-white/15 bg-white/90 dark:bg-[#181818]/90 px-2 py-1 text-[11px] font-medium text-[#171717] dark:text-[#F5F5F5] opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="h-3 w-3" />
                <span>Expand</span>
              </span>
            </button>
          ) : (
            <div className="flex flex-col items-center justify-center px-6 py-10 text-center space-y-2.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-[#1E1E1E] text-[#525252] dark:text-[#A3A3A3]">
                {renderProjectGlyph(project.iconName, 'h-5 w-5')}
              </div>
              <div className="space-y-1 max-w-xs">
                <p className="text-xs font-medium text-[#171717] dark:text-[#E5E5E5]">
                  Screenshot Preview Pending
                </p>
                {src && (
                  <p className="font-mono text-[10px] text-[#737373] dark:text-[#8E8E8E] break-all">
                    {src}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {caption && (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-[#737373] dark:text-[#8E8E8E]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

export default CaseStudyImageFrame;
