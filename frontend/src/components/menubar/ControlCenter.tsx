import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sun,
  Moon,
  Monitor,
  Volume2,
  VolumeX,
  Settings,
  ChevronRight,
  Music2,
} from 'lucide-react';
import type { ControlCenterState } from './menubar.types';

interface ControlCenterProps {
  isOpen: boolean;
  onClose: () => void;
  state: ControlCenterState;
  activeTrackTitle?: string;
  isMusicPlaying?: boolean;
  onToggleTheme: () => void;
  onBrightnessChange: (value: number) => void;
  onVolumeChange: (value: number) => void;
  onToggleMute: () => void;
  onOpenAppearanceSettings: () => void;
  onOpenSystemSettings: () => void;
}

export const ControlCenter: React.FC<ControlCenterProps> = ({
  isOpen,
  onClose,
  state,
  activeTrackTitle,
  isMusicPlaying,
  onToggleTheme,
  onBrightnessChange,
  onVolumeChange,
  onToggleMute,
  onOpenAppearanceSettings,
  onOpenSystemSettings,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePointerDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-control-center-trigger="true"]')) {
        return;
      }
      if (panelRef.current && !panelRef.current.contains(target as Node)) {
        onClose();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handlePointerDown);
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const appearanceLabel =
    state.themeMode === 'auto'
      ? `Auto — currently ${state.resolvedTheme === 'dark' ? 'Dark' : 'Light'}`
      : state.themeMode === 'dark'
        ? 'Dark Mode'
        : 'Light Mode';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-label="Control Center"
          initial={{ opacity: 0, scale: 0.96, y: -6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -6 }}
          transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="macos-popover-surface fixed top-[42px] right-2 sm:right-3 z-modal w-[308px] max-w-[calc(100vw-16px)] rounded-2xl border border-black/10 dark:border-white/15 p-3 shadow-2xl shadow-black/25 dark:shadow-black/60 backdrop-blur-2xl ring-1 ring-black/5 dark:ring-white/10 text-slate-900 dark:text-white select-none space-y-2.5"
        >
          {/* Appearance Control */}
          <div className="rounded-xl border border-black/[0.06] dark:border-white/[0.08] bg-black/[0.03] dark:bg-white/[0.05] p-2.5 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex flex-1 min-w-0 cursor-pointer items-center gap-2.5 text-left focus-visible:outline-none"
            >
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--system-accent-contrast)] shadow-xs"
                style={{ backgroundColor: 'var(--system-accent)' }}
              >
                {state.themeMode === 'auto' ? (
                  <Monitor className="h-4 w-4" />
                ) : state.resolvedTheme === 'dark' ? (
                  <Moon className="h-4 w-4" />
                ) : (
                  <Sun className="h-4 w-4" />
                )}
              </div>
              <div className="min-w-0">
                <div className="text-[12px] font-semibold leading-tight">Appearance</div>
                <div className="text-[11px] text-slate-500 dark:text-neutral-400 truncate mt-0.5">
                  {appearanceLabel}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAppearanceSettings();
              }}
              aria-label="Open Appearance Settings"
              title="Appearance Settings"
              className="inline-flex items-center gap-0.5 rounded-lg border border-black/10 dark:border-white/10 bg-black/[0.04] dark:bg-white/[0.07] hover:bg-black/[0.08] dark:hover:bg-white/[0.12] px-2 py-1 text-[10px] font-medium text-slate-700 dark:text-neutral-200 transition-colors cursor-pointer shrink-0"
            >
              <span>Customize</span>
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>

          {/* Desktop Brightness Slider */}
          <div className="rounded-xl border border-black/[0.06] dark:border-white/[0.08] bg-black/[0.03] dark:bg-white/[0.05] p-2.5 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-700 dark:text-neutral-300">
              <span className="flex items-center gap-1.5">
                <Sun className="h-3.5 w-3.5 text-slate-500 dark:text-neutral-400" />
                <span>Desktop Brightness</span>
              </span>
              <span className="font-mono text-[10px] text-slate-500 dark:text-neutral-400">
                {state.displayBrightness}%
              </span>
            </div>
            <input
              type="range"
              min="30"
              max="100"
              value={state.displayBrightness}
              onChange={(e) => onBrightnessChange(Number(e.target.value))}
              aria-label="Desktop Brightness"
              style={{ accentColor: 'var(--system-accent)' }}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-black/15 dark:bg-white/20 focus:outline-none"
            />
          </div>

          {/* Music Sound Volume Slider */}
          <div className="rounded-xl border border-black/[0.06] dark:border-white/[0.08] bg-black/[0.03] dark:bg-white/[0.05] p-2.5 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-700 dark:text-neutral-300">
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={state.isMuted ? 'Unmute Portfolio Music' : 'Mute Portfolio Music'}
                className="flex items-center gap-1.5 cursor-pointer hover:text-slate-950 dark:hover:text-white transition-colors"
              >
                {state.isMuted || state.soundVolume === 0 ? (
                  <VolumeX className="h-3.5 w-3.5 text-rose-500" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5 text-slate-500 dark:text-neutral-400" />
                )}
                <span>Music Volume</span>
              </button>
              <span className="font-mono text-[10px] text-slate-500 dark:text-neutral-400">
                {state.isMuted ? 'Muted' : `${state.soundVolume}%`}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={state.isMuted ? 0 : state.soundVolume}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
              aria-label="Music Volume"
              style={{ accentColor: 'var(--system-accent)' }}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-black/15 dark:bg-white/20 focus:outline-none"
            />
            {activeTrackTitle && (
              <div className="pt-1 flex items-center justify-between gap-2 text-[10px] text-slate-500 dark:text-neutral-400 border-t border-black/[0.05] dark:border-white/[0.07]">
                <span className="inline-flex items-center gap-1.5 truncate">
                  <Music2 className="h-3 w-3 shrink-0" />
                  <span className="truncate">{activeTrackTitle}</span>
                </span>
                <span
                  className={
                    isMusicPlaying
                      ? 'text-emerald-600 dark:text-emerald-400 font-medium shrink-0'
                      : 'text-slate-400 dark:text-neutral-500 shrink-0'
                  }
                >
                  {isMusicPlaying ? 'Playing' : 'Paused'}
                </span>
              </div>
            )}
          </div>

          {/* System Settings Shortcut */}
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSystemSettings();
            }}
            className="flex w-full items-center justify-between rounded-xl border border-black/[0.06] dark:border-white/[0.08] bg-black/[0.03] dark:bg-white/[0.05] hover:bg-black/[0.07] dark:hover:bg-white/[0.1] px-2.5 py-2 text-[12px] font-medium transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Settings className="h-3.5 w-3.5 text-slate-500 dark:text-neutral-400" />
              <span>System Settings...</span>
            </span>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400 dark:text-neutral-500" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ControlCenter;
