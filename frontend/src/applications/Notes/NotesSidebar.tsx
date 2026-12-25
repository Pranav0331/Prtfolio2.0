import React from 'react';
import {
  FileText,
  Pin,
  Clock,
  Palette,
} from 'lucide-react';
import { NOTE_COLORS } from '../../services/notesStorage';
import type { NotesFilterOption, StickyNoteItem, NoteColor } from '../../types/notes.types';

interface NotesSidebarProps {
  activeFilter: NotesFilterOption;
  onSelectFilter: (filter: NotesFilterOption) => void;
  notes: StickyNoteItem[];
  className?: string;
}

const COLOR_KEYS: NoteColor[] = ['yellow', 'pink', 'blue', 'purple', 'green'];

export const NotesSidebar: React.FC<NotesSidebarProps> = ({
  activeFilter,
  onSelectFilter,
  notes,
  className = '',
}) => {
  const pinnedCount = notes.filter((n) => n.isPinned).length;
  const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const recentCount = notes.filter((n) => n.updatedAt >= sevenDaysAgo).length;

  return (
    <aside
      className={`w-full sm:w-48 shrink-0 border-b sm:border-b-0 sm:border-r border-black/[0.08] dark:border-[#2A2A2A] bg-slate-100/80 dark:bg-[#181818] p-3 select-none flex flex-col space-y-4 ${className}`}
    >
      {/* 1. Main Folders */}
      <div className="space-y-1">
        <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#8E8E93]">
          Library
        </div>

        {/* All Notes */}
        <button
          type="button"
          onClick={() => onSelectFilter('all')}
          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
            activeFilter === 'all'
              ? 'bg-[var(--system-accent)] text-[var(--system-accent-contrast)] shadow-xs'
              : 'text-slate-700 dark:text-[#A1A1AA] hover:text-slate-950 dark:hover:text-[#F5F5F5] hover:bg-black/[0.05] dark:hover:bg-[#303030]'
          }`}
        >
          <div className="flex items-center gap-2">
            <FileText className="h-3.5 w-3.5" />
            <span>All Notes</span>
          </div>
          <span className="text-[10px] font-mono opacity-80">{notes.length}</span>
        </button>

        {/* Pinned Notes */}
        <button
          type="button"
          onClick={() => onSelectFilter('pinned')}
          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
            activeFilter === 'pinned'
              ? 'bg-[var(--system-accent)] text-[var(--system-accent-contrast)] shadow-xs'
              : 'text-slate-700 dark:text-[#A1A1AA] hover:text-slate-950 dark:hover:text-[#F5F5F5] hover:bg-black/[0.05] dark:hover:bg-[#303030]'
          }`}
        >
          <div className="flex items-center gap-2">
            <Pin className="h-3.5 w-3.5" />
            <span>Pinned</span>
          </div>
          <span className="text-[10px] font-mono opacity-80">{pinnedCount}</span>
        </button>

        {/* Recently Updated */}
        <button
          type="button"
          onClick={() => onSelectFilter('recent')}
          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
            activeFilter === 'recent'
              ? 'bg-[var(--system-accent)] text-[var(--system-accent-contrast)] shadow-xs'
              : 'text-slate-700 dark:text-[#A1A1AA] hover:text-slate-950 dark:hover:text-[#F5F5F5] hover:bg-black/[0.05] dark:hover:bg-[#303030]'
          }`}
        >
          <div className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5" />
            <span>Recent</span>
          </div>
          <span className="text-[10px] font-mono opacity-80">{recentCount}</span>
        </button>
      </div>

      {/* 2. Color Tags */}
      <div className="space-y-1">
        <div className="flex items-center gap-1.5 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#8E8E93]">
          <Palette className="h-3 w-3" />
          <span>Color Tags</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-1 gap-1">
          {COLOR_KEYS.map((color) => {
            const config = NOTE_COLORS[color];
            const count = notes.filter((n) => n.color === color).length;
            const isSelected = activeFilter === color;

            return (
              <button
                key={color}
                type="button"
                onClick={() => onSelectFilter(color)}
                className={`w-full flex items-center justify-between px-2.5 py-1 rounded-xl text-xs transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-black/10 dark:bg-[#303030] text-slate-950 dark:text-[#F5F5F5] font-semibold ring-1 ring-black/15 dark:ring-[#383838]'
                    : 'text-slate-600 dark:text-[#A1A1AA] hover:text-slate-950 dark:hover:text-[#F5F5F5] hover:bg-black/[0.05] dark:hover:bg-[#303030]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full ring-1 ring-black/20"
                    style={{ backgroundColor: config.hex }}
                  />
                  <span className="capitalize text-[11px]">{config.name.split(' ')[0]}</span>
                </div>
                <span className="text-[10px] font-mono opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
};

export default NotesSidebar;
