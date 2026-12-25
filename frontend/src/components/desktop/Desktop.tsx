import React, { Suspense, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { DesktopBackground } from './DesktopBackground';
import { DesktopCanvas } from './DesktopCanvas';
import { MenuBar } from '../menubar';
import { Dock, type DockItemId } from '../dock';
import { ProfileWidget } from '../../applications/Profile';
import { AIAssistantWidget } from '../../applications/AIAssistant';
import { MusicWidget } from '../../applications/Music';
import { MusicProvider } from '../../hooks/useAudioPlayer';
import { NotesProvider } from '../../context/NotesContext';
import { WindowProvider } from '../../context/WindowContext';
import { SettingsProvider, useSettings } from '../../context/SettingsContext';
import { useWindowManager } from '../../hooks/useWindowManager';
import { WindowManager } from '../window-manager';
import type { DesktopProps } from './desktop.types';
import type { ToastNotification } from '../menubar/menubar.types';
import type { AppId } from '../../types/window.types';

const LockScreenOverlay = React.lazy(
  () => import('../lock-screen/LockScreenOverlay')
);

const DesktopInner: React.FC<DesktopProps> = ({
  children,
  wallpaperUrl,
  fallbackWallpaperUrl,
  blurWallpaper = false,
  dimWallpaper = false,
  onDesktopClick,
  className = '',
}) => {
  const { displayBrightness, isLocked } = useSettings();

  const {
    activeAppIds,
    openWindow,
    toggleWindow,
  } = useWindowManager();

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
    return null;
  });

  // Map open window IDs to dock indicators (e.g. 'about' maps to 'finder' in dock)
  const dockActiveAppIds = useMemo<DockItemId[]>(() => {
    const list: DockItemId[] = [];
    activeAppIds.forEach((id) => {
      if (id === 'about') {
        list.push('finder');
      }
      list.push(id as DockItemId);
    });
    return list;
  }, [activeAppIds]);

  const handleOpenApp = (id: DockItemId) => {
    if (id === 'trash') {
      setToast({
        id: String(Date.now()),
        title: 'Trash',
        message: 'Trash is currently empty.',
      });
      return;
    }

    if (id === 'finder') {
      toggleWindow('about');
      return;
    }

    if (id === 'profile') {
      const canvas = document.querySelector('[role="region"][aria-label="macOS Desktop Canvas"] > div');
      canvas?.scrollTo({ top: 0, behavior: 'smooth' });
    }

    toggleWindow(id as AppId);
  };

  const handleConnect = () => {
    openWindow('contact');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`relative h-[100dvh] w-full overflow-hidden bg-[var(--desktop-bg-fallback)] select-none ${className}`}
      onClick={onDesktopClick}
    >
      {/* 1. Fixed Simplified Top Menu Bar */}
      <MenuBar externalToast={toast} />

      {/* 2. Fixed Desktop Wallpaper with Dynamic Simulated Brightness */}
      <div
        className="absolute inset-0 h-full w-full transition-[filter] duration-300 pointer-events-none"
        style={{ filter: `brightness(${displayBrightness}%)` }}
      >
        <DesktopBackground
          wallpaperUrl={wallpaperUrl}
          fallbackWallpaperUrl={fallbackWallpaperUrl}
          blur={blurWallpaper}
          dim={dimWallpaper || displayBrightness < 60}
        />
      </div>

      {/* 3. Interactive Desktop Canvas with Reserved Menu Bar & Dock Navigation Boundaries */}
      <DesktopCanvas onCanvasClick={onDesktopClick}>
        {/* Top Row: Profile Widget & AI Assistant Widget & Music Widget */}
        <div className="flex flex-col lg:flex-row items-start gap-4 w-full min-w-0 p-0.5 sm:p-2">
          <ProfileWidget onConnect={handleConnect} />
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start gap-4 w-full lg:w-auto min-w-0">
            <AIAssistantWidget onOpenLab={() => openWindow('aiLab')} />
            <MusicWidget onExpandPlayer={() => openWindow('music')} />
          </div>
        </div>
        {children}
      </DesktopCanvas>

      {/* Centralized Multi-Window Manager */}
      <WindowManager />

      {/* Interactive 9-Icon macOS Dock */}
      <Dock
        activeAppIds={dockActiveAppIds}
        onOpenApp={handleOpenApp}
      />

      {/* Lazy-mounted Portfolio Lock Screen Overlay (never mounted until activated) */}
      {isLocked && (
        <Suspense fallback={null}>
          <LockScreenOverlay />
        </Suspense>
      )}
    </motion.div>
  );
};

export const Desktop: React.FC<DesktopProps> = (props) => {
  return (
    <SettingsProvider>
      <WindowProvider>
        <MusicProvider>
          <NotesProvider>
            <DesktopInner {...props} />
          </NotesProvider>
        </MusicProvider>
      </WindowProvider>
    </SettingsProvider>
  );
};

export default Desktop;
