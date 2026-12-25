import React, { useEffect, useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import { FEATURED_WALLPAPERS, SOLID_WALLPAPERS } from '../../data/wallpapers';
import type { DesktopBackgroundProps } from './desktop.types';

export const DesktopBackground: React.FC<DesktopBackgroundProps> = ({
  blur = false,
  dim = false,
  className = '',
}) => {
  const {
    wallpaperSelection,
    showWallpaperOnDesktop,
    customWallpaperUrl,
    resolvedTheme,
  } = useSettings();

  const [hasError, setHasError] = useState<boolean>(false);
  const [useFallbackAsset, setUseFallbackAsset] = useState<boolean>(false);

  const activeFeatured =
    wallpaperSelection.kind === 'featured'
      ? FEATURED_WALLPAPERS.find((w) => w.id === wallpaperSelection.id) ||
        FEATURED_WALLPAPERS[0]
      : null;

  const activeSolid =
    wallpaperSelection.kind === 'solid'
      ? SOLID_WALLPAPERS.find((s) => s.id === wallpaperSelection.id) || SOLID_WALLPAPERS[0]
      : null;

  const activeSrc =
    wallpaperSelection.kind === 'custom'
      ? customWallpaperUrl || undefined
      : activeFeatured
        ? useFallbackAsset && activeFeatured.fallbackUrl
          ? activeFeatured.fallbackUrl
          : activeFeatured.fullUrl
        : undefined;

  useEffect(() => {
    setHasError(false);
    setUseFallbackAsset(false);
  }, [wallpaperSelection, customWallpaperUrl]);

  const handleError = () => {
    if (activeFeatured && !useFallbackAsset && activeFeatured.fallbackUrl) {
      setUseFallbackAsset(true);
    } else {
      setHasError(true);
    }
  };

  const neutralBg = resolvedTheme === 'light' ? '#E4E7EE' : '#090C16';

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 z-wallpaper h-full w-full select-none overflow-hidden pointer-events-none transition-colors duration-500 ease-out ${className}`}
      style={{
        backgroundColor: !showWallpaperOnDesktop
          ? neutralBg
          : activeSolid
            ? activeSolid.hex
            : 'var(--desktop-bg-fallback)',
      }}
    >
      {/* Underlying Gradient Mesh for Featured Wallpapers (instant paint before image decode) */}
      {showWallpaperOnDesktop && activeFeatured && (
        <div
          className="absolute inset-0 h-full w-full transition-opacity duration-500"
          style={{ background: activeFeatured.fallbackGradient }}
        />
      )}

      {/* Active Image Layer (Featured or Local Custom Photo) */}
      {showWallpaperOnDesktop && activeSrc && !hasError && !activeSolid && (
        <img
          src={activeSrc}
          alt={
            wallpaperSelection.kind === 'custom'
              ? 'Custom desktop wallpaper'
              : `${activeFeatured?.name || 'Desktop'} wallpaper`
          }
          fetchPriority="high"
          onError={handleError}
          className={`relative h-full w-full object-cover object-center transform-gpu transition-all duration-500 ease-out ${
            blur ? 'scale-105 blur-md' : 'scale-100 blur-none'
          }`}
        />
      )}

      {/* Subtle Ambient Dim Layer (when brightness < 60% or dim requested) */}
      <div
        className={`absolute inset-0 transition-opacity duration-300 pointer-events-none ${
          dim ? 'opacity-80 bg-black/40' : 'opacity-0'
        }`}
      />
    </div>
  );
};

export default DesktopBackground;
