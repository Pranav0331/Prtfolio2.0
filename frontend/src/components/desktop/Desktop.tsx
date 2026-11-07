import React from 'react';
import { motion } from 'framer-motion';
import { DesktopBackground } from './DesktopBackground';
import { DesktopCanvas } from './DesktopCanvas';
import type { DesktopProps } from './desktop.types';

export const Desktop: React.FC<DesktopProps> = ({
  children,
  wallpaperUrl,
  fallbackWallpaperUrl,
  blurWallpaper = false,
  dimWallpaper = false,
  onDesktopClick,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`relative h-[100dvh] w-screen overflow-hidden bg-[var(--desktop-bg-fallback)] select-none ${className}`}
      onClick={onDesktopClick}
    >
      {/* 1. Fixed macOS Desktop Wallpaper */}
      <DesktopBackground
        wallpaperUrl={wallpaperUrl}
        fallbackWallpaperUrl={fallbackWallpaperUrl}
        blur={blurWallpaper}
        dim={dimWallpaper}
      />

      {/* 2. Interactive Desktop Canvas with Reserved Navigation Boundaries */}
      <DesktopCanvas onCanvasClick={onDesktopClick}>
        {children}
      </DesktopCanvas>
    </motion.div>
  );
};

export default Desktop;

