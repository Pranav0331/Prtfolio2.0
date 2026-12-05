import type { StickyNoteItem, NoteColor, NoteColorConfig } from '../types/notes.types';

export const NOTES_STORAGE_KEY = 'pranav_portfolio_notes_v1';

export const NOTE_WIDTH = 290;
export const NOTE_ESTIMATED_HEIGHT = 250;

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

/**
 * Clamps a floating note's position within the safe inner desktop canvas bounds.
 */
export const clampNotePosition = (
  x: number,
  y: number,
  viewportWidth?: number,
  viewportHeight?: number
): { x: number; y: number } => {
  const vpW = viewportWidth ?? (typeof window !== 'undefined' ? window.innerWidth : 1440);
  const vpH = viewportHeight ?? (typeof window !== 'undefined' ? window.innerHeight : 900);

  // Account for DesktopCanvas outer padding (20px * 2) + inner padding (8px * 2) + menu/dock heights (~140px)
  const canvasW = Math.max(320, vpW - 56);
  const canvasH = Math.max(320, vpH - 140);

  const minX = 8;
  const minY = 8;
  const maxX = Math.max(minX, canvasW - NOTE_WIDTH - 8);
  const maxY = Math.max(minY, canvasH - NOTE_ESTIMATED_HEIGHT - 8);

  return {
    x: Math.round(Math.max(minX, Math.min(x, maxX))),
    y: Math.round(Math.max(minY, Math.min(y, maxY))),
  };
};

/**
 * Computes non-overlapping, viewport-safe coordinates for the initial seed notes.
 * Row 1 widgets extend to ~1185px horizontally; AI & Music end around y=215px while Row 2 starts around y=515px.
 */
export const getResponsiveSeedPosition = (
  index: number,
  viewportWidth?: number,
  viewportHeight?: number
): { x: number; y: number } => {
  const vpW = viewportWidth ?? (typeof window !== 'undefined' ? window.innerWidth : 1440);
  const vpH = viewportHeight ?? (typeof window !== 'undefined' ? window.innerHeight : 900);

  // Wide desktops (>= 1540px, e.g. 1920x1080): place cleanly in right sidebar column past x=1225 (zero overlap with MusicWidget)
  if (vpW >= 1540) {
    const rightColX = Math.min(vpW - 56 - NOTE_WIDTH - 16, 1230);
    return clampNotePosition(
      rightColX,
      index === 0 ? 16 : 292,
      vpW,
      vpH
    );
  }

  // Standard XL laptops (1280px - 1539px, e.g. 1366x768 & 1440x900):
  // Place in the open space below AI Lab & Music Widget (x=615..1180, y=236) side-by-side
  const firstNoteX = 616;
  const secondNoteX = Math.min(vpW - 56 - NOTE_WIDTH - 8, 924);
  return clampNotePosition(
    index === 0 ? firstNoteX : secondNoteX,
    236,
    vpW,
    vpH
  );
};

export const getDefaultSeedNotes = (): StickyNoteItem[] => [
  {
    id: 'seed-welcome-note',
    title: '👋 Welcome to macOS Portfolio',
    content:
      'Thanks for checking out my desktop environment! You can freely drag sticky notes around the canvas, create custom notes, pick pastel colors, or open the full Notes app from the toolbar.',
    color: 'yellow',
    position: getResponsiveSeedPosition(0),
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
    position: getResponsiveSeedPosition(1),
    isPinned: false,
    zIndex: 11,
    createdAt: 1731301000000,
    updatedAt: 1731301000000,
  },
];

export const DEFAULT_SEED_NOTES: StickyNoteItem[] = getDefaultSeedNotes();

export const loadStoredNotes = (): StickyNoteItem[] => {
  if (typeof window === 'undefined') return getDefaultSeedNotes();

  try {
    const raw = localStorage.getItem(NOTES_STORAGE_KEY);
    if (!raw) return getDefaultSeedNotes();

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return getDefaultSeedNotes();
    }

    // Validate and safely normalize each stored note without deleting user data
    const validNotes: StickyNoteItem[] = parsed
      .filter(
        (n: unknown): n is StickyNoteItem =>
          typeof n === 'object' &&
          n !== null &&
          typeof (n as StickyNoteItem).id === 'string' &&
          typeof (n as StickyNoteItem).title === 'string' &&
          typeof (n as StickyNoteItem).content === 'string' &&
          ['yellow', 'pink', 'blue', 'purple', 'green'].includes((n as StickyNoteItem).color) &&
          typeof (n as StickyNoteItem).position === 'object' &&
          typeof (n as StickyNoteItem).position.x === 'number' &&
          typeof (n as StickyNoteItem).position.y === 'number'
      )
      .map((n) => {
        // Migrate legacy hardcoded x:1150 untouched seed notes onto responsive coordinates
        if (
          n.id === 'seed-welcome-note' &&
          n.position.x === 1150 &&
          n.position.y === 30 &&
          n.updatedAt === 1731300000000
        ) {
          return { ...n, position: getResponsiveSeedPosition(0) };
        }
        if (
          n.id === 'seed-skills-note' &&
          n.position.x === 1150 &&
          n.position.y === 310 &&
          n.updatedAt === 1731301000000
        ) {
          return { ...n, position: getResponsiveSeedPosition(1) };
        }

        // Clamp any out-of-viewport note back inside safe desktop canvas bounds
        return {
          ...n,
          position: clampNotePosition(n.position.x, n.position.y),
        };
      });

    return validNotes.length > 0 ? validNotes : getDefaultSeedNotes();
  } catch (err) {
    console.warn('Failed to parse stored notes from localStorage:', err);
    return getDefaultSeedNotes();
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
