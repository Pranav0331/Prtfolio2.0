import React from 'react';
import {
  Search,
  Plus,
  LayoutGrid,
  List,
  SlidersHorizontal,
} from 'lucide-react';
import type { NotesSortOption, NotesViewMode } from '../../types/notes.types';

interface NoteToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onCreateNote: () => void;
  viewMode: NotesViewMode;
  onViewModeChange: (mode: NotesViewMode) => void;
  sortOption: NotesSortOption;
  onSortChange: (sort: NotesSortOption) => void;
  totalNotes: number;
}

export const NoteToolbar: React.FC<NoteToolbarProps> = ({
  searchQuery,
  onSearchChange,
  onCreateNote,
  viewMode,
  onViewModeChange,
  sortOption,
  onSortChange,
  totalNotes,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 border-b border-black/[0.08] dark:border-[#2A2A2A] bg-white/85 dark:bg-[#181818] select-none">
      {/* 1. Search Bar */}
      <div className="relative flex-1 min-w-[160px] max-w-[280px]">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 dark:text-[#8E8E93]" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={`Search ${totalNotes} notes...`}
          className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white dark:bg-[#2C2C2E] border border-slate-200 dark:border-[#383838] text-xs text-slate-900 dark:text-[#F5F5F5] placeholder:text-slate-400 dark:placeholder:text-[#8E8E93] focus:outline-hidden focus:border-blue-500/60 dark:focus:border-[#0A84FF] transition-colors"
        />
      </div>

      {/* 2. Controls: Sort, ViewMode, New Note */}
      <div className="flex items-center gap-2">
        {/* Sort Select */}
        <div className="flex items-center gap-1 bg-white dark:bg-[#2C2C2E] border border-slate-200 dark:border-[#383838] rounded-xl px-2 py-1">
          <SlidersHorizontal className="h-3 w-3 text-slate-400 dark:text-[#8E8E93]" />
          <select
            value={sortOption}
            onChange={(e) => onSortChange(e.target.value as NotesSortOption)}
            aria-label="Sort notes"
            className="bg-transparent text-xs text-slate-700 dark:text-[#F5F5F5] focus:outline-hidden cursor-pointer"
          >
            <option value="updated" className="bg-white dark:bg-[#1C1C1E] text-slate-900 dark:text-[#F5F5F5]">Recently Updated</option>
            <option value="created" className="bg-white dark:bg-[#1C1C1E] text-slate-900 dark:text-[#F5F5F5]">Date Created</option>
            <option value="title" className="bg-white dark:bg-[#1C1C1E] text-slate-900 dark:text-[#F5F5F5]">Title (A-Z)</option>
          </select>
        </div>

        {/* View Mode Toggle (Grid vs List) */}
        <div className="flex items-center rounded-xl bg-slate-100/80 dark:bg-[#242424] border border-slate-200 dark:border-[#383838] p-0.5">
          <button
            type="button"
            onClick={() => onViewModeChange('grid')}
            aria-label="Grid view"
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              viewMode === 'grid'
                ? 'bg-[var(--system-accent)] text-[var(--system-accent-contrast)]'
                : 'text-slate-500 dark:text-[#8E8E93] hover:text-slate-900 dark:hover:text-[#F5F5F5]'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange('list')}
            aria-label="List view"
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              viewMode === 'list'
                ? 'bg-[var(--system-accent)] text-[var(--system-accent-contrast)]'
                : 'text-slate-500 dark:text-[#8E8E93] hover:text-slate-900 dark:hover:text-[#F5F5F5]'
            }`}
          >
            <List className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* New Note Primary Button */}
        <button
          type="button"
          onClick={onCreateNote}
          style={{
            backgroundColor: 'var(--system-accent)',
            color: 'var(--system-accent-contrast)',
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:opacity-90 text-xs font-semibold shadow-xs transition-opacity cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">New Note</span>
        </button>
      </div>
    </div>
  );
};

export default NoteToolbar;
