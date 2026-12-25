import React from 'react';
import {
  Pin,
  Trash2,
  Copy,
  Clock,
  Calendar,
} from 'lucide-react';
import { NOTE_COLORS } from '../../services/notesStorage';
import { ColorPicker } from './ColorPicker';
import type { StickyNoteItem } from '../../types/notes.types';

interface NotesEditorProps {
  note: StickyNoteItem | null;
  onUpdate: (id: string, updates: Partial<Omit<StickyNoteItem, 'id'>>) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
  onPin: (id: string) => void;
  className?: string;
}

const formatDate = (timestamp: number): string => {
  const date = new Date(timestamp);
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const NotesEditor: React.FC<NotesEditorProps> = ({
  note,
  onUpdate,
  onDelete,
  onDuplicate,
  onPin,
  className = '',
}) => {
  if (!note) {
    return (
      <div className={`flex flex-col items-center justify-center h-full p-8 text-center text-slate-500 dark:text-[#A1A1AA] ${className}`}>
        <p className="text-sm font-semibold text-slate-700 dark:text-[#F5F5F5]">No Note Selected</p>
        <p className="text-xs text-slate-500 mt-1">Select a note from the list or create a new one.</p>
      </div>
    );
  }

  const colorConfig = NOTE_COLORS[note.color] ?? NOTE_COLORS.yellow;

  return (
    <div className={`flex flex-col h-full overflow-hidden ${className}`}>
      {/* 1. Editor Header Toolbar: Color Picker, Pin, Duplicate, Delete */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 border-b border-black/[0.08] dark:border-[#2A2A2A] bg-slate-50/80 dark:bg-[#181818] select-none">
        {/* Color Palette */}
        <ColorPicker
          selectedColor={note.color}
          onSelectColor={(col) => onUpdate(note.id, { color: col })}
        />

        {/* Action Controls */}
        <div className="flex items-center gap-1">
          {/* Pin */}
          <button
            type="button"
            onClick={() => onPin(note.id)}
            aria-label={note.isPinned ? 'Unpin note' : 'Pin note'}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              note.isPinned
                ? 'text-blue-600 dark:text-[#0A84FF] bg-blue-500/15 dark:bg-[#0A84FF]/20'
                : 'text-slate-500 dark:text-[#8E8E93] hover:text-slate-900 dark:hover:text-[#F5F5F5] hover:bg-black/5 dark:hover:bg-[#303030]'
            }`}
          >
            <Pin className={`h-4 w-4 ${note.isPinned ? 'fill-current' : ''}`} />
          </button>

          {/* Duplicate */}
          <button
            type="button"
            onClick={() => onDuplicate(note.id)}
            aria-label="Duplicate note"
            className="p-1.5 rounded-lg text-slate-500 dark:text-[#8E8E93] hover:text-slate-900 dark:hover:text-[#F5F5F5] hover:bg-black/5 dark:hover:bg-[#303030] transition-colors cursor-pointer"
          >
            <Copy className="h-4 w-4" />
          </button>

          {/* Delete */}
          <button
            type="button"
            onClick={() => onDelete(note.id)}
            aria-label="Delete note"
            className="p-1.5 rounded-lg text-slate-500 dark:text-[#8E8E93] hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 2. Main Note Writing Canvas */}
      <div className={`flex-1 overflow-y-auto p-4 sm:p-6 space-y-3 transition-colors ${colorConfig.bgClass}`}>
        {/* Title Input */}
        <input
          type="text"
          value={note.title}
          onChange={(e) => onUpdate(note.id, { title: e.target.value })}
          placeholder="Note title..."
          className="w-full bg-transparent text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white placeholder:text-slate-400/70 outline-hidden border-b border-black/10 dark:border-white/10 pb-2"
        />

        {/* Timestamp Info */}
        <div className="flex items-center gap-3 text-[11px] font-mono text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>Updated: {formatDate(note.updatedAt)}</span>
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span>Created: {formatDate(note.createdAt)}</span>
          </span>
        </div>

        {/* Content Textarea */}
        <textarea
          value={note.content}
          onChange={(e) => onUpdate(note.id, { content: e.target.value })}
          placeholder="Write your note content here..."
          className="w-full h-[calc(100%-110px)] min-h-[220px] bg-transparent text-sm leading-relaxed text-slate-800 dark:text-slate-100 placeholder:text-slate-400/70 outline-hidden resize-none overflow-y-auto [scrollbar-width:thin]"
        />
      </div>
    </div>
  );
};

export default NotesEditor;
