import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  StickyNote as NoteIcon,
  ChevronLeft,
} from 'lucide-react';
import { useStickyNotes } from '../../hooks/useStickyNotes';
import { NoteToolbar } from './NoteToolbar';
import { NotesSidebar } from './NotesSidebar';
import { NotesGrid } from './NotesGrid';
import { NotesEditor } from './NotesEditor';
import type { NotesWindowProps } from '../../types/notes.types';

export const NotesWindow: React.FC<NotesWindowProps> = ({
  isOpen,
  onClose,
  className = '',
  embedded = false,
}) => {
  const {
    notes,
    filteredNotes,
    selectedNote,
    selectedNoteId,
    activeFilter,
    searchQuery,
    sortOption,
    viewMode,
    setSelectedNoteId,
    setActiveFilter,
    setSearchQuery,
    setSortOption,
    setViewMode,
    createNote,
    updateNote,
    deleteNote,
    duplicateNote,
    togglePinNote,
  } = useStickyNotes();

  // Mobile navigation state (sidebar -> list -> editor)
  const [mobileView, setMobileView] = useState<'list' | 'editor'>('list');

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (embedded) {
    return (
      <div className={`flex flex-col h-full w-full bg-slate-50/90 dark:bg-slate-950/40 text-slate-900 dark:text-white select-none ${className}`}>
        <NoteToolbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onCreateNote={() => {
            const newNote = createNote();
            setSelectedNoteId(newNote.id);
            setMobileView('editor');
          }}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          sortOption={sortOption}
          onSortChange={setSortOption}
          totalNotes={filteredNotes.length}
        />

        <div className="flex flex-1 min-h-0 overflow-hidden">
          <NotesSidebar
            activeFilter={activeFilter}
            onSelectFilter={setActiveFilter}
            notes={notes}
            className="hidden md:flex"
          />

          <div className="flex-1 flex min-w-0 overflow-hidden">
            <div
              className={`w-full sm:w-[320px] md:w-[360px] shrink-0 border-r border-black/[0.08] dark:border-white/10 flex flex-col bg-white/80 dark:bg-slate-900/30 ${
                mobileView === 'editor' ? 'hidden sm:flex' : 'flex'
              }`}
            >
              <div className="px-3 py-2 border-b border-black/[0.08] dark:border-white/10 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center justify-between">
                <span>Notes ({filteredNotes.length})</span>
                {activeFilter !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setActiveFilter('all')}
                    className="text-[10px] text-blue-600 dark:text-blue-400 hover:underline capitalize"
                  >
                    Clear filter
                  </button>
                )}
              </div>
              <NotesGrid
                notes={filteredNotes}
                selectedNoteId={selectedNoteId}
                onSelectNote={(id) => {
                  setSelectedNoteId(id);
                  setMobileView('editor');
                }}
                viewMode={viewMode}
                className="flex-1"
              />
            </div>

            <div
              className={`flex-1 min-w-0 flex flex-col bg-slate-50/80 dark:bg-slate-900/50 ${
                mobileView === 'list' ? 'hidden sm:flex' : 'flex'
              }`}
            >
              <NotesEditor
                note={selectedNote}
                onUpdate={updateNote}
                onDelete={deleteNote}
                onDuplicate={duplicateNote}
                onPin={togglePinNote}
                className="flex-1"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="macOS Notes Application"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        className="fixed inset-0 z-modal flex items-center justify-center p-2 sm:p-6 bg-black/60 backdrop-blur-md select-none"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className={`flex flex-col w-full max-w-[940px] h-[660px] max-h-[92vh] rounded-[24px] border border-white/20 bg-slate-950/92 text-white shadow-2xl shadow-black/85 backdrop-blur-3xl ring-1 ring-white/10 overflow-hidden ${className}`}
        >
          {/* 1. macOS Window Chrome Title Bar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-slate-900/60 px-4 py-3 select-none">
            {/* Traffic Lights */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Notes Window"
                className="group flex h-3 w-3 items-center justify-center rounded-full bg-rose-500 hover:bg-rose-600 transition-colors cursor-pointer"
              >
                <X className="h-2 w-2 text-rose-950 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <div className="h-3 w-3 rounded-full bg-amber-500/80 opacity-70" />
              <div className="h-3 w-3 rounded-full bg-emerald-500/80 opacity-70" />
            </div>

            {/* Window Title */}
            <div className="flex items-center gap-2">
              {/* Mobile Back Button when in Editor */}
              {mobileView === 'editor' && (
                <button
                  type="button"
                  onClick={() => setMobileView('list')}
                  className="sm:hidden flex items-center text-xs text-blue-400 mr-1"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Notes</span>
                </button>
              )}
              <div className="flex h-5 w-5 items-center justify-center rounded-md bg-amber-500/20 text-amber-400 ring-1 ring-amber-500/30">
                <NoteIcon className="h-3.5 w-3.5" />
              </div>
              <span className="text-xs font-semibold text-white tracking-tight">
                Notes
              </span>
            </div>

            {/* Close Action */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="rounded-lg p-1 text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* 2. Top Toolbar */}
          <NoteToolbar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onCreateNote={() => {
              const newNote = createNote();
              setSelectedNoteId(newNote.id);
              setMobileView('editor');
            }}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            sortOption={sortOption}
            onSortChange={setSortOption}
            totalNotes={filteredNotes.length}
          />

          {/* 3. Split-Pane Body: Sidebar + Main Content (Grid / Editor) */}
          <div className="flex flex-1 min-h-0 overflow-hidden">
            {/* Sidebar (Desktop only) */}
            <NotesSidebar
              activeFilter={activeFilter}
              onSelectFilter={setActiveFilter}
              notes={notes}
              className="hidden md:flex"
            />

            {/* Main Area: Split between Notes List and Note Editor on large screens */}
            <div className="flex-1 flex min-w-0 overflow-hidden">
              {/* Left Column: Notes Grid / List */}
              <div
                className={`w-full sm:w-[320px] md:w-[360px] shrink-0 border-r border-white/10 flex flex-col bg-slate-900/30 ${
                  mobileView === 'editor' ? 'hidden sm:flex' : 'flex'
                }`}
              >
                <div className="px-3 py-2 border-b border-white/10 text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                  <span>Notes ({filteredNotes.length})</span>
                  {activeFilter !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setActiveFilter('all')}
                      className="text-[10px] text-blue-400 hover:underline capitalize"
                    >
                      Clear filter
                    </button>
                  )}
                </div>
                <NotesGrid
                  notes={filteredNotes}
                  selectedNoteId={selectedNoteId}
                  onSelectNote={(id) => {
                    setSelectedNoteId(id);
                    setMobileView('editor');
                  }}
                  viewMode={viewMode}
                  className="flex-1"
                />
              </div>

              {/* Right Column: Active Note Editor */}
              <div
                className={`flex-1 min-w-0 flex flex-col bg-slate-900/50 ${
                  mobileView === 'list' ? 'hidden sm:flex' : 'flex'
                }`}
              >
                <NotesEditor
                  note={selectedNote}
                  onUpdate={updateNote}
                  onDelete={deleteNote}
                  onDuplicate={duplicateNote}
                  onPin={togglePinNote}
                  className="flex-1"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default NotesWindow;
