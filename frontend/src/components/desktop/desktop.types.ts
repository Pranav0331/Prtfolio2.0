import type { ReactNode } from 'react';

/**
 * Desktop Layout Coordinates and Bounds
 */
export interface DesktopPosition {
  x: number;
  y: number;
}

export interface DesktopDimensions {
  width: number;
  height: number;
}

export interface DesktopSafeArea {
  top: number;
  bottom: number;
  left: number;
  right: number;
  availableWidth: number;
  availableHeight: number;
}

export interface DesktopBounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

/**
 * Desktop Component Props
 */
export interface DesktopProps {
  children?: ReactNode;
  wallpaperUrl?: string;
  fallbackWallpaperUrl?: string;
  blurWallpaper?: boolean;
  dimWallpaper?: boolean;
  onDesktopClick?: () => void;
  className?: string;
}

/**
 * Desktop Background Component Props
 */
export interface DesktopBackgroundProps {
  wallpaperUrl?: string;
  fallbackWallpaperUrl?: string;
  altText?: string;
  blur?: boolean;
  dim?: boolean;
  className?: string;
}

/**
 * Desktop Canvas Component Props
 */
export interface DesktopCanvasProps {
  children?: ReactNode;
  reservedMenuBarHeight?: number;
  reservedDockHeight?: number;
  paddingX?: number;
  paddingY?: number;
  className?: string;
  onCanvasClick?: () => void;
}

