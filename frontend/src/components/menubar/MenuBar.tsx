import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell } from 'lucide-react';
import { MenuBarLeft } from './MenuBarLeft';
import { MenuBarRight } from './MenuBarRight';
import { ControlCenter } from './ControlCenter';
import { AboutModal } from './AboutModal';
import { KeyboardShortcutsModal } from './KeyboardShortcutsModal';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import type {
  ActiveMenuId,
  ControlCenterState,
  ToastNotification,
} from './menubar.types';

interface MenuBarProps {
  onBrightnessChange?: (value: number) => void;
  externalToast?: ToastNotification | null;
  className?: string;
}

export const MenuBar: React.FC<MenuBarProps> = ({
  onBrightnessChange,
  externalToast,
  className = '',
}) => {
  const [activeMenu, setActiveMenu] = useState<ActiveMenuId>(() => {
    if (typeof window !== 'undefined') {
      return (new URLSearchParams(window.location.search).get('menu') as ActiveMenuId) || null;
    }
    return null;
  });

  const [isControlCenterOpen, setIsControlCenterOpen] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search).get('controlCenter') === 'true';
    }
    return false;
  });

  const [activeModal, setActiveModal] = useState<'about' | 'shortcuts' | null>(() => {
    if (typeof window !== 'undefined') {
      const modalParam = new URLSearchParams(window.location.search).get('modal');
      if (modalParam === 'about' || modalParam === 'shortcuts') return modalParam;
    }
    return null;
  });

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

  // Sync external toast requests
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

  // Initialize theme from localStorage
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('portfolio-theme') as 'dark' | 'light') || 'dark';
  });
  const [wifi, setWifi] = useState<boolean>(true);
  const [bluetooth, setBluetooth] = useState<boolean>(true);
  const [displayBrightness, setDisplayBrightness] = useState<number>(100);

  const controlCenterState: ControlCenterState = {
    theme,
    wifi,
    bluetooth,
    displayBrightness,
    soundVolume: Math.round(audioVolume * 100),
    isMuted: audioMuted,
  };

  // Apply theme class to document element on mount & update
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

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
        setActiveModal((prev) => (prev === 'shortcuts' ? null : 'shortcuts'));
      }
    };
    window.addEventListener('keydown', handleGlobalShortcuts);
    return () => window.removeEventListener('keydown', handleGlobalShortcuts);
  }, []);

  // Toggle Theme action
  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Toggle Wi-Fi
  const handleToggleWifi = () => {
    setWifi((prev) => !prev);
  };

  // Toggle Bluetooth
  const handleToggleBluetooth = () => {
    setBluetooth((prev) => !prev);
  };

  // Adjust display brightness
  const handleBrightnessChange = (value: number) => {
    setDisplayBrightness(value);
    if (onBrightnessChange) {
      onBrightnessChange(value);
    }
  };

  // Adjust sound volume (wired directly to shared MusicContext)
  const handleVolumeChange = (value: number) => {
    const normalized = Math.max(0, Math.min(1, value / 100));
    setAudioVolume(normalized);
  };

  // Toggle sound mute (wired directly to shared MusicContext)
  const handleToggleMute = () => {
    toggleAudioMute();
  };

  // Show Toast
  const showToast = (title: string, message: string) => {
    const newToast: ToastNotification = {
      id: String(Date.now()),
      title,
      message,
    };
    setToast(newToast);

    // Auto dismiss after 3s
    setTimeout(() => {
      setToast((current) => (current?.id === newToast.id ? null : current));
    }, 3000);
  };

  // Toggle Control Center (and close any open dropdowns)
  const handleToggleControlCenter = () => {
    if (!isControlCenterOpen) {
      setActiveMenu(null);
    }
    setIsControlCenterOpen((prev) => !prev);
  };

  // Close Control Center when a left menu opens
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
        className={`fixed top-0 left-0 right-0 z-menubar flex h-[38px] items-center justify-between border-b border-white/[0.08] bg-[#0c0d14]/70 px-2 sm:px-3 shadow-sm backdrop-blur-xl transition-colors select-none ${className}`}
      >
        {/* Left Section: Apple icon, Pranav brand, File, View, Window, Help */}
        <MenuBarLeft
          activeMenu={activeMenu}
          setActiveMenu={handleSetActiveMenu}
          onOpenAbout={() => setActiveModal('about')}
          onOpenShortcuts={() => setActiveModal('shortcuts')}
          onShowToast={showToast}
        />

        {/* Right Section: Wi-Fi, Battery, Control Center, Clock */}
        <MenuBarRight
          isControlCenterOpen={isControlCenterOpen}
          onToggleControlCenter={handleToggleControlCenter}
          wifiEnabled={controlCenterState.wifi}
        />
      </header>

      {/* Control Center Popover */}
      <ControlCenter
        isOpen={isControlCenterOpen}
        onClose={() => setIsControlCenterOpen(false)}
        state={controlCenterState}
        activeTrackTitle={currentTrack?.title}
        isMusicPlaying={isPlaying}
        onToggleTheme={handleToggleTheme}
        onToggleWifi={handleToggleWifi}
        onToggleBluetooth={handleToggleBluetooth}
        onBrightnessChange={handleBrightnessChange}
        onVolumeChange={handleVolumeChange}
        onToggleMute={handleToggleMute}
      />

      {/* About Modal */}
      <AboutModal
        isOpen={activeModal === 'about'}
        onClose={() => setActiveModal(null)}
      />

      {/* Keyboard Shortcuts Modal */}
      <KeyboardShortcutsModal
        isOpen={activeModal === 'shortcuts'}
        onClose={() => setActiveModal(null)}
      />

      {/* macOS Floating Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed top-12 right-4 z-notification flex max-w-sm items-start gap-3 rounded-2xl border border-white/15 bg-[#181a28]/95 p-3.5 shadow-2xl backdrop-blur-3xl ring-1 ring-black/40 text-white"
          >
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600/80 text-white shadow-sm">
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
