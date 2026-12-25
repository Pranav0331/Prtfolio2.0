import React from 'react';
import { SearchX, RotateCcw } from 'lucide-react';
import { AchievementCard } from './AchievementCard';
import type { AchievementItem } from '../../types/achievement.types';

interface AchievementGridProps {
  achievements: AchievementItem[];
  searchQuery: string;
  onResetFilters: () => void;
}

export const AchievementGrid: React.FC<AchievementGridProps> = ({
  achievements,
  searchQuery,
  onResetFilters,
}) => {
  if (achievements.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-200/70 dark:bg-[#1C1C1E] border border-black/10 dark:border-[#383838] text-slate-500 dark:text-[#A1A1AA] mb-4">
          <SearchX className="h-6 w-6" />
        </div>
        <h3 className="text-sm font-bold text-slate-900 dark:text-[#F5F5F5]">No achievements found</h3>
        <p className="text-xs text-slate-600 dark:text-[#A1A1AA] mt-1 max-w-sm">
          No items match{' '}
          {searchQuery ? (
            <span className="text-blue-600 dark:text-cyan-400 font-mono">"{searchQuery}"</span>
          ) : (
            'the selected category'
          )}
          . Try clearing your search or switching categories.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Filters</span>
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {achievements.map((item) => (
        <AchievementCard key={item.id} achievement={item} />
      ))}
    </div>
  );
};

