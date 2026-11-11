import React, { useRef, useState, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  GripHorizontal,
  Pin,
  Trash2,
  Copy,
  Clock,
} from 'lucide-react';
import { NOTE_COLORS } from '../../services/notesStorage';
import { ColorPicker } from './ColorPicker';
import type { StickyNoteProps } from '../../types/notes.types';

const formatDate = (timestamp: number): string => {
  const date = new Date(timestamp);
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const StickyNote: React.FC<StickyNoteProps> = ({
  note,
  isSelected = false,
  isFloating = false,
  onSelect,
  onUpdate,
  onDelete,
  onDuplicate,
  onPin,
  className = '',
}) => {
  const noteRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLButtonElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const shouldReduceMotion = useReducedMotion();

  const colorConfig = NOTE_COLORS[note.color] ?? NOTE_COLORS.yellow;

  // Clamping helper to keep note within desktop boundaries
  const clampPosition = useCallback((x: number, y: number) => {
    // Menu bar height ~42px, dock ~80px padding
    const minX = 8;
    const minY = 8;
    const maxX = typeof window !== 'undefined' ? Math.max(minX, window.innerWidth - 300) : 800;
    const maxY = typeof window !== 'undefined' ? Math.max(minY, window.innerHeight - 320) : 600;

    return {
      x: Math.max(minX, Math.min(x, maxX)),
      y: Math.max(minY, Math.min(y, maxY)),
    };
  }, []);

  // Pointer drag implementation conforming to modern-web-guidance 'drag'
  const dragStartRef = useRef<{ startX: number; startY: number; posX: number; posY: number } | null>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return; // Only primary button
    onSelect(note.id);

    dragStartRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      posX: note.position.x,
      posY: note.position.y,
    };

    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDragging || !dragStartRef.current) return;

    const deltaX = e.clientX - dragStartRef.current.startX;
    const deltaY = e.clientY - dragStartRef.current.startY;

    const newPos = clampPosition(
      dragStartRef.current.posX + deltaX,
      dragStartRef.current.posY + deltaY
    );

    onUpdate(note.id, { position: newPos });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    dragStartRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignored
    }
  };

  // Keyboard navigation for accessibility conforming to modern-web-guidance 'drag'
  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const step = e.shiftKey ? 30 : 15;
    let newX = note.position.x;
    let newY = note.position.y;
    let handled = false;

    if (e.key === 'ArrowRight') {
      newX += step;
      handled = true;
    } else if (e.key === 'ArrowLeft') {
      newX -= step;
      handled = true;
    } else if (e.key === 'ArrowDown') {
      newY += step;
      handled = true;
    } else if (e.key === 'ArrowUp') {
      newY -= step;
      handled = true;
    }

    if (handled) {
      e.preventDefault();
      const clamped = clampPosition(newX, newY);
      onUpdate(note.id, { position: clamped });
      setAnnouncement(`Note moved to position ${Math.round(clamped.x)}, ${Math.round(clamped.y)}`);
    }
  };

  return (
    <motion.div
      ref={noteRef}
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      onPointerDown={() => onSelect(note.id)}
      style={{
        zIndex: note.isPinned ? note.zIndex + 20 : note.zIndex,
        ...(isFloating
          ? {
              position: 'absolute',
              left: `${note.position.x}px`,
              top: `${note.position.y}px`,
            }
          : {}),
      }}
      className={`group relative flex flex-col w-[270px] sm:w-[290px] rounded-[18px] border shadow-xl backdrop-blur-xl transition-shadow select-none overflow-hidden ${
        colorConfig.bgClass
      } ${colorConfig.borderClass} ${
        isSelected
          ? 'ring-2 ring-blue-500/80 shadow-2xl'
          : 'hover:shadow-2xl'
      } ${className}`}
      aria-label={`Sticky Note: ${note.title || 'Untitled'}`}
    >
      {/* Screen Reader Live Announcement Region */}
      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>

      {/* 1. Header & Dedicated Drag Handle */}
      <div
        className={`flex items-center justify-between px-2.5 py-2 select-none ${colorConfig.headerBgClass}`}
      >
        {/* Dedicated Grab Handle Button for Pointer & Keyboard Drag */}
        <button
          ref={handleRef}
          type="button"
          aria-label="Note drag handle. Use arrow keys to reposition."
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          className={`flex items-center gap-1 px-1.5 py-0.5 rounded-md text-slate-700 dark:text-slate-200 hover:bg-black/10 dark:hover:bg-white/10 transition-colors cursor-grab active:cursor-grabbing touch-none ${
            isDragging ? 'cursor-grabbing' : ''
          }`}
          style={{
            userSelect: 'none',
            WebkitUserSelect: 'none',
          }}
        >
          <GripHorizontal className="h-4 w-4 opacity-70" />
          <span className="text-[10px] font-bold uppercase tracking-wider opacity-60">
            Note
          </span>
        </button>

        {/* Action Controls: Pin, Color, Duplicate, Delete */}
        <div className="flex items-center gap-0.5">
          {/* Pin Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPin(note.id);
            }}
            aria-label={note.isPinned ? 'Unpin note' : 'Pin note'}
            className={`p-1 rounded-md transition-colors cursor-pointer ${
              note.isPinned
                ? 'text-blue-600 dark:text-blue-400 bg-blue-500/20'
                : 'text-slate-600 dark:text-slate-300 hover:bg-black/10 dark:hover:bg-white/10'
            }`}
          >
            <Pin className={`h-3.5 w-3.5 ${note.isPinned ? 'fill-current' : ''}`} />
          </button>

          {/* Color Picker Toggle */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowColorPicker((prev) => !prev);
            }}
            aria-label="Change note color"
            className="p-1 rounded-md text-slate-600 dark:text-slate-300 hover:bg-black/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <span
              className="inline-block h-3.5 w-3.5 rounded-full ring-1 ring-black/20"
              style={{ backgroundColor: colorConfig.hex }}
            />
          </button>

          {/* Duplicate Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDuplicate(note.id);
            }}
            aria-label="Duplicate note"
            className="p-1 rounded-md text-slate-600 dark:text-slate-300 hover:bg-black/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Copy className="h-3.5 w-3.5" />
          </button>

          {/* Delete Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(note.id);
            }}
            aria-label="Delete note"
            className="p-1 rounded-md text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Popover Color Picker (when open) */}
      {showColorPicker && (
        <div className="px-3 py-1.5 border-b border-black/10 dark:border-white/10 flex justify-center bg-black/5 dark:bg-white/5">
          <ColorPicker
            selectedColor={note.color}
            onSelectColor={(col) => {
              onUpdate(note.id, { color: col });
              setShowColorPicker(false);
            }}
          />
        </div>
      )}

      {/* 2. Note Body: Title + Content */}
      <div className="flex flex-col p-3 space-y-2 select-text">
        {/* Editable Title */}
        <input
          type="text"
          value={note.title}
          onChange={(e) => onUpdate(note.id, { title: e.target.value })}
          placeholder="Note title..."
          className="w-full bg-transparent font-bold text-sm text-slate-900 dark:text-white placeholder:text-slate-400/80 outline-hidden border-b border-transparent focus:border-black/20 dark:focus:border-white/20 transition-colors pb-0.5"
        />

        {/* Editable Content */}
        <textarea
          value={note.content}
          onChange={(e) => onUpdate(note.id, { content: e.target.value })}
          placeholder="Write your note here..."
          rows={4}
          className="w-full bg-transparent text-xs leading-relaxed text-slate-800 dark:text-slate-100 placeholder:text-slate-400/80 outline-hidden resize-none overflow-y-auto max-h-[180px] [scrollbar-width:thin]"
        />
      </div>

      {/* 3. Footer: Timestamp */}
      <div className="flex items-center justify-between px-3 py-1.5 border-t border-black/[0.06] dark:border-white/[0.08] text-[10px] text-slate-500 dark:text-slate-400 font-mono">
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3 opacity-60" />
          <span>{formatDate(note.updatedAt)}</span>
        </span>
        {note.isPinned && (
          <span className="font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider text-[9px]">
            Pinned
          </span>
        )}
      </div>
    </motion.div>
  );
};

export default StickyNote;
