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
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {screenshots.map((shot, idx) => {
        const isFailed = Boolean(failedIds[shot.id]);
        const isSingle = screenshots.length === 1;

        return (
          <figure
            key={shot.id}
            className={`group overflow-hidden rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111722] ${
              isSingle ? 'md:col-span-2' : ''
            }`}
          >
            <div className="relative aspect-[16/10] w-full bg-slate-100 dark:bg-[#0D111A] overflow-hidden flex items-center justify-center">
              {!isFailed ? (
                <button
                  type="button"
                  onClick={() => onExpandImage(idx)}
                  aria-label={`Expand ${shot.alt || `${projectName} screenshot ${idx + 1}`}`}
                  className="relative h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
                >
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    decoding="async"
                    onError={() => markFailed(shot.id)}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                  <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-md border border-black/10 bg-white/90 dark:bg-slate-900/90 dark:border-white/10 px-2 py-1 text-[11px] font-medium text-slate-700 dark:text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity shadow-xs">
                    <Maximize2 className="h-3 w-3" />
                    <span>Expand</span>
                  </span>
                </button>
              ) : (
                <div className="flex flex-col items-center justify-center p-6 text-center space-y-2">
                  <ImageOff className="h-6 w-6 text-slate-400 dark:text-slate-500" />
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Screenshot unavailable
                  </p>
                  <p className="font-mono text-[10px] text-slate-400 dark:text-slate-500 break-all">
                    {shot.src}
                  </p>
                </div>
              )}
            </div>

            {shot.caption && (
              <figcaption className="border-t border-slate-100 dark:border-white/10 px-4 py-2.5 text-xs text-slate-600 dark:text-slate-400">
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
