import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DesktopBackground } from './DesktopBackground';
import { DesktopCanvas } from './DesktopCanvas';
import { MenuBar } from '../menubar';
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
  const [brightness, setBrightness] = useState<number>(100);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`relative h-[100dvh] w-full overflow-hidden bg-[var(--desktop-bg-fallback)] select-none ${className}`}
      onClick={onDesktopClick}
    >
      {/* 1. Fixed macOS Top Menu Bar */}
      <MenuBar onBrightnessChange={setBrightness} />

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
        {children}
      </DesktopCanvas>
    </motion.div>
  );
};

export default Desktop;
