import React from 'react';
import { X, Minus, Maximize2, Minimize2 } from 'lucide-react';

interface WindowControlsProps {
  isMaximized: boolean;
  isFocused: boolean;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  className?: string;
}

export const WindowControls: React.FC<WindowControlsProps> = ({
  isMaximized,
  isFocused,
  onClose,
  onMinimize,
  onMaximize,
  className = '',
}) => {
  return (
    <div
      className={`group flex items-center gap-2 select-none ${className}`}
      onPointerDown={(e) => e.stopPropagation()}
    >
      {/* Red: Close */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close window"
        title="Close (Cmd+W)"
        className={`flex h-3 w-3 items-center justify-center rounded-full transition-all duration-150 cursor-pointer ${
          isFocused
            ? 'bg-[#FF5F56] hover:bg-[#E0443E] active:bg-[#BF3730] border border-[#E0443E]/40'
            : 'bg-[#FF5F56]/60 hover:bg-[#FF5F56] border border-white/10'
        }`}
      >
        <X className="h-2 w-2 text-[#4C0002] opacity-0 group-hover:opacity-100 transition-opacity" />
      </button>

      {/* Yellow: Minimize */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onMinimize();
        }}
        aria-label="Minimize window"
        title="Minimize (Cmd+M)"
        className={`flex h-3 w-3 items-center justify-center rounded-full transition-all duration-150 cursor-pointer ${
          isFocused
            ? 'bg-[#FFBD2E] hover:bg-[#DEA123] active:bg-[#BF871B] border border-[#DEA123]/40'
            : 'bg-[#FFBD2E]/60 hover:bg-[#FFBD2E] border border-white/10'
        }`}
      >
        <Minus className="h-2 w-2 text-[#5E3B00] opacity-0 group-hover:opacity-100 transition-opacity" />
      </button>

      {/* Green: Maximize / Restore */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onMaximize();
        }}
        aria-label={isMaximized ? 'Restore window size' : 'Maximize window'}
        title={isMaximized ? 'Restore (Cmd+Shift+F)' : 'Maximize (Cmd+Shift+F)'}
        className={`flex h-3 w-3 items-center justify-center rounded-full transition-all duration-150 cursor-pointer ${
          isFocused
            ? 'bg-[#27C93F] hover:bg-[#1AAB29] active:bg-[#128C1E] border border-[#1AAB29]/40'
            : 'bg-[#27C93F]/60 hover:bg-[#27C93F] border border-white/10'
        }`}
      >
        {isMaximized ? (
          <Minimize2 className="h-2 w-2 text-[#004D11] opacity-0 group-hover:opacity-100 transition-opacity" />
        ) : (
          <Maximize2 className="h-2 w-2 text-[#004D11] opacity-0 group-hover:opacity-100 transition-opacity" />
        )}
      </button>
    </div>
  );
};

export default WindowControls;

