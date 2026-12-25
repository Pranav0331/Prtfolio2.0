import React from 'react';
import { motion } from 'framer-motion';
import { Pin, Clock, FileX } from 'lucide-react';
import { NOTE_COLORS } from '../../services/notesStorage';
import type { StickyNoteItem, NotesViewMode } from '../../types/notes.types';

interface NotesGridProps {
  notes: StickyNoteItem[];
  selectedNoteId: string | null;
  onSelectNote: (id: string) => void;
  viewMode: NotesViewMode;
  className?: string;
}

const formatDate = (timestamp: number): string => {
  const date = new Date(timestamp);
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
  });
};

export const NotesGrid: React.FC<NotesGridProps> = ({
  notes,
  selectedNoteId,
  onSelectNote,
  viewMode,
  className = '',
}) => {
  if (notes.length === 0) {
    return (
      <div className={`flex flex-col items-center justify-center p-8 text-center text-slate-500 dark:text-slate-400 ${className}`}>
        <FileX className="h-10 w-10 text-slate-400 dark:text-slate-500 mb-2 opacity-50" />
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">No matching notes found</p>
        <p className="text-xs text-slate-500 mt-1">Try adjusting your search query or filter.</p>
      </div>
    );
  }

  if (viewMode === 'list') {
    return (
      <div className={`flex flex-col space-y-1.5 p-2 overflow-y-auto ${className}`}>
        {notes.map((note) => {
          const config = NOTE_COLORS[note.color] ?? NOTE_COLORS.yellow;
          const isSelected = note.id === selectedNoteId;

          return (
            <div
              key={note.id}
              role="button"
              tabIndex={0}
              onClick={() => onSelectNote(note.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectNote(note.id);
                }
              }}
              className={`flex items-center justify-between p-2.5 rounded-xl border transition-all cursor-pointer ${config.bgClass} ${config.borderClass} ${
                isSelected
                  ? 'ring-2 ring-blue-500 shadow-md scale-[1.01]'
                  : 'hover:shadow-sm opacity-90 hover:opacity-100'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0 ring-1 ring-black/20"
                  style={{ backgroundColor: config.hex }}
                />
                <div className="min-w-0">
                  <h4 className="text-xs font-bold truncate">
                    {note.title || 'Untitled Note'}
                  </h4>
                  <p className="text-[11px] opacity-75 truncate">
                    {note.content || 'No additional content'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 pl-3 shrink-0 text-[10px] font-mono opacity-70">
                {note.isPinned && <Pin className="h-3 w-3 text-blue-600 fill-current" />}
                <span>{formatDate(note.updatedAt)}</span>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // Grid layout
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 overflow-y-auto ${className}`}>
      {notes.map((note) => {
        const config = NOTE_COLORS[note.color] ?? NOTE_COLORS.yellow;
        const isSelected = note.id === selectedNoteId;

        return (
          <motion.div
            key={note.id}
            role="button"
            tabIndex={0}
            onClick={() => onSelectNote(note.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectNote(note.id);
              }
            }}
            whileHover={{ y: -2 }}
            className={`flex flex-col justify-between p-3.5 rounded-2xl border transition-all cursor-pointer min-h-[130px] ${config.bgClass} ${config.borderClass} ${
              isSelected
                ? 'ring-2 ring-blue-500 shadow-lg'
                : 'hover:shadow-md'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-1 mb-1.5">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span
                    className="h-2 w-2 rounded-full shrink-0 ring-1 ring-black/20"
                    style={{ backgroundColor: config.hex }}
                  />
                  <h4 className="text-xs sm:text-sm font-bold truncate">
                    {note.title || 'Untitled Note'}
                  </h4>
                </div>
                {note.isPinned && (
                  <Pin className="h-3 w-3 text-blue-600 shrink-0 fill-current ml-1" />
                )}
              </div>

              <p className="text-xs leading-relaxed opacity-80 line-clamp-3">
                {note.content || 'Empty note...'}
              </p>
            </div>

            <div className="flex items-center justify-between pt-2 mt-2 border-t border-black/10 dark:border-white/10 text-[10px] font-mono opacity-70">
              <span className="capitalize">{config.name.split(' ')[0]}</span>
              <span className="flex items-center gap-1">
                <Clock className="h-2.5 w-2.5" />
                <span>{formatDate(note.updatedAt)}</span>
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default NotesGrid;
