import React, { useState } from 'react';
import type { DesktopBackgroundProps } from './desktop.types';

export const DesktopBackground: React.FC<DesktopBackgroundProps> = ({
  wallpaperUrl = '/wallpapers/macos-abstract-flow.svg',
  fallbackWallpaperUrl = '/wallpapers/macos-abstract-flow.svg',
  altText = 'macOS Abstract Blue & Purple Desktop Wallpaper',
  blur = false,
  dim = false,
  className = '',
}) => {
  const [currentSrc, setCurrentSrc] = useState<string>(wallpaperUrl);
  const [hasError, setHasError] = useState<boolean>(false);

  // Graceful fallback if primary image URL fails
  const handleError = () => {
    if (currentSrc !== fallbackWallpaperUrl) {
      setCurrentSrc(fallbackWallpaperUrl);
    } else {
      setHasError(true);
    }
  };

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 z-wallpaper h-full w-full select-none overflow-hidden pointer-events-none transition-all duration-700 ease-out ${className}`}
      style={{ backgroundColor: 'var(--desktop-bg-fallback)' }}
    >
      {/* 1. Underlying CSS Radial Mesh: Guarantees instant color rendering before image decode */}
      <div
        className="absolute inset-0 h-full w-full"
        style={{
          background: `
            radial-gradient(circle at 75% 25%, rgba(56, 189, 248, 0.25) 0%, transparent 55%),
            radial-gradient(circle at 25% 75%, rgba(124, 58, 237, 0.28) 0%, transparent 60%),
            linear-gradient(135deg, #050814 0%, #070f26 40%, #0d143b 75%, #14092d 100%)
          `,
        }}
      />

      {/* 2. High-Resolution Vector/WebP Wallpaper Layer */}
      {!hasError && (
        <img
          src={currentSrc}
          alt={altText}
          fetchPriority="high"
          onError={handleError}
          className={`h-full w-full object-cover object-center transform-gpu transition-all duration-700 ease-out ${
            blur ? 'scale-105 blur-md' : 'scale-100 blur-none'
          }`}
        />
      )}

      {/* 3. Subtle macOS Ambient Depth Overlay (Vignette & Contrast Layer for window legibility) */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 pointer-events-none ${
          dim ? 'opacity-80 bg-black/40' : 'opacity-0'
        }`}
      />
    </div>
  );
};

export default DesktopBackground;
