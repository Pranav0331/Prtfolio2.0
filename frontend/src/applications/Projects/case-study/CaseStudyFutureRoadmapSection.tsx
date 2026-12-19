import React from 'react';
import { Clock } from 'lucide-react';
import type { ProjectFutureRoadmap } from '../../../types/project.types';
import type { EditorialAccentTokens } from './caseStudyTheme';

interface CaseStudyFutureRoadmapSectionProps {
  roadmap: ProjectFutureRoadmap;
  accent: EditorialAccentTokens;
}

/**
 * Clearly separated Future Roadmap editorial section ensuring planned capabilities
 * are distinguished from currently implemented functionality.
 */
export const CaseStudyFutureRoadmapSection: React.FC<
  CaseStudyFutureRoadmapSectionProps
> = ({ roadmap, accent }) => {
  return (
    <section
      id="future-roadmap"
      className="scroll-mt-16 border-t border-black/[0.08] dark:border-white/[0.08] py-14 sm:py-20 space-y-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-6 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${accent.eyebrowText}`}
            >
              {roadmap.eyebrow || 'Future Roadmap'}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-800 dark:text-amber-300">
              <Clock className="h-3 w-3 text-amber-600 dark:text-amber-400" />
              <span>{roadmap.statusLabel}</span>
            </span>
          </div>

          <h2 className="text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#171717] dark:text-[#F5F5F5]">
            {roadmap.title}
          </h2>

          <p className="text-[16px] sm:text-[17px] leading-[1.72] text-[#525252] dark:text-[#B3B3B3]">
            {roadmap.summary}
          </p>
        </div>

        <div className="lg:col-span-6 rounded-lg border border-dashed border-black/15 dark:border-white/15 bg-[#FFFFFF] dark:bg-[#181818] p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between gap-3 border-b border-black/[0.06] dark:border-white/[0.06] pb-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#737373] dark:text-[#8E8E8E]">
              Proposed Future Capabilities
            </span>
            <span className="text-[11px] font-mono text-amber-700 dark:text-amber-300">
              {roadmap.statusLabel}
            </span>
          </div>

          <ul className="space-y-3">
            {roadmap.plannedCapabilities.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-[15px] leading-relaxed text-[#525252] dark:text-[#B3B3B3]"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default CaseStudyFutureRoadmapSection;
