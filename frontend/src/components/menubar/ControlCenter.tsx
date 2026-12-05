import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wifi,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Bluetooth,
  Sliders,
} from 'lucide-react';
import type { ControlCenterState } from './menubar.types';

interface ControlCenterProps {
  isOpen: boolean;
  onClose: () => void;
  state: ControlCenterState;
  activeTrackTitle?: string;
  isMusicPlaying?: boolean;
  onToggleTheme: () => void;
  onToggleWifi: () => void;
  onToggleBluetooth: () => void;
  onBrightnessChange: (value: number) => void;
  onVolumeChange: (value: number) => void;
  onToggleMute: () => void;
}

export const ControlCenter: React.FC<ControlCenterProps> = ({
  isOpen,
  onClose,
  state,
  activeTrackTitle,
  isMusicPlaying,
  onToggleTheme,
  onToggleWifi,
  onToggleBluetooth,
  onBrightnessChange,
  onVolumeChange,
  onToggleMute,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);

  // Close on outside click (excluding trigger button)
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

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-label="Control Center"
          initial={{ opacity: 0, scale: 0.95, y: -8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -8 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-[42px] right-2 sm:right-3 z-modal w-[310px] rounded-2xl border border-white/15 bg-[#171927]/90 p-3.5 shadow-2xl backdrop-blur-2xl ring-1 ring-black/50 text-white select-none"
        >
          {/* Top Row: Network & Peripheral Indicators */}
          <div className="grid grid-cols-2 gap-2.5">
            {/* Wi-Fi Control Card */}
            <div
              onClick={onToggleWifi}
              className={`flex cursor-pointer items-center gap-2.5 rounded-xl p-2.5 transition-colors ${
                state.wifi
                  ? 'bg-blue-600/80 text-white'
                  : 'bg-white/[0.05] text-neutral-400 hover:bg-white/[0.08]'
              }`}
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
                <Wifi className="h-4 w-4" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[12px] font-semibold leading-tight">Wi-Fi</span>
                <span className="text-[10px] opacity-80 leading-tight">
                  {state.wifi ? 'Portfolio Network' : 'Disconnected'}
                </span>
              </div>
            </div>

            {/* Bluetooth Control Card */}
            <div
              onClick={onToggleBluetooth}
              className={`flex cursor-pointer items-center gap-2.5 rounded-xl p-2.5 transition-colors ${
                state.bluetooth
                  ? 'bg-blue-600/80 text-white'
                  : 'bg-white/[0.05] text-neutral-400 hover:bg-white/[0.08]'
              }`}
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
                <Bluetooth className="h-4 w-4" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[12px] font-semibold leading-tight">Bluetooth</span>
                <span className="text-[10px] opacity-80 leading-tight">
                  {state.bluetooth ? 'Peripherals On' : 'Off'}
                </span>
              </div>
            </div>
          </div>

          {/* Theme / Appearance Toggle Button */}
          <div className="mt-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex w-full cursor-pointer items-center justify-between rounded-xl bg-white/[0.06] p-2.5 text-xs transition-colors hover:bg-white/[0.1] active:scale-[0.99]"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 to-indigo-600 text-white shadow-sm">
                  {state.theme === 'dark' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[12px] font-semibold">Appearance</span>
                  <span className="text-[10px] text-neutral-400">
                    Mode: {state.theme === 'dark' ? 'Dark Vibrancy' : 'Light Theme'}
                  </span>
                </div>
              </div>
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-neutral-300">
                {state.theme === 'dark' ? 'Dark' : 'Light'}
              </span>
            </button>
          </div>

          {/* Display Brightness Slider */}
          <div className="mt-2.5 rounded-xl bg-white/[0.05] p-2.5">
            <div className="flex items-center justify-between text-[11px] font-medium text-neutral-300 mb-1.5">
              <span className="flex items-center gap-1.5">
                <Sun className="h-3.5 w-3.5 text-neutral-400" />
                <span>Display Brightness</span>
              </span>
              <span className="text-[10px] text-neutral-400">{state.displayBrightness}%</span>
            </div>
            <input
              type="range"
              min="30"
              max="100"
              value={state.displayBrightness}
              onChange={(e) => onBrightnessChange(Number(e.target.value))}
              aria-label="Display Brightness"
              className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-white/20 accent-blue-500 focus:outline-none"
            />
          </div>

          {/* Sound Volume Slider */}
          <div className="mt-2.5 rounded-xl bg-white/[0.05] p-2.5">
            <div className="flex items-center justify-between text-[11px] font-medium text-neutral-300 mb-1.5">
              <button
                type="button"
                onClick={onToggleMute}
                className="flex items-center gap-1.5 cursor-pointer hover:text-white transition-colors"
              >
                {state.isMuted || state.soundVolume === 0 ? (
                  <VolumeX className="h-3.5 w-3.5 text-neutral-400" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5 text-neutral-400" />
                )}
                <span>Sound Volume</span>
              </button>
              <span className="text-[10px] text-neutral-400">
                {state.isMuted ? 'Muted' : `${state.soundVolume}%`}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={state.isMuted ? 0 : state.soundVolume}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
              aria-label="Sound Volume"
              className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-white/20 accent-blue-500 focus:outline-none"
            />
            {activeTrackTitle && (
              <div className="mt-1.5 flex items-center justify-between text-[10px] text-neutral-400">
                <span className="truncate">{activeTrackTitle}</span>
                <span className={isMusicPlaying ? 'text-emerald-400 font-medium' : 'text-neutral-500'}>
                  {isMusicPlaying ? 'Playing' : 'Paused'}
                </span>
              </div>
            )}
          </div>

          {/* Disclaimer Footer Note */}
          <div className="mt-3 flex items-center justify-center gap-1.5 text-center text-[10px] text-neutral-400 border-t border-white/10 pt-2.5">
            <Sliders className="h-3 w-3 text-neutral-400" />
            <span>macOS UI Indicator Panel (Portfolio Environment)</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ControlCenter;
