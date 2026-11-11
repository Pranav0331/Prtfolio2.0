import type { StickyNoteItem, NoteColor, NoteColorConfig } from '../types/notes.types';

export const NOTES_STORAGE_KEY = 'pranav_portfolio_notes_v1';

export const NOTE_COLORS: Record<NoteColor, NoteColorConfig> = {
  yellow: {
    id: 'yellow',
    name: 'Canary Yellow',
    bgClass: 'bg-amber-100/95 dark:bg-amber-950/90 text-amber-950 dark:text-amber-100',
    headerBgClass: 'bg-amber-200/80 dark:bg-amber-900/80 border-b border-amber-300/60 dark:border-amber-700/50',
    borderClass: 'border-amber-300/80 dark:border-amber-700/60',
    accentClass: 'text-amber-700 dark:text-amber-300',
    shadowColor: 'rgba(245, 158, 11, 0.15)',
    hex: '#fef08a',
  },
  pink: {
    id: 'pink',
    name: 'Pastel Rose',
    bgClass: 'bg-rose-100/95 dark:bg-rose-950/90 text-rose-950 dark:text-rose-100',
    headerBgClass: 'bg-rose-200/80 dark:bg-rose-900/80 border-b border-rose-300/60 dark:border-rose-700/50',
    borderClass: 'border-rose-300/80 dark:border-rose-700/60',
    accentClass: 'text-rose-700 dark:text-rose-300',
    shadowColor: 'rgba(244, 63, 94, 0.15)',
    hex: '#fbcfe8',
  },
  blue: {
    id: 'blue',
    name: 'Sky Blue',
    bgClass: 'bg-sky-100/95 dark:bg-sky-950/90 text-sky-950 dark:text-sky-100',
    headerBgClass: 'bg-sky-200/80 dark:bg-sky-900/80 border-b border-sky-300/60 dark:border-sky-700/50',
    borderClass: 'border-sky-300/80 dark:border-sky-700/60',
    accentClass: 'text-sky-700 dark:text-sky-300',
    shadowColor: 'rgba(14, 165, 233, 0.15)',
    hex: '#bae6fd',
  },
  purple: {
    id: 'purple',
    name: 'Lavender Mist',
    bgClass: 'bg-purple-100/95 dark:bg-purple-950/90 text-purple-950 dark:text-purple-100',
    headerBgClass: 'bg-purple-200/80 dark:bg-purple-900/80 border-b border-purple-300/60 dark:border-purple-700/50',
    borderClass: 'border-purple-300/80 dark:border-purple-700/60',
    accentClass: 'text-purple-700 dark:text-purple-300',
    shadowColor: 'rgba(168, 85, 247, 0.15)',
    hex: '#e9d5ff',
  },
  green: {
    id: 'green',
    name: 'Mint Meadow',
    bgClass: 'bg-emerald-100/95 dark:bg-emerald-950/90 text-emerald-950 dark:text-emerald-100',
    headerBgClass: 'bg-emerald-200/80 dark:bg-emerald-900/80 border-b border-emerald-300/60 dark:border-emerald-700/50',
    borderClass: 'border-emerald-300/80 dark:border-emerald-700/60',
    accentClass: 'text-emerald-700 dark:text-emerald-300',
    shadowColor: 'rgba(16, 185, 129, 0.15)',
    hex: '#bbf7d0',
  },
};

export const DEFAULT_SEED_NOTES: StickyNoteItem[] = [
  {
    id: 'seed-welcome-note',
    title: '👋 Welcome to macOS Portfolio',
    content:
      'Thanks for checking out my desktop environment! You can freely drag sticky notes around the canvas, create custom notes, pick pastel colors, or open the full Notes app from the toolbar.',
    color: 'yellow',
    position: { x: 1150, y: 30 },
    isPinned: true,
    zIndex: 10,
    createdAt: 1731300000000,
    updatedAt: 1731300000000,
  },
  {
    id: 'seed-skills-note',
    title: '⚡ Key Focus Areas',
    content:
      '• Full Stack: React, TypeScript, Node.js, Express, MongoDB\n• Cloud & AI: Microservices, NLP, Convex, REST APIs\n• UI/UX: Apple macOS design system, Framer Motion animations',
    color: 'blue',
    position: { x: 1150, y: 310 },
    isPinned: false,
    zIndex: 11,
    createdAt: 1731301000000,
    updatedAt: 1731301000000,
  },
];

export const loadStoredNotes = (): StickyNoteItem[] => {
  if (typeof window === 'undefined') return DEFAULT_SEED_NOTES;

  try {
    const raw = localStorage.getItem(NOTES_STORAGE_KEY);
    if (!raw) return DEFAULT_SEED_NOTES;

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return DEFAULT_SEED_NOTES;
    }

    // Validate each note has required fields
    const validNotes: StickyNoteItem[] = parsed.filter(
      (n: any): n is StickyNoteItem =>
        typeof n === 'object' &&
        n !== null &&
        typeof n.id === 'string' &&
        typeof n.title === 'string' &&
        typeof n.content === 'string' &&
        ['yellow', 'pink', 'blue', 'purple', 'green'].includes(n.color) &&
        typeof n.position === 'object' &&
        typeof n.position.x === 'number' &&
        typeof n.position.y === 'number'
    );

    return validNotes.length > 0 ? validNotes : DEFAULT_SEED_NOTES;
  } catch (err) {
    console.warn('Failed to parse stored notes from localStorage:', err);
    return DEFAULT_SEED_NOTES;
  }
};

export const saveStoredNotes = (notes: StickyNoteItem[]): void => {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
  } catch (err) {
    console.error('Failed to save notes to localStorage:', err);
  }
};
