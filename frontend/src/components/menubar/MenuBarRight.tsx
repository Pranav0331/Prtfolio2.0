import React from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { StatusIcons } from './StatusIcons';
import { LiveClock } from './LiveClock';

interface MenuBarRightProps {
  isControlCenterOpen: boolean;
  onToggleControlCenter: () => void;
  wifiEnabled?: boolean;
}

export const MenuBarRight: React.FC<MenuBarRightProps> = ({
  isControlCenterOpen,
  onToggleControlCenter,
  wifiEnabled = true,
}) => {
  return (
    <div className="flex items-center shrink-0 gap-1 sm:gap-2">
      {/* 1. Status Icons (Wi-Fi, Battery - Desktop & Tablet) */}
      <div className="hidden sm:flex items-center gap-1 sm:gap-2">
        <StatusIcons wifiEnabled={wifiEnabled} />
      </div>

      {/* 2. Control Center Toggle Button (Available on all devices) */}
      <button
        type="button"
        data-control-center-trigger="true"
        onClick={onToggleControlCenter}
        title="Control Center"
        aria-label="Toggle Control Center"
        aria-expanded={isControlCenterOpen}
        className={`flex items-center justify-center p-1.5 rounded cursor-pointer transition-colors ${
          isControlCenterOpen
            ? 'bg-white/20 text-white'
            : 'text-white/90 hover:bg-white/10 hover:text-white'
        }`}
      >
        <SlidersHorizontal className="h-3.5 w-3.5" />
      </button>

      {/* 3. Live Date and Time */}
      <LiveClock />
    </div>
  );
};

export default MenuBarRight;
