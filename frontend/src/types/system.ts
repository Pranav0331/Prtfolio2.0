/**
 * Core macOS Window & Application State Types
 */

export type AppId =
  | 'finder'
  | 'about'
  | 'projects'
  | 'experience'
  | 'skills'
  | 'contact'
  | 'terminal'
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
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: WindowPosition;
  size: WindowSize;
  minSize?: WindowSize;
}

export interface DockItemConfig {
  id: AppId;
  title: string;
  iconName: string;
  isOpen: boolean;
  badgeCount?: number;
}

export interface MenuItemConfig {
  label: string;
  action?: () => void;
  shortcut?: string;
  disabled?: boolean;
  divider?: boolean;
  submenu?: MenuItemConfig[];
}

export interface SystemTheme {
  mode: 'dark' | 'light' | 'auto';
  wallpaper: string;
  accentColor: string;
}

