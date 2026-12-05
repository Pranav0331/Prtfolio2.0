import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { DesktopBackground } from './DesktopBackground';
import { DesktopCanvas } from './DesktopCanvas';
import { MenuBar } from '../menubar';
import { Dock, type DockItemId } from '../dock';
import { ProfileWidget } from '../../applications/Profile';
import { AIAssistantWidget } from '../../applications/AIAssistant';
import { ProjectsWidget } from '../../applications/Projects';
import { MusicWidget } from '../../applications/Music';
import { NotesWidget, StickyNote } from '../../applications/Notes';
import { MusicProvider } from '../../hooks/useAudioPlayer';
import { useStickyNotes } from '../../hooks/useStickyNotes';
import { NotesProvider } from '../../context/NotesContext';
import { WindowProvider } from '../../context/WindowContext';
import { useWindowManager } from '../../hooks/useWindowManager';
import { WindowManager } from '../window-manager';
import type { DesktopProps } from './desktop.types';
import type { ToastNotification } from '../menubar/menubar.types';
import type { AppId } from '../../types/window.types';

const DesktopInner: React.FC<DesktopProps> = ({
  children,
  wallpaperUrl,
  fallbackWallpaperUrl,
  blurWallpaper = false,
  dimWallpaper = false,
  onDesktopClick,
  className = '',
}) => {
  const [brightness, setBrightness] = useState<number>(100);

  const {
    activeAppIds,
    openWindow,
    toggleWindow,
  } = useWindowManager();

  const {
    notes,
    createNote,
    updateNote,
    deleteNote,
    duplicateNote,
    togglePinNote,
    bringToFront,
    selectedNoteId,
  } = useStickyNotes();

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
        title: "Trash",
        message: "Trash is currently empty.",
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
      {/* 1. Fixed macOS Top Menu Bar */}
      <MenuBar onBrightnessChange={setBrightness} externalToast={toast} />

      {/* 2. Fixed macOS Desktop Wallpaper with Dynamic Brightness Control */}
      <div
        className="absolute inset-0 h-full w-full transition-[filter] duration-300 pointer-events-none"
        style={{ filter: `brightness(${brightness}%)` }}
      >
        <DesktopBackground
          wallpaperUrl={wallpaperUrl}
          fallbackWallpaperUrl={fallbackWallpaperUrl}
          blur={blurWallpaper}
          dim={dimWallpaper || brightness < 60}
        />
      </div>

      {/* 3. Interactive Desktop Canvas with Reserved Menu Bar & Dock Navigation Boundaries */}
      <DesktopCanvas onCanvasClick={onDesktopClick}>
        <div className="flex flex-col items-start gap-4 w-full min-w-0 p-0.5 sm:p-2">
          {/* Top Row: Profile Widget & AI Assistant Widget & Music Widget */}
          <div className="flex flex-col lg:flex-row items-start gap-4 w-full min-w-0">
            <ProfileWidget onConnect={handleConnect} />
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start gap-4 w-full lg:w-auto min-w-0">
              <AIAssistantWidget onOpenLab={() => openWindow('aiLab')} />
              <MusicWidget onExpandPlayer={() => openWindow('music')} />
            </div>
          </div>

          {/* Row 2: Featured Projects Widget & Sticky Notes Launcher Widget */}
          <div className="flex flex-col xl:flex-row items-start gap-4 w-full min-w-0">
            <ProjectsWidget
              onViewAllProjects={() => openWindow('projects')}
              onSelectProject={() => openWindow('projects')}
            />
            <NotesWidget
              onOpenNotesWindow={() => openWindow('notes')}
              onCreateNote={() => createNote()}
            />
          </div>

          {/* Floating Sticky Notes on Desktop Canvas */}
          <div className="hidden xl:block pointer-events-auto">
            {notes.map((note) => (
              <StickyNote
                key={note.id}
                note={note}
                isFloating={true}
                isSelected={selectedNoteId === note.id}
                onSelect={bringToFront}
                onUpdate={updateNote}
                onDelete={deleteNote}
                onDuplicate={duplicateNote}
                onPin={togglePinNote}
              />
            ))}
          </div>

          {children}
        </div>
      </DesktopCanvas>

      {/* Step 10: Centralized Multi-Window Manager */}
      <WindowManager />

      {/* Step 09: Premium Interactive macOS Dock */}
      <Dock
        activeAppIds={dockActiveAppIds}
        onOpenApp={handleOpenApp}
      />
    </motion.div>
  );
};

export const Desktop: React.FC<DesktopProps> = (props) => {
  return (
    <WindowProvider>
      <MusicProvider>
        <NotesProvider>
          <DesktopInner {...props} />
        </NotesProvider>
      </MusicProvider>
    </WindowProvider>
  );
};

export default Desktop;
