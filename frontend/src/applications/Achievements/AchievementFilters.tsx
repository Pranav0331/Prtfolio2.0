import React from 'react';
import { Search, X } from 'lucide-react';
import type {
  AchievementCategory,
  AchievementCategoryFilter,
} from '../../types/achievement.types';

interface AchievementFiltersProps {
  categories: AchievementCategoryFilter[];
  activeCategory: AchievementCategory | 'all';
  searchQuery: string;
  totalFiltered: number;
  totalAll: number;
  onSelectCategory: (category: AchievementCategory | 'all') => void;
  onSearchChange: (query: string) => void;
}

export const AchievementFilters: React.FC<AchievementFiltersProps> = ({
  categories,
  activeCategory,
  searchQuery,
  totalFiltered,
  totalAll,
  onSelectCategory,
  onSearchChange,
}) => {
  return (
    <div className="space-y-3.5 shrink-0">
      {/* Search Input Row with Metric */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 dark:text-[#8E8E93]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search achievements, hackathons, platforms..."
            className="w-full h-9 pl-9 pr-8 rounded-xl bg-white dark:bg-[#2C2C2E] border border-slate-200 dark:border-[#383838] text-xs text-slate-900 dark:text-[#F5F5F5] placeholder-slate-400 dark:placeholder-[#8E8E93] focus:outline-none focus:border-blue-500/60 dark:focus:border-[#0A84FF] transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-black/10 dark:bg-[#383838] hover:bg-black/20 dark:hover:bg-[#4A4A4D] text-slate-600 dark:text-[#A1A1AA] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Clear search"
            >
              <X className="h-2.5 w-2.5" />
            </button>
          )}
        </div>

        {/* Counter Badge */}
        <div className="flex items-center gap-2 self-end sm:self-center text-xs text-slate-500 dark:text-[#A1A1AA]">
          <span>
            Showing <strong className="text-slate-900 dark:text-[#F5F5F5] font-mono">{totalFiltered}</strong> of{' '}
            <span className="font-mono">{totalAll}</span>
          </span>
        </div>
      </div>

      {/* Category Pills Navigation */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'bg-[var(--system-accent)] text-[var(--system-accent-contrast)] shadow-md ring-1 ring-black/5 dark:ring-white/20'
                  : 'bg-slate-100 dark:bg-[#242424] text-slate-700 dark:text-[#A1A1AA] hover:bg-slate-200/80 dark:hover:bg-[#303030] hover:text-slate-950 dark:hover:text-[#F5F5F5] border border-black/[0.06] dark:border-[#383838]'
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  isActive ? 'bg-white/20 text-current' : 'bg-black/[0.06] dark:bg-[#2C2C2E] text-slate-500 dark:text-[#8E8E93]'
                }`}
              >
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

