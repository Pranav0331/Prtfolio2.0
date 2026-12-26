import React from 'react';
import { ACHIEVEMENT_TABS } from '../../data/achievements';
import type {
  AchievementCategoryTab,
  AchievementSummaryCounts,
} from '../../types/achievement.types';

interface AchievementsHeaderProps {
  activeTab: AchievementCategoryTab;
  summary: AchievementSummaryCounts;
  onSelectTab: (tab: AchievementCategoryTab) => void;
}

export const AchievementsHeader: React.FC<AchievementsHeaderProps> = ({
  activeTab,
  summary,
  onSelectTab,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = ACHIEVEMENT_TABS.findIndex((t) => t.id === activeTab);
    if (currentIndex === -1) return;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = ACHIEVEMENT_TABS[(currentIndex + 1) % ACHIEVEMENT_TABS.length];
      if (next) onSelectTab(next.id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev =
        ACHIEVEMENT_TABS[
          (currentIndex - 1 + ACHIEVEMENT_TABS.length) % ACHIEVEMENT_TABS.length
        ];
      if (prev) onSelectTab(prev.id);
    }
  };

  return (
    <header className="shrink-0 border-b border-black/[0.08] dark:border-[#2A2A2A] bg-white/95 dark:bg-[#181818] px-4 py-3.5 sm:px-6 sm:py-4">
      <div className="mx-auto flex max-w-[1040px] flex-col gap-3">
        {/* Title + Compact Summary Row */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-semibold tracking-tight text-neutral-900 dark:text-[#F5F5F5]">
              Achievements &amp; Recognition
            </h1>
            <p className="mt-0.5 text-xs sm:text-sm text-neutral-600 dark:text-[#A1A1AA]">
              Building, competing, collaborating and continuously learning.
            </p>
          </div>

          <p className="text-xs font-medium text-neutral-500 dark:text-[#8E8E93] shrink-0">
            {summary.hackathons} Hackathons · {summary.workshops} Workshops ·{' '}
            {summary.courses} Courses &amp; Certifications
          </p>
        </div>

        {/* macOS Segmented Control (Exact 3 Categories) */}
        <div
          role="tablist"
          aria-label="Achievement categories"
          onKeyDown={handleKeyDown}
          className="inline-flex w-full sm:w-auto self-start rounded-xl bg-neutral-100 dark:bg-[#242424] p-1 border border-black/[0.06] dark:border-[#303030] overflow-x-auto"
        >
          {ACHIEVEMENT_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`achievements-tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`achievements-panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => onSelectTab(tab.id)}
                className={`flex-1 sm:flex-initial whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/40 dark:focus-visible:ring-[#0A84FF]/50 ${
                  isSelected
                    ? 'bg-white dark:bg-[#303030] text-neutral-900 dark:text-[#F5F5F5] shadow-xs'
                    : 'text-neutral-600 dark:text-[#A1A1AA] hover:text-neutral-900 dark:hover:text-[#F5F5F5]'
                }`}
              >
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
