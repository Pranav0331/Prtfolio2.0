import type { MotionValue } from 'framer-motion';

export type DockItemId =
  | 'finder'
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
  | 'trash';

export interface DockItemConfig {
  id: DockItemId;
  title: string;
  iconName: string;
  gradient: string;
  badge?: string;
  isPlaceholder?: boolean;
}

export interface DockProps {
  activeAppIds?: DockItemId[];
  onOpenApp?: (id: DockItemId) => void;
  className?: string;
}

export interface DockItemProps {
  item: DockItemConfig;
  isRunning?: boolean;
  onClick: (id: DockItemId) => void;
  mouseX: MotionValue<number>;
  isTouchDevice?: boolean;
}

export interface DockTooltipProps {
  title: string;
  isVisible: boolean;
  className?: string;
}

export interface DockIndicatorProps {
  isRunning: boolean;
  className?: string;
}

