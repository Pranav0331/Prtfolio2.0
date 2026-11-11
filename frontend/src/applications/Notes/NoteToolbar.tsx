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
    <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 border-b border-white/10 bg-slate-900/40 select-none">
      {/* 1. Search Bar */}
      <div className="relative flex-1 min-w-[160px] max-w-[280px]">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={`Search ${totalNotes} notes...`}
          className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder:text-slate-400 focus:outline-hidden focus:border-blue-500/60 focus:bg-white/10 transition-colors"
        />
      </div>

      {/* 2. Controls: Sort, ViewMode, New Note */}
      <div className="flex items-center gap-2">
        {/* Sort Select */}
        <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl px-2 py-1">
          <SlidersHorizontal className="h-3 w-3 text-slate-400" />
          <select
            value={sortOption}
            onChange={(e) => onSortChange(e.target.value as NotesSortOption)}
            aria-label="Sort notes"
            className="bg-transparent text-xs text-slate-300 focus:outline-hidden cursor-pointer"
          >
            <option value="updated" className="bg-slate-900 text-white">Recently Updated</option>
            <option value="created" className="bg-slate-900 text-white">Date Created</option>
            <option value="title" className="bg-slate-900 text-white">Title (A-Z)</option>
          </select>
        </div>

        {/* View Mode Toggle (Grid vs List) */}
        <div className="flex items-center rounded-xl bg-white/5 border border-white/10 p-0.5">
          <button
            type="button"
            onClick={() => onViewModeChange('grid')}
            aria-label="Grid view"
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange('list')}
            aria-label="List view"
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <List className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* New Note Primary Button */}
        <button
          type="button"
          onClick={onCreateNote}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">New Note</span>
        </button>
      </div>
    </div>
  );
};

export default NoteToolbar;
