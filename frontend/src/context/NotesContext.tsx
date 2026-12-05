import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  type ReactNode,
} from 'react';
import {
  loadStoredNotes,
  saveStoredNotes,
  clampNotePosition,
  getResponsiveSeedPosition,
} from '../services/notesStorage';
import type {
  StickyNoteItem,
  NoteColor,
  NotesFilterOption,
  NotesSortOption,
  NotesViewMode,
} from '../types/notes.types';

const COLOR_ROTATION: NoteColor[] = ['yellow', 'pink', 'blue', 'purple', 'green'];

export interface NotesContextValue {
  notes: StickyNoteItem[];
  filteredNotes: StickyNoteItem[];
  selectedNote: StickyNoteItem | null;
  selectedNoteId: string | null;
  activeFilter: NotesFilterOption;
  searchQuery: string;
  sortOption: NotesSortOption;
  viewMode: NotesViewMode;
  setSelectedNoteId: React.Dispatch<React.SetStateAction<string | null>>;
  setActiveFilter: React.Dispatch<React.SetStateAction<NotesFilterOption>>;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  setSortOption: React.Dispatch<React.SetStateAction<NotesSortOption>>;
  setViewMode: React.Dispatch<React.SetStateAction<NotesViewMode>>;
  createNote: (initialData?: Partial<StickyNoteItem>) => StickyNoteItem;
  updateNote: (id: string, updates: Partial<Omit<StickyNoteItem, 'id'>>) => void;
  deleteNote: (id: string) => void;
  duplicateNote: (id: string) => void;
  togglePinNote: (id: string) => void;
  bringToFront: (id: string) => void;
}

const NotesContext = createContext<NotesContextValue | null>(null);

