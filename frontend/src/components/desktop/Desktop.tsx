import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DesktopBackground } from './DesktopBackground';
import { DesktopCanvas } from './DesktopCanvas';
import { MenuBar } from '../menubar';
import { ProfileWidget } from '../../applications/Profile';
import { AIAssistantWidget, AILabWindow } from '../../applications/AIAssistant';
import { ProjectsWidget, ProjectsExplorer } from '../../applications/Projects';
import { MusicWidget, MusicPlayer } from '../../applications/Music';
import { NotesWidget, NotesWindow, StickyNote } from '../../applications/Notes';
import { MusicProvider } from '../../hooks/useAudioPlayer';
import { useStickyNotes } from '../../hooks/useStickyNotes';
import type { DesktopProps } from './desktop.types';
import type { ToastNotification } from '../menubar/menubar.types';

export const Desktop: React.FC<DesktopProps> = ({
  children,
  wallpaperUrl,
  fallbackWallpaperUrl,
  blurWallpaper = false,
  dimWallpaper = false,
  onDesktopClick,
  className = '',
}) => {
  const [brightness, setBrightness] = useState<number>(100);
  const [isAILabOpen, setIsAILabOpen] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const val = new URLSearchParams(window.location.search).get('aiLab');
      return val === 'true' || val === 'conversation';
    }
    return false;
  });

  const [isProjectsExplorerOpen, setIsProjectsExplorerOpen] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const val = new URLSearchParams(window.location.search).get('projects');
      const projectParam = new URLSearchParams(window.location.search).get('project');
      return val === 'true' || !!projectParam;
    }
    return false;
  });

  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search).get('project') || null;
    }
    return null;
  });

  const [isMusicPlayerOpen, setIsMusicPlayerOpen] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const val = new URLSearchParams(window.location.search).get('music');
      return val === 'true';
    }
    return false;
  });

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

  const [isNotesWindowOpen, setIsNotesWindowOpen] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const val = new URLSearchParams(window.location.search).get('notes');
      return val === 'true';
    }
    return false;
  });

  const handleOpenProjectDetails = (projectId: string) => {
    setSelectedProjectId(projectId);
    setIsProjectsExplorerOpen(true);
  };

  const [toast, setToast] = useState<ToastNotification | null>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('toast') === 'connect') {
        return {
          id: 'init-toast',
          title: "Let's Connect",
          message: "Contact modal will launch in an upcoming step! In the meantime, connect via GitHub or LinkedIn.",
        };
      }
    }
    return null;
  });

  const handleConnect = () => {
    setToast({
      id: String(Date.now()),
      title: "Let's Connect",
      message: "Contact modal will launch in an upcoming step! In the meantime, connect via GitHub or LinkedIn.",
    });
  };

  return (
    <MusicProvider>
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
          <div className="flex flex-col items-start gap-4 p-0.5 sm:p-2">
            {/* Top Row: Profile Widget & AI Assistant Widget & Music Widget */}
            <div className="flex flex-col lg:flex-row items-start gap-4 w-full">
              <ProfileWidget onConnect={handleConnect} />
              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start gap-4">
                <AIAssistantWidget onOpenLab={() => setIsAILabOpen(true)} />
                <MusicWidget onExpandPlayer={() => setIsMusicPlayerOpen(true)} />
              </div>
            </div>

            {/* Row 2: Featured Projects Widget & Sticky Notes Launcher Widget */}
            <div className="flex flex-col xl:flex-row items-start gap-4 w-full">
              <ProjectsWidget
                onViewAllProjects={() => setIsProjectsExplorerOpen(true)}
                onSelectProject={handleOpenProjectDetails}
              />
              <NotesWidget
                onOpenNotesWindow={() => setIsNotesWindowOpen(true)}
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

        {/* Step 05: Interactive AI Lab Application Window */}
        <AILabWindow
          isOpen={isAILabOpen}
          onClose={() => setIsAILabOpen(false)}
        />

        {/* Step 06: Finder-Style Projects Explorer Application Window */}
        <ProjectsExplorer
          isOpen={isProjectsExplorerOpen}
          onClose={() => {
            setIsProjectsExplorerOpen(false);
            setSelectedProjectId(null);
          }}
          selectedProjectId={selectedProjectId}
          onSelectProject={setSelectedProjectId}
        />

        {/* Step 07: Expanded macOS Music Player Application Window */}
        <MusicPlayer
          isOpen={isMusicPlayerOpen}
          onClose={() => setIsMusicPlayerOpen(false)}
        />

        {/* Step 08: Expanded macOS Notes Application Window */}
        <NotesWindow
          isOpen={isNotesWindowOpen}
          onClose={() => setIsNotesWindowOpen(false)}
        />
      </motion.div>
    </MusicProvider>
  );
};

export default Desktop;
