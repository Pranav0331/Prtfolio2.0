import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DesktopBackground } from './DesktopBackground';
import { DesktopCanvas } from './DesktopCanvas';
import { MenuBar } from '../menubar';
import { ProfileWidget } from '../../applications/Profile';
import { AIAssistantWidget, AILabWindow } from '../../applications/AIAssistant';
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
        <div className="flex flex-col lg:flex-row items-start gap-4 p-0.5 sm:p-2">
          {/* Step 04: Main Developer Profile Widget */}
          <ProfileWidget onConnect={handleConnect} />

          {/* Step 05: Desktop AI Assistant Widget */}
          <AIAssistantWidget onOpenLab={() => setIsAILabOpen(true)} />

          {children}
        </div>
      </DesktopCanvas>

      {/* Step 05: Interactive AI Lab Application Window */}
      <AILabWindow
        isOpen={isAILabOpen}
        onClose={() => setIsAILabOpen(false)}
      />
    </motion.div>
  );
};

export default Desktop;