export const NotesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [notes, setNotes] = useState<StickyNoteItem[]>(() => loadStoredNotes());
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(() => {
    const stored = loadStoredNotes();
    return stored[0]?.id || null;
  });
  const [activeFilter, setActiveFilter] = useState<NotesFilterOption>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortOption, setSortOption] = useState<NotesSortOption>('updated');
  const [viewMode, setViewMode] = useState<NotesViewMode>('grid');

  // Auto-save to localStorage whenever notes change (single source of truth)
  useEffect(() => {
    saveStoredNotes(notes);
  }, [notes]);

  // Keep floating notes within viewport bounds when browser window resizes
  useEffect(() => {
    let resizeTimeout: ReturnType<typeof setTimeout> | null = null;

    const handleResize = () => {
      if (resizeTimeout) clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        setNotes((prevNotes) => {
          let changed = false;
          const nextNotes = prevNotes.map((note, idx) => {
            // Re-position untouched default seed notes cleanly when switching desktop breakpoints
            if (
              (note.id === 'seed-welcome-note' && note.updatedAt === 1731300000000) ||
              (note.id === 'seed-skills-note' && note.updatedAt === 1731301000000)
            ) {
              const targetPos = getResponsiveSeedPosition(note.id === 'seed-welcome-note' ? 0 : 1);
              if (targetPos.x !== note.position.x || targetPos.y !== note.position.y) {
                changed = true;
                return { ...note, position: targetPos };
              }
              return note;
            }

            const clamped = clampNotePosition(note.position.x, note.position.y);
            if (clamped.x !== note.position.x || clamped.y !== note.position.y) {
              changed = true;
              return { ...note, position: clamped };
            }
            void idx;
            return note;
          });
          return changed ? nextNotes : prevNotes;
        });
      }, 150);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      if (resizeTimeout) clearTimeout(resizeTimeout);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Bring selected note to front
  const bringToFront = useCallback((id: string) => {
    setNotes((prevNotes) => {
      const maxZ = prevNotes.reduce((max, n) => Math.max(max, n.zIndex || 10), 10);
      return prevNotes.map((note) =>
        note.id === id ? { ...note, zIndex: maxZ + 1 } : note
      );
    });
    setSelectedNoteId(id);
  }, []);

  // Create a new note
  const createNote = useCallback(
    (initialData?: Partial<StickyNoteItem>): StickyNoteItem => {
      const now = Date.now();
      let createdNote: StickyNoteItem | null = null;

      setNotes((prev) => {
        const colorIndex = prev.length % COLOR_ROTATION.length;
        const defaultColor = COLOR_ROTATION[colorIndex] ?? 'yellow';
        const maxZ = prev.reduce((max, n) => Math.max(max, n.zIndex || 10), 10);
        const offset = (prev.length % 5) * 28;
        const basePos = getResponsiveSeedPosition(0);

        const pos = initialData?.position
          ? clampNotePosition(initialData.position.x, initialData.position.y)
          : clampNotePosition(basePos.x + offset, Math.min(280, 40 + offset));

        const newNote: StickyNoteItem = {
          id: `note-${now}-${Math.random().toString(36).substring(2, 6)}`,
          title: initialData?.title || 'New Note',
          content: initialData?.content || '',
          color: initialData?.color || defaultColor,
          position: pos,
          isPinned: initialData?.isPinned || false,
          zIndex: maxZ + 1,
          createdAt: now,
          updatedAt: now,
        };

        createdNote = newNote;
        return [newNote, ...prev];
      });

      // Fallback return value if synchronous caller reads before React state flush
      if (!createdNote) {
        createdNote = {
          id: `note-${now}`,
          title: initialData?.title || 'New Note',
          content: initialData?.content || '',
          color: initialData?.color || 'yellow',
          position: clampNotePosition(640, 60),
          isPinned: initialData?.isPinned || false,
          zIndex: 20,
          createdAt: now,
          updatedAt: now,
        };
      }

      setSelectedNoteId(createdNote.id);
      return createdNote;
    },
    []
  );

  // Update existing note
  const updateNote = useCallback(
    (id: string, updates: Partial<Omit<StickyNoteItem, 'id'>>) => {
      setNotes((prevNotes) =>
        prevNotes.map((note) =>
          note.id === id
            ? {
                ...note,
                ...updates,
                updatedAt: Date.now(),
              }
            : note
        )
      );
    },
    []
  );

  // Delete note
  const deleteNote = useCallback((id: string) => {
    setNotes((prevNotes) => prevNotes.filter((n) => n.id !== id));
    setSelectedNoteId((prevSelected) => (prevSelected === id ? null : prevSelected));
  }, []);

  // Duplicate note
  const duplicateNote = useCallback((id: string) => {
    setNotes((prev) => {
      const source = prev.find((n) => n.id === id);
      if (!source) return prev;

      const now = Date.now();
      const maxZ = prev.reduce((max, n) => Math.max(max, n.zIndex || 10), 10);
      const pos = clampNotePosition(source.position.x + 24, source.position.y + 24);

      const duplicated: StickyNoteItem = {
        ...source,
        id: `note-${now}-${Math.random().toString(36).substring(2, 6)}`,
        title: `${source.title} (Copy)`,
        position: pos,
        zIndex: maxZ + 1,
        createdAt: now,
        updatedAt: now,
      };

      setSelectedNoteId(duplicated.id);
      return [duplicated, ...prev];
    });
  }, []);

  // Toggle pin
  const togglePinNote = useCallback((id: string) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === id ? { ...note, isPinned: !note.isPinned, updatedAt: Date.now() } : note
      )
    );
  }, []);

  // Search & Filtered Notes Pipeline
  const filteredNotes = useMemo(() => {
    return notes
      .filter((note) => {
        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase();
          const matchesTitle = note.title.toLowerCase().includes(query);
          const matchesContent = note.content.toLowerCase().includes(query);
          if (!matchesTitle && !matchesContent) return false;
        }

        if (activeFilter === 'all') return true;
        if (activeFilter === 'pinned') return note.isPinned;
        if (activeFilter === 'recent') {
          const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
          return note.updatedAt >= sevenDaysAgo;
        }
        return note.color === activeFilter;
      })
      .sort((a, b) => {
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;

        if (sortOption === 'updated') return b.updatedAt - a.updatedAt;
        if (sortOption === 'created') return b.createdAt - a.createdAt;
        if (sortOption === 'title') return a.title.localeCompare(b.title);
        return 0;
      });
  }, [notes, searchQuery, activeFilter, sortOption]);

  const selectedNote = useMemo(() => {
    return notes.find((n) => n.id === selectedNoteId) || notes[0] || null;
  }, [notes, selectedNoteId]);

  const value = useMemo<NotesContextValue>(
    () => ({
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
      bringToFront,
    }),
    [
      notes,
      filteredNotes,
      selectedNote,
      selectedNoteId,
      activeFilter,
      searchQuery,
      sortOption,
      viewMode,
      createNote,
      updateNote,
      deleteNote,
      duplicateNote,
      togglePinNote,
      bringToFront,
    ]
  );

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>;
};

export const useNotesContext = (): NotesContextValue => {
  const ctx = useContext(NotesContext);
  if (!ctx) {
    throw new Error('useNotesContext must be used within a NotesProvider');
  }
  return ctx;
};
