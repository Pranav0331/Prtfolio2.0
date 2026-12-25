import React from 'react';
import { NOTE_COLORS } from '../../services/notesStorage';
import type { ColorPickerProps, NoteColor } from '../../types/notes.types';

const COLORS: NoteColor[] = ['yellow', 'pink', 'blue', 'purple', 'green'];

export const ColorPicker: React.FC<ColorPickerProps> = ({
  selectedColor,
  onSelectColor,
  className = '',
}) => {
  return (
    <div
      role="radiogroup"
      aria-label="Note Color Palette"
      className={`flex items-center gap-1.5 p-1 rounded-full bg-black/10 dark:bg-white/10 backdrop-blur-md select-none ${className}`}
    >
      {COLORS.map((color) => {
        const config = NOTE_COLORS[color];
        const isSelected = selectedColor === color;

        return (
          <button
            key={color}
            type="button"
            role="radio"
            aria-checked={isSelected}
            aria-label={`${config.name} color`}
            onClick={() => onSelectColor(color)}
            className={`h-4.5 w-4.5 rounded-full transition-transform cursor-pointer relative flex items-center justify-center ${
              isSelected ? 'scale-120 ring-2 ring-slate-800 dark:ring-[#F5F5F5] ring-offset-1' : 'hover:scale-110 opacity-80 hover:opacity-100'
            }`}
            style={{ backgroundColor: config.hex }}
          >
            {isSelected && (
              <span className="h-1.5 w-1.5 rounded-full bg-slate-900/70" />
            )}
          </button>
        );
      })}
    </div>
  );
};

export default ColorPicker;
