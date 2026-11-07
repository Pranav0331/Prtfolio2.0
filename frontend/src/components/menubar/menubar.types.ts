import type { ReactNode } from 'react';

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

export interface MenuSection {
  id: string;
  label: string;
  items: DropdownItem[];
}

export type ActiveMenuId = 'apple' | 'pranav' | 'file' | 'view' | 'window' | 'help' | null;

export interface ControlCenterState {
  theme: 'dark' | 'light';
  wifi: boolean;
  bluetooth: boolean;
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

