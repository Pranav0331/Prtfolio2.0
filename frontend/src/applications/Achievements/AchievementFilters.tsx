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
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search achievements, hackathons, platforms..."
            className="w-full h-9 pl-9 pr-8 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.06] transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Clear search"
            >
              <X className="h-2.5 w-2.5" />
            </button>
          )}
        </div>

        {/* Counter Badge */}
        <div className="flex items-center gap-2 self-end sm:self-center text-xs text-slate-400">
          <span>
            Showing <strong className="text-white font-mono">{totalFiltered}</strong> of{' '}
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
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 ring-1 ring-blue-400/40'
                  : 'bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] hover:text-white border border-white/5'
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  isActive ? 'bg-white/20 text-white' : 'bg-white/10 text-slate-400'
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

