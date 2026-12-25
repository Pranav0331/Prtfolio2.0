import React from 'react';
import {
  Search,
  LayoutGrid,
  List,
  ChevronLeft,
  X,
  SlidersHorizontal,
} from 'lucide-react';
import type { ViewMode, SortOption } from '../../types/project.types';

interface ProjectToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  sortOption: SortOption;
  onSortChange: (sort: SortOption) => void;
  totalCount: number;
  onBack?: () => void;
  canGoBack?: boolean;
}

export const ProjectToolbar: React.FC<ProjectToolbarProps> = ({
  searchQuery,
  onSearchChange,
  viewMode,
  onViewModeChange,
  sortOption,
  onSortChange,
  totalCount,
  onBack,
  canGoBack = false,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-black/[0.08] dark:border-white/10 bg-white/85 dark:bg-slate-900/60 px-4 py-2.5 backdrop-blur-md select-none transition-colors">
      {/* Left Toolbar Items: Navigation & Project Counter */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          disabled={!canGoBack}
          aria-label="Back"
          className="flex h-7 w-7 items-center justify-center rounded-lg border border-black/10 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 text-slate-600 dark:text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-200/80 dark:hover:bg-white/10 transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <span className="text-xs font-semibold text-slate-900 dark:text-white tracking-tight">
          Projects
        </span>
        <span className="text-[11px] text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-white/5 px-2 py-0.5 rounded-full border border-black/[0.06] dark:border-white/5">
          {totalCount} {totalCount === 1 ? 'item' : 'items'}
        </span>
      </div>

      {/* Center/Right Toolbar Items: Search, Sort, View Toggle */}
      <div className="flex items-center gap-2 flex-1 sm:flex-initial justify-end">
        {/* Search Bar */}
        <div className="relative flex-1 sm:w-48 max-w-[220px]">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search projects..."
            className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 pl-8 pr-7 py-1 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 dark:focus:border-cyan-400/70 focus:ring-1 focus:ring-blue-500/30 dark:focus:ring-cyan-400/30"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>

        {/* Sort Select */}
        <div className="relative hidden md:flex items-center">
          <label htmlFor="project-sort-select" className="sr-only">
            Sort projects
          </label>
          <div className="flex items-center gap-1 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg px-2 py-1 text-xs text-slate-700 dark:text-slate-300">
            <SlidersHorizontal className="h-3 w-3 text-slate-400" />
            <select
              id="project-sort-select"
              value={sortOption}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="bg-transparent text-xs text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="featured" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                Featured
              </option>
              <option value="name-asc" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                Name (A-Z)
              </option>
              <option value="name-desc" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                Name (Z-A)
              </option>
            </select>
          </div>
        </div>

        {/* Grid / List View Toggle */}
        <div className="flex items-center rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 p-0.5">
          <button
            type="button"
            onClick={() => onViewModeChange('grid')}
            title="Grid View"
            aria-label="Grid View"
            className={`flex h-6 w-6 items-center justify-center rounded-md transition-colors cursor-pointer ${
              viewMode === 'grid'
                ? 'bg-[var(--system-accent)] text-[var(--system-accent-contrast)] shadow-2xs'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange('list')}
            title="List View"
            aria-label="List View"
            className={`flex h-6 w-6 items-center justify-center rounded-md transition-colors cursor-pointer ${
              viewMode === 'list'
                ? 'bg-[var(--system-accent)] text-[var(--system-accent-contrast)] shadow-2xs'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <List className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectToolbar;

