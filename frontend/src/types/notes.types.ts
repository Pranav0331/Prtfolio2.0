export type NoteColor = 'yellow' | 'pink' | 'blue' | 'purple' | 'green';

export interface NoteColorConfig {
  id: NoteColor;
  name: string;
  bgClass: string;
  headerBgClass: string;
  borderClass: string;
  accentClass: string;
  shadowColor: string;
  hex: string;
}

export interface StickyNoteItem {
  id: string;
  title: string;
  content: string;
  color: NoteColor;
  position: {
    x: number;
    y: number;
  };
  isPinned: boolean;
  zIndex: number;
  createdAt: number;
  updatedAt: number;
}

export type NotesSortOption = 'updated' | 'created' | 'title';
export type NotesFilterOption = 'all' | 'pinned' | 'recent' | NoteColor;
export type NotesViewMode = 'grid' | 'list';

export interface StickyNotesState {
  notes: StickyNoteItem[];
  selectedNoteId: string | null;
  activeFilter: NotesFilterOption;
  searchQuery: string;
  sortOption: NotesSortOption;
  viewMode: NotesViewMode;
}

export interface StickyNoteProps {
  note: StickyNoteItem;
  isSelected?: boolean;
  isFloating?: boolean;
  onSelect: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Omit<StickyNoteItem, 'id'>>) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
  onPin: (id: string) => void;
  boundsRef?: React.RefObject<HTMLDivElement | null>;
  className?: string;
}

export interface NotesWidgetProps {
  onOpenNotesWindow: () => void;
  onCreateNote: () => void;
  className?: string;
}

export interface NotesWindowProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
  embedded?: boolean;
}

export interface ColorPickerProps {
  selectedColor: NoteColor;
  onSelectColor: (color: NoteColor) => void;
  className?: string;
}
