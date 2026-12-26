import React, { useEffect, useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import {
  FEATURED_WALLPAPERS,
  SOLID_WALLPAPERS,
  getDefaultFeaturedWallpaper,
} from '../../data/wallpapers';
import type { DesktopBackgroundProps } from './desktop.types';

interface DisplayedWallpaper {
  src: string;
  alt: string;
  objectPosition: string;
}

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
    isLocked,
  } = useSettings();

  const activeFeatured =
    wallpaperSelection.kind === 'featured'
      ? FEATURED_WALLPAPERS.find((w) => w.id === wallpaperSelection.id) ||
        getDefaultFeaturedWallpaper()
      : null;

  const activeSolid =
    wallpaperSelection.kind === 'solid'
      ? SOLID_WALLPAPERS.find((s) => s.id === wallpaperSelection.id) || SOLID_WALLPAPERS[0]
      : null;

  const targetSrc =
    showWallpaperOnDesktop && !activeSolid
      ? wallpaperSelection.kind === 'custom'
        ? customWallpaperUrl || undefined
        : activeFeatured?.fullUrl
      : undefined;

  const targetAlt =
    wallpaperSelection.kind === 'custom'
      ? 'Custom desktop wallpaper'
      : `${activeFeatured?.name || 'Desktop'} wallpaper`;

  const targetPosition =
    wallpaperSelection.kind === 'custom'
      ? '50% 50%'
      : activeFeatured?.objectPosition || '50% 50%';

  const [displayed, setDisplayed] = useState<DisplayedWallpaper | null>(() =>
    targetSrc
      ? { src: targetSrc, alt: targetAlt, objectPosition: targetPosition }
      : null
  );
  const [hasError, setHasError] = useState<boolean>(false);

  // Preload newly selected wallpaper off-screen so previous wallpaper remains visible until ready
  useEffect(() => {
    if (!targetSrc) {
      setDisplayed(null);
      setHasError(false);
      return;
    }

    if (displayed && displayed.src === targetSrc) {
      if (
        displayed.objectPosition !== targetPosition ||
        displayed.alt !== targetAlt
      ) {
        setDisplayed({ src: targetSrc, alt: targetAlt, objectPosition: targetPosition });
      }
      setHasError(false);
      return;
    }

    // First image paint (e.g., after returning from Solid Colour) mounts directly
    if (!displayed) {
      setDisplayed({ src: targetSrc, alt: targetAlt, objectPosition: targetPosition });
      setHasError(false);
      return;
    }

    let cancelled = false;
    const preloader = new Image();
    preloader.decoding = 'async';
    preloader.src = targetSrc;

    const commitSwap = () => {
      if (cancelled) return;
      setHasError(false);
      setDisplayed({ src: targetSrc, alt: targetAlt, objectPosition: targetPosition });
    };

    preloader.onload = () => {
      if (typeof preloader.decode === 'function') {
        preloader.decode().then(commitSwap, commitSwap);
      } else {
        commitSwap();
      }
    };

    preloader.onerror = () => {
      if (!cancelled) {
        setHasError(true);
      }
    };

    return () => {
      cancelled = true;
      preloader.onload = null;
      preloader.onerror = null;
    };
  }, [targetSrc, targetAlt, targetPosition, displayed]);

  const neutralBg = resolvedTheme === 'light' ? '#E4E7EE' : '#0A0A0A';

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
      {/* Underlying Gradient Backdrop for Featured Wallpapers (instant first paint) */}
      {showWallpaperOnDesktop && activeFeatured && (
        <div
          className="absolute inset-0 h-full w-full transition-opacity duration-500"
          style={{ background: activeFeatured.fallbackGradient }}
        />
      )}

      {/* Active Image Layer (Featured or Local Custom Photo) */}
      {showWallpaperOnDesktop && displayed && !hasError && !activeSolid && (
        <img
          src={displayed.src}
          alt={displayed.alt}
          fetchPriority={isLocked ? 'low' : 'high'}
          onError={() => setHasError(true)}
          style={{ objectPosition: displayed.objectPosition }}
          className={`relative h-full w-full object-cover transform-gpu transition-all duration-500 ease-out ${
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
