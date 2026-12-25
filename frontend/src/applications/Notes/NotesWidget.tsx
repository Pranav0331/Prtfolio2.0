import React from 'react';
import { motion } from 'framer-motion';
import {
  StickyNote as NoteIcon,
  Plus,
  ExternalLink,
  Pin,
  FileText,
} from 'lucide-react';
import { useStickyNotes } from '../../hooks/useStickyNotes';
import { NOTE_COLORS } from '../../services/notesStorage';
import type { NotesWidgetProps, StickyNoteItem } from '../../types/notes.types';

export const NotesWidget: React.FC<NotesWidgetProps> = ({
  onOpenNotesWindow,
  onCreateNote,
  className = '',
}) => {
  const { notes, createNote } = useStickyNotes();

  const handleQuickAdd = () => {
    if (onCreateNote) {
      onCreateNote();
    } else {
      createNote();
    }
  };

  const previewNotes = notes.slice(0, 3);

  return (
    <motion.section
      initial={{ opacity: 0, y: 22, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className={`group relative w-full sm:w-[320px] rounded-[22px] border border-white/70 dark:border-[#383838] bg-white/95 dark:bg-[#1C1C1E]/95 text-slate-800 dark:text-[#F5F5F5] shadow-2xl shadow-black/20 backdrop-blur-2xl ring-1 ring-black/[0.08] dark:ring-white/[0.06] p-4 select-none transition-shadow hover:shadow-black/35 ${className}`}
      aria-label="Desktop Sticky Notes Widget"
    >
      {/* 1. Header Bar: Notes Icon, Title, Counter, and Actions */}
      <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-100 dark:border-[#2A2A2A]">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 ring-1 ring-amber-500/30">
            <NoteIcon className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-[#F5F5F5] tracking-tight leading-tight">
                Sticky Notes
              </h3>
              <span className="flex items-center justify-center h-4 px-1.5 rounded-full bg-slate-100 dark:bg-[#2C2C2E] text-[10px] font-mono font-semibold text-slate-600 dark:text-[#A1A1AA]">
                {notes.length}
              </span>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-[#8E8E93] font-medium">
              Quick thoughts & memos
            </p>
          </div>
        </div>

        {/* Quick Add Note Button */}
        <div className="flex items-center gap-1">
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={handleQuickAdd}
            aria-label="Create new note"
            className="flex items-center gap-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white px-2 py-1 text-[11px] font-semibold shadow-xs cursor-pointer"
          >
            <Plus className="h-3 w-3" />
            <span>New</span>
          </motion.button>
        </div>
      </div>

      {/* 2. Recent Notes Preview Cards */}
      <div className="space-y-2 mb-3">
        {previewNotes.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-4 rounded-xl border border-dashed border-slate-200 dark:border-white/10 text-center">
            <FileText className="h-6 w-6 text-slate-400 mb-1 opacity-60" />
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">No notes yet</p>
            <p className="text-[10px] text-slate-500">Tap New to create a sticky note</p>
          </div>
        ) : (
          previewNotes.map((note: StickyNoteItem) => {
            const config = NOTE_COLORS[note.color] ?? NOTE_COLORS.yellow;

            return (
              <div
                key={note.id}
                onClick={onOpenNotesWindow}
                className={`group/preview flex items-start gap-2 p-2 rounded-xl border transition-all cursor-pointer ${config.bgClass} ${config.borderClass} hover:shadow-md`}
              >
                <div
                  className="h-2 w-2 rounded-full shrink-0 mt-1 ring-1 ring-black/20"
                  style={{ backgroundColor: config.hex }}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[11px] font-bold truncate">
                      {note.title || 'Untitled Note'}
                    </h4>
                    {note.isPinned && (
                      <Pin className="h-2.5 w-2.5 text-blue-600 shrink-0 fill-current ml-1" />
                    )}
                  </div>
                  <p className="text-[10px] leading-tight opacity-75 line-clamp-1">
                    {note.content || 'Empty note...'}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* 3. Footer Action: Open Full Notes App */}
      <button
        type="button"
        onClick={onOpenNotesWindow}
        className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200/70 dark:border-white/10 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
      >
        <span>Open Notes App</span>
        <ExternalLink className="h-3 w-3 opacity-70" />
      </button>
    </motion.section>
  );
};

export default NotesWidget;
