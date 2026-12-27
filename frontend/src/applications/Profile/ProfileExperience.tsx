import React from 'react';
import { Briefcase, ChevronRight } from 'lucide-react';
import { EXPERIENCE_DATA } from '../../data/experience';

interface ProfileExperienceProps {
  onOpenExperience?: () => void;
}

/**
 * Compact desktop summary of verified professional experiences, linked directly
 * to the Experience application via the Window Manager.
 */
export const ProfileExperience: React.FC<ProfileExperienceProps> = ({
  onOpenExperience,
}) => {
  return (
    <section
      aria-label="Professional Experience"
      className="px-5 sm:px-6 py-1.5 space-y-1.5"
    >
      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-[#8E8E93]">
        <Briefcase className="h-3.5 w-3.5 text-blue-600 dark:text-[#0A84FF] shrink-0" aria-hidden="true" />
        <span>Professional Experience</span>
      </div>

      <div className="space-y-1.5">
        {EXPERIENCE_DATA.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={onOpenExperience}
            aria-label={`${item.organization} — ${item.role} (${item.period}). Open Experience application`}
            className="group/exp flex w-full min-w-0 items-center justify-between gap-3 rounded-xl border border-slate-200/80 dark:border-[#383838] bg-slate-50/75 dark:bg-[#242424] hover:bg-slate-100/90 dark:hover:bg-[#303030] hover:border-slate-300 dark:hover:border-[#4A4A4D] px-3 py-2 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-[#0A84FF]"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              {/* Company emblem matching ExperienceCard badge */}
              <div
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/[0.08] dark:border-[#383838] bg-white dark:bg-[#1C1C1E] text-[11px] font-semibold tracking-tight text-neutral-800 dark:text-[#F5F5F5] shadow-2xs"
              >
                {item.initialsFallback}
              </div>

              <div className="min-w-0">
                <div className="text-xs font-semibold text-slate-900 dark:text-[#F5F5F5] tracking-tight truncate">
                  {item.organization}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-[#A1A1AA] truncate">
                  {item.role} · {item.period}
                </div>
              </div>
            </div>

            <ChevronRight
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-[#8E8E93] group-hover/exp:translate-x-0.5 group-hover/exp:text-slate-700 dark:group-hover/exp:text-[#F5F5F5] transition-all"
            />
          </button>
        ))}
      </div>
    </section>
  );
};

export default ProfileExperience;
