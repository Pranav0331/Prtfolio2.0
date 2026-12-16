import React, { useState } from 'react';
import { ImageOff, Maximize2 } from 'lucide-react';
import type { ProjectScreenshot } from '../../../types/project.types';

interface CaseStudyGalleryProps {
  screenshots: ProjectScreenshot[];
  projectName: string;
  onExpandImage: (index: number) => void;
}

export const CaseStudyGallery: React.FC<CaseStudyGalleryProps> = ({
  screenshots,
  projectName,
  onExpandImage,
}) => {
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  if (!screenshots || screenshots.length === 0) return null;

  const markFailed = (id: string) => {
    setFailedIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
      {screenshots.map((shot, idx) => {
        const isFailed = Boolean(failedIds[shot.id]);
        const isSingle = screenshots.length === 1;

        return (
          <figure
            key={shot.id}
            className={`group min-w-0 ${isSingle ? 'md:col-span-2' : ''}`}
          >
            <div className="relative aspect-[1600/836] w-full overflow-hidden rounded-lg border border-black/10 dark:border-white/10 bg-[#FFFFFF] dark:bg-[#181818] flex items-center justify-center">
              {!isFailed ? (
                <button
                  type="button"
                  onClick={() => onExpandImage(idx)}
                  aria-label={`Expand ${shot.alt || `${projectName} screenshot ${idx + 1}`}`}
                  className="relative h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-500"
                >
                  <img
                    src={shot.src}
                    srcSet={shot.thumbSrc ? `${shot.thumbSrc} 640w, ${shot.src} 1600w` : undefined}
                    sizes={shot.thumbSrc ? '(max-width: 768px) 100vw, 520px' : undefined}
                    alt={shot.alt}
                    width={shot.width || 1600}
                    height={shot.height || 836}
                    loading="lazy"
                    decoding="async"
                    onError={() => markFailed(shot.id)}
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                  <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded border border-black/10 dark:border-white/15 bg-white/90 dark:bg-[#181818]/90 px-2 py-1 text-[11px] font-medium text-[#171717] dark:text-[#F5F5F5] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="h-3 w-3" />
                    <span>Expand</span>
                  </span>
                </button>
              ) : (
                <div className="flex flex-col items-center justify-center p-6 text-center space-y-2">
                  <ImageOff className="h-6 w-6 text-[#737373]" />
                  <p className="text-xs font-medium text-[#525252] dark:text-[#A3A3A3]">
                    Screenshot unavailable
                  </p>
                  <p className="font-mono text-[10px] text-[#737373] break-all">
                    {shot.src}
                  </p>
                </div>
              )}
            </div>

            {shot.caption && (
              <figcaption className="mt-2.5 text-xs leading-relaxed text-[#737373] dark:text-[#8E8E8E]">
                {shot.caption}
              </figcaption>
            )}
          </figure>
        );
      })}
    </div>
  );
};

export default CaseStudyGallery;
