import React, { useEffect, useState } from 'react';
import { Lock } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';
import {
  FEATURED_WALLPAPERS,
  SOLID_WALLPAPERS,
  getDefaultFeaturedWallpaper,
} from '../../data/wallpapers';
import { PROFILE_DATA } from '../../data/profile';
import { ProfileAvatar } from '../shared/ProfileAvatar';

export const LockScreenOverlay: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const {
    wallpaperSelection,
    showWallpaperOnDesktop,
    customWallpaperUrl,
    lockScreenShowDate,
    lockScreenShowAvatar,
    clockFormat,
    unlockScreen,
  } = useSettings();

  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Unlock via Enter or Escape in capture phase without closing underlying windows
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation?.();
        unlockScreen();
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [unlockScreen]);

  const timeString = now.toLocaleTimeString(undefined, {
    hour: clockFormat === '24h' ? '2-digit' : 'numeric',
    minute: '2-digit',
    hour12: clockFormat === '12h',
  });

  const dateString = now.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const activeFeatured =
    wallpaperSelection.kind === 'featured'
      ? FEATURED_WALLPAPERS.find((w) => w.id === wallpaperSelection.id) ||
        getDefaultFeaturedWallpaper()
      : null;

  const activeSolid =
    wallpaperSelection.kind === 'solid'
      ? SOLID_WALLPAPERS.find((s) => s.id === wallpaperSelection.id) || SOLID_WALLPAPERS[0]
      : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio Lock Screen"
      onClick={unlockScreen}
      className={`fixed inset-0 z-system-overlay flex flex-col items-center justify-between px-6 py-14 sm:py-20 text-white select-none cursor-pointer ${
        prefersReducedMotion ? '' : 'animate-in fade-in duration-200'
      }`}
    >
      {/* Selected Wallpaper Layer */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0A0A0A]">
        {!showWallpaperOnDesktop ? (
          <div className="h-full w-full bg-[#0A0A0A]" />
        ) : wallpaperSelection.kind === 'custom' && customWallpaperUrl ? (
          <img
            src={customWallpaperUrl}
            alt=""
            className="h-full w-full object-cover object-center scale-105"
          />
        ) : activeSolid ? (
          <div className="h-full w-full" style={{ backgroundColor: activeSolid.hex }} />
        ) : activeFeatured ? (
          <>
            <div
              className="absolute inset-0"
              style={{ background: activeFeatured.fallbackGradient }}
            />
            <img
              src={activeFeatured.fullUrl}
              alt=""
              style={{ objectPosition: activeFeatured.objectPosition || '50% 50%' }}
              className="relative h-full w-full object-cover scale-105"
            />
          </>
        ) : null}

        {/* Subtle Darkening & Blur for Clock/Identity Contrast */}
        <div className="absolute inset-0 bg-black/35 backdrop-blur-md" />
      </div>

      {/* Top Date & Time */}
      <div className="relative z-10 flex flex-col items-center text-center pt-4 sm:pt-8">
        {lockScreenShowDate && (
          <div className="text-base sm:text-xl font-medium tracking-tight text-white/90 drop-shadow-sm">
            {dateString}
          </div>
        )}
        <div className="mt-1 text-6xl sm:text-8xl font-bold tracking-tight text-white drop-shadow-md font-sans">
          {timeString}
        </div>
      </div>

      {/* Bottom Portfolio Owner Identity & Unlock Prompt */}
      <div className="relative z-10 flex flex-col items-center gap-3 text-center pb-4">
        {lockScreenShowAvatar && (
          <ProfileAvatar
            src={PROFILE_DATA.avatar.src}
            alt={PROFILE_DATA.avatar.alt}
            fallbackInitials={PROFILE_DATA.avatar.fallbackInitials}
            className="h-16 w-16 sm:h-20 sm:w-20 rounded-full ring-2 ring-white/35 shadow-xl"
          />
        )}

        <div className="space-y-0.5">
          <div className="text-lg sm:text-xl font-semibold text-white drop-shadow-sm">
            {PROFILE_DATA.name}
          </div>
          <div className="text-xs sm:text-sm text-white/80 drop-shadow-xs">
            {PROFILE_DATA.designation}
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            unlockScreen();
          }}
          className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 hover:bg-white/25 px-5 py-2 text-xs sm:text-sm font-medium text-white backdrop-blur-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          <Lock className="h-3.5 w-3.5" />
          <span>Click to Unlock</span>
        </button>

        <span className="text-[11px] text-white/65">
          Click anywhere or press Enter / Escape to resume workspace
        </span>
      </div>
    </div>
  );
};

export default LockScreenOverlay;
