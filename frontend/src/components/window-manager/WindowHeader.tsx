import React from 'react';
import { WindowControls } from './WindowControls';

interface WindowHeaderProps {
  title: string;
  subtitle?: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBgColor?: string;
  isMaximized: boolean;
  isFocused: boolean;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onPointerDownDrag?: (e: React.PointerEvent<HTMLDivElement>) => void;
  themeVariant?: 'default' | 'editorial' | 'system';
  className?: string;
}

export const WindowHeader: React.FC<WindowHeaderProps> = ({
  title,
  subtitle,
  icon: Icon,
  iconBgColor = 'bg-blue-600/30 text-blue-400 ring-blue-500/30',
  isMaximized,
  isFocused,
  onClose,
  onMinimize,
  onMaximize,
  onPointerDownDrag,
  themeVariant = 'default',
  className = '',
}) => {
  const isLightAwareChrome = themeVariant === 'editorial' || themeVariant === 'system';
  const headerTone = isLightAwareChrome
    ? isFocused
      ? 'bg-[#FFFFFF] dark:bg-[#181818] border-black/[0.08] dark:border-white/[0.08] text-[#171717] dark:text-[#F5F5F5]'
      : 'bg-[#F8F8F7] dark:bg-[#141414] border-black/[0.08] dark:border-white/[0.08] text-[#525252] dark:text-[#A3A3A3]'
    : isFocused
      ? 'bg-slate-900/80 dark:bg-black/80 border-white/15 text-white'
      : 'bg-slate-950/60 dark:bg-black/60 border-white/10 text-slate-400';

  return (
    <div
      onPointerDown={onPointerDownDrag}
      onDoubleClick={(e) => {
        // Double-clicking the title bar toggles maximize / restore (macOS behavior)
        if ((e.target as HTMLElement).closest('button')) return;
        onMaximize();
      }}
      className={`flex items-center justify-between h-10 px-4 border-b select-none touch-none cursor-grab active:cursor-grabbing transition-colors ${headerTone} ${className}`}
    >
      {/* Left: macOS Traffic Light Controls */}
      <div className="flex items-center w-20">
        <WindowControls
          isMaximized={isMaximized}
          isFocused={isFocused}
          onClose={onClose}
          onMinimize={onMinimize}
          onMaximize={onMaximize}
        />
      </div>

      {/* Center: App Icon & Title */}
      <div className="flex items-center gap-2 max-w-[60%] truncate pointer-events-none">
        <div
          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md ring-1 ${iconBgColor}`}
        >
          <Icon className="h-3.5 w-3.5" />
        </div>
        <div className="flex items-baseline gap-1.5 truncate">
          <span
            className={`text-xs font-semibold tracking-tight transition-colors ${
              isLightAwareChrome
                ? isFocused
                  ? 'text-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-slate-300'
                : isFocused
                  ? 'text-white'
                  : 'text-slate-300'
            }`}
          >
            {title}
          </span>
          {subtitle && (
            <span
              className={`hidden sm:inline text-[11px] font-normal ${
                isLightAwareChrome ? 'text-slate-500 dark:text-slate-400' : 'text-slate-400'
              }`}
            >
              — {subtitle}
            </span>
          )}
        </div>
      </div>

      {/* Right spacer for symmetry */}
      <div className="w-20 flex justify-end" />
    </div>
  );
};

export default WindowHeader;

