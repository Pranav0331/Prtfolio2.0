import React from 'react';

export type AppId =
  | 'finder'
  | 'about'
  | 'profile'
  | 'projects'
  | 'terminal'
  | 'aiLab'
  | 'music'
  | 'notes'
  | 'skills'
  | 'experience'
  | 'achievements'
  | 'resume'
  | 'contact'
  | 'settings';

export interface WindowPosition {
  x: number;
  y: number;
}

export interface WindowSize {
  width: number;
  height: number;
}

export interface WindowState {
  id: AppId;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  position: WindowPosition;
  size: WindowSize;
  zIndex: number;
  prevBounds?: {
    position: WindowPosition;
    size: WindowSize;
  };
}

export type SnapZone = 'left' | 'right' | 'maximize' | null;

export interface SnapPreviewState {
  zone: SnapZone;
  bounds: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export interface WindowContentProps {
  appId: AppId;
  isMaximized: boolean;
  isFocused: boolean;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
}

export interface AppRegistration {
  id: AppId;
  title: string;
  subtitle?: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBgColor?: string;
  defaultWidth: number;
  defaultHeight: number;
  minWidth: number;
  minHeight: number;
  resizable: boolean;
  defaultPosition?: WindowPosition;
  content: React.ComponentType<WindowContentProps>;
}

export interface WindowContextType {
  windows: Record<AppId, WindowState>;
  activeWindowId: AppId | null;
  activeAppIds: AppId[];
  minimizedAppIds: AppId[];
  activeCaseStudyId: string | null;
  snapPreview: SnapPreviewState | null;
  openWindow: (id: AppId, options?: { focus?: boolean; position?: WindowPosition }) => void;
  closeWindow: (id: AppId) => void;
  minimizeWindow: (id: AppId) => void;
  maximizeWindow: (id: AppId) => void;
  restoreWindow: (id: AppId) => void;
  focusWindow: (id: AppId) => void;
  toggleWindow: (id: AppId) => void;
  openProjectCaseStudy: (projectId: string) => void;
  closeProjectCaseStudy: () => void;
  updateWindowPosition: (id: AppId, pos: WindowPosition) => void;
  updateWindowSize: (id: AppId, size: WindowSize) => void;
  setSnapPreview: (preview: SnapPreviewState | null) => void;
  snapWindow: (id: AppId, zone: 'left' | 'right' | 'maximize') => void;
  isWindowOpen: (id: AppId) => boolean;
  isWindowActive: (id: AppId) => boolean;
  isWindowMinimized: (id: AppId) => boolean;
}

