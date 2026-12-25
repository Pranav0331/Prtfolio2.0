import type { ReactNode } from 'react';
import type { ResolvedTheme, ThemeMode } from '../../types/settings.types';

export interface DropdownItem {
  id: string;
  label: string;
  action?: () => void;
  shortcut?: string;
  icon?: ReactNode;
  divider?: boolean;
  disabled?: boolean;
  danger?: boolean;
}

export type ActiveMenuId = 'home' | null;

export interface ControlCenterState {
  themeMode: ThemeMode;
  resolvedTheme: ResolvedTheme;
  displayBrightness: number;
  soundVolume: number;
  isMuted: boolean;
}

export interface ToastNotification {
  id: string;
  title: string;
  message: string;
  icon?: ReactNode;
}
