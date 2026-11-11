import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  loadStoredNotes,
  saveStoredNotes,
} from '../services/notesStorage';
import type {
  StickyNoteItem,
  NoteColor,
  NotesFilterOption,
  NotesSortOption,
  NotesViewMode,
} from '../types/notes.types';

const COLOR_ROTATION: NoteColor[] = ['yellow', 'pink', 'blue', 'purple', 'green'];

export const useStickyNotes = () => {
  const [notes, setNotes] = useState<StickyNoteItem[]>(() => loadStoredNotes());
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(() => {
    const stored = loadStoredNotes();
    return stored[0]?.id || null;
  });
  const [activeFilter, setActiveFilter] = useState<NotesFilterOption>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortOption, setSortOption] = useState<NotesSortOption>('updated');
  const [viewMode, setViewMode] = useState<NotesViewMode>('grid');

  // Auto-save to localStorage whenever notes change
  useEffect(() => {
    saveStoredNotes(notes);
  }, [notes]);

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
      const colorIndex = notes.length % COLOR_ROTATION.length;
      const defaultColor = COLOR_ROTATION[colorIndex] ?? 'yellow';
      const maxZ = notes.reduce((max, n) => Math.max(max, n.zIndex || 10), 10);

      // Stagger new position slightly
      const offset = (notes.length % 5) * 24;

      const newNote: StickyNoteItem = {
        id: `note-${now}-${Math.random().toString(36).substring(2, 6)}`,
        title: initialData?.title || 'New Note',
        content: initialData?.content || '',
        color: initialData?.color || defaultColor,
        position: initialData?.position || {
          x: 24 + offset,
          y: 20 + offset,
        },
        isPinned: initialData?.isPinned || false,
        zIndex: maxZ + 1,
        createdAt: now,
        updatedAt: now,
      };

      setNotes((prev) => [newNote, ...prev]);
      setSelectedNoteId(newNote.id);
      return newNote;
    },
    [notes]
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
    setNotes((prevNotes) => {
      const filtered = prevNotes.filter((n) => n.id !== id);
      return filtered;
    });
    setSelectedNoteId((prevSelected) => {
      if (prevSelected === id) {
        return null;
      }
      return prevSelected;
    });
  }, []);

  // Duplicate note
  const duplicateNote = useCallback(
    (id: string) => {
      const source = notes.find((n) => n.id === id);
      if (!source) return;

      const now = Date.now();
      const maxZ = notes.reduce((max, n) => Math.max(max, n.zIndex || 10), 10);

      const duplicated: StickyNoteItem = {
        ...source,
        id: `note-${now}-${Math.random().toString(36).substring(2, 6)}`,
        title: `${source.title} (Copy)`,
        position: {
          x: source.position.x + 20,
          y: source.position.y + 20,
        },
        zIndex: maxZ + 1,
        createdAt: now,
        updatedAt: now,
      };

      setNotes((prev) => [duplicated, ...prev]);
      setSelectedNoteId(duplicated.id);
    },
    [notes]
  );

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
        // 1. Text Search Filter
        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase();
          const matchesTitle = note.title.toLowerCase().includes(query);
          const matchesContent = note.content.toLowerCase().includes(query);
          if (!matchesTitle && !matchesContent) return false;
        }

        // 2. Category / Filter Option
        if (activeFilter === 'all') return true;
        if (activeFilter === 'pinned') return note.isPinned;
        if (activeFilter === 'recent') {
          const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
          return note.updatedAt >= sevenDaysAgo;
        }
        // Color filter
        return note.color === activeFilter;
      })
      .sort((a, b) => {
        // Pinned notes bubble to top
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;

        if (sortOption === 'updated') {
          return b.updatedAt - a.updatedAt;
        }
        if (sortOption === 'created') {
          return b.createdAt - a.createdAt;
        }
        if (sortOption === 'title') {
          return a.title.localeCompare(b.title);
        }
        return 0;
      });
  }, [notes, searchQuery, activeFilter, sortOption]);

  const selectedNote = useMemo(() => {
    return notes.find((n) => n.id === selectedNoteId) || notes[0] || null;
  }, [notes, selectedNoteId]);

  return {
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
  };
};

export default useStickyNotes;
