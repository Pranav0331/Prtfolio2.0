import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell } from 'lucide-react';
import { MenuBarLeft } from './MenuBarLeft';
import { MenuBarRight } from './MenuBarRight';
import { ControlCenter } from './ControlCenter';
import { KeyboardShortcutsModal } from './KeyboardShortcutsModal';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { useSettings } from '../../context/SettingsContext';
import { useWindowManager } from '../../hooks/useWindowManager';
import type {
  ActiveMenuId,
  ControlCenterState,
  ToastNotification,
} from './menubar.types';

interface MenuBarProps {
  externalToast?: ToastNotification | null;
  className?: string;
}

export const MenuBar: React.FC<MenuBarProps> = ({
  externalToast,
  className = '',
}) => {
  const [activeMenu, setActiveMenu] = useState<ActiveMenuId>(() => {
    if (typeof window !== 'undefined') {
      const m = new URLSearchParams(window.location.search).get('menu');
      return m === 'home' ? 'home' : null;
    }
    return null;
  });

  const [isControlCenterOpen, setIsControlCenterOpen] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search).get('controlCenter') === 'true';
    }
    return false;
  });

  const [isShortcutsOpen, setIsShortcutsOpen] = useState<boolean>(false);

  const [toast, setToast] = useState<ToastNotification | null>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('toast') === 'connect') {
        return {
          id: 'init-toast',
          title: "Let's Connect",
          message: "Click Let's Connect or open Mail from the Dock to send a message.",
        };
      }
    }
    return externalToast || null;
  });

  useEffect(() => {
    if (externalToast) {
      setToast(externalToast);
      const timer = setTimeout(() => {
        setToast((current) => (current?.id === externalToast.id ? null : current));
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [externalToast]);

  const {
    volume: audioVolume,
    isMuted: audioMuted,
    setVolume: setAudioVolume,
    toggleMute: toggleAudioMute,
    currentTrack,
    isPlaying,
  } = useAudioPlayer();

  const {
    themeMode,
    resolvedTheme,
    displayBrightness,
    toggleQuickTheme,
    setDisplayBrightness,
    navigateSettingsPage,
    lockScreen,
  } = useSettings();

  const { openWindow } = useWindowManager();

  const controlCenterState: ControlCenterState = {
    themeMode,
    resolvedTheme,
    displayBrightness,
    soundVolume: Math.round(audioVolume * 100),
    isMuted: audioMuted,
  };

  // Global keyboard shortcut for Keyboard Shortcuts modal (Cmd/Ctrl + /)
  useEffect(() => {
    const handleGlobalShortcuts = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key === '/') {
        e.preventDefault();
        setIsShortcutsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalShortcuts);
    return () => window.removeEventListener('keydown', handleGlobalShortcuts);
  }, []);

  const handleVolumeChange = (value: number) => {
    const normalized = Math.max(0, Math.min(1, value / 100));
    setAudioVolume(normalized);
  };

  const handleOpenAboutSystem = () => {
    navigateSettingsPage('about');
    openWindow('settings');
  };

  const handleOpenSystemSettings = () => {
    openWindow('settings');
  };

  const handleOpenAppearanceSettings = () => {
    navigateSettingsPage('appearance');
    openWindow('settings');
  };

  const handleLockScreen = () => {
    setActiveMenu(null);
    setIsControlCenterOpen(false);
    lockScreen();
  };

  const handleToggleControlCenter = () => {
    if (!isControlCenterOpen) {
      setActiveMenu(null);
    }
    setIsControlCenterOpen((prev) => !prev);
  };

  const handleSetActiveMenu = (menu: ActiveMenuId) => {
    if (menu !== null) {
      setIsControlCenterOpen(false);
    }
    setActiveMenu(menu);
  };

  return (
    <>
      <header
        role="banner"
        className={`macos-menubar-surface fixed top-0 left-0 right-0 z-menubar flex h-[38px] items-center justify-between border-b border-black/10 dark:border-white/[0.08] px-2.5 sm:px-3.5 shadow-sm backdrop-blur-xl transition-colors select-none ${className}`}
      >
        <MenuBarLeft
          activeMenu={activeMenu}
          setActiveMenu={handleSetActiveMenu}
          onOpenAboutSystem={handleOpenAboutSystem}
          onOpenSystemSettings={handleOpenSystemSettings}
          onLockScreen={handleLockScreen}
        />

        <MenuBarRight
          isControlCenterOpen={isControlCenterOpen}
          onToggleControlCenter={handleToggleControlCenter}
        />
      </header>

      <ControlCenter
        isOpen={isControlCenterOpen}
        onClose={() => setIsControlCenterOpen(false)}
        state={controlCenterState}
        activeTrackTitle={currentTrack?.title}
        isMusicPlaying={isPlaying}
        onToggleTheme={toggleQuickTheme}
        onBrightnessChange={setDisplayBrightness}
        onVolumeChange={handleVolumeChange}
        onToggleMute={toggleAudioMute}
        onOpenAppearanceSettings={handleOpenAppearanceSettings}
        onOpenSystemSettings={handleOpenSystemSettings}
      />

      <KeyboardShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed top-12 right-4 z-notification flex max-w-sm items-start gap-3 rounded-2xl border border-white/15 bg-[#181a28]/95 p-3.5 shadow-2xl backdrop-blur-3xl ring-1 ring-black/40 text-white"
          >
            <div
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[var(--system-accent-contrast)] shadow-sm"
              style={{ backgroundColor: 'var(--system-accent)' }}
            >
              <Bell className="h-3.5 w-3.5" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-xs font-semibold text-white">{toast.title}</span>
              <span className="text-[11px] text-neutral-300 mt-0.5 leading-snug">
                {toast.message}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MenuBar;
