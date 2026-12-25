import React from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { LiveClock } from './LiveClock';

interface MenuBarRightProps {
  isControlCenterOpen: boolean;
  onToggleControlCenter: () => void;
}

export const MenuBarRight: React.FC<MenuBarRightProps> = ({
  isControlCenterOpen,
  onToggleControlCenter,
}) => {
  return (
    <div className="flex items-center shrink-0 gap-1 sm:gap-1.5">
      <button
        type="button"
        data-control-center-trigger="true"
        onClick={onToggleControlCenter}
        title="Control Center"
        aria-label="Toggle Control Center"
        aria-expanded={isControlCenterOpen}
        className={`flex items-center justify-center h-7 w-8 rounded-md cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--system-accent)] ${
          isControlCenterOpen
            ? 'bg-black/10 dark:bg-white/20 text-slate-900 dark:text-white'
            : 'text-slate-800 dark:text-white/95 hover:bg-black/[0.06] dark:hover:bg-white/10'
        }`}
      >
        <SlidersHorizontal className="h-3.5 w-3.5" />
      </button>

      <LiveClock />
    </div>
  );
};

export default MenuBarRight;
