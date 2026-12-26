import React, { useEffect, useState } from 'react';
import { Lock } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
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
      if (e.isComposing) return;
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

  const isPMSignature =
    showWallpaperOnDesktop && activeFeatured?.id === 'pm-signature' && !activeSolid;
  const lockImageSrc = activeFeatured?.lockScreenUrl || activeFeatured?.fullUrl;
  const lockImagePos =
    activeFeatured?.lockScreenObjectPosition || activeFeatured?.objectPosition || '50% 50%';

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio Lock Screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.3,
        ease: [0.16, 1, 0.3, 1],
      }}
      onClick={unlockScreen}
      className="fixed inset-0 z-system-overlay flex flex-col items-center justify-between px-4 sm:px-6 py-5 sm:py-8 md:py-10 text-white select-none cursor-pointer"
    >
      {/* Selected Wallpaper Layer */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#020814]">
        {!showWallpaperOnDesktop ? (
          <div className="h-full w-full bg-[#0A0A0A]" />
        ) : wallpaperSelection.kind === 'custom' && customWallpaperUrl ? (
          <img
            src={customWallpaperUrl}
            alt=""
            fetchPriority="high"
            loading="eager"
            decoding="sync"
            className="h-full w-full object-cover object-center scale-105"
          />
        ) : activeSolid ? (
          <div className="h-full w-full" style={{ backgroundColor: activeSolid.hex }} />
        ) : activeFeatured && lockImageSrc ? (
          <>
            <div
              className="absolute inset-0"
              style={{ background: activeFeatured.fallbackGradient }}
            />
            <img
              src={lockImageSrc}
              alt=""
              fetchPriority="high"
              loading="eager"
              decoding="sync"
              style={{ objectPosition: lockImagePos }}
              className={`relative h-full w-full object-cover ${
                isPMSignature ? 'scale-[1.02]' : 'scale-105'
              }`}
            />
          </>
        ) : null}

        {/* Subtle frosted-glass blur (4px) for PM Signature branding readability; preserve blur for other wallpapers */}
        {isPMSignature ? (
          <>
            <div className="absolute inset-0 bg-black/25 backdrop-blur-[4px]" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/35" />
          </>
        ) : (
          <div className="absolute inset-0 bg-black/35 backdrop-blur-md" />
        )}
      </div>

      {/* 1. Top Center: Current Date & Large Live Clock */}
      <div className="relative z-10 flex flex-col items-center text-center pt-1 sm:pt-3 shrink-0">
        {lockScreenShowDate && (
          <div className="text-sm sm:text-lg md:text-xl font-medium tracking-tight text-white/90 drop-shadow-sm">
            {dateString}
          </div>
        )}
        <div className="mt-0.5 text-5xl sm:text-7xl lg:text-[84px] leading-none font-bold tracking-tight text-white drop-shadow-md font-sans">
          {timeString}
        </div>
      </div>

      {/* 2. Middle Center: Open Breathing Room for Centered PM Signature Branding */}
      <div className="relative z-10 flex-1 min-h-[170px] sm:min-h-[220px] pointer-events-none" aria-hidden="true" />

      {/* 3. Bottom Center: Profile Identity & Click to Unlock */}
      <div className="relative z-10 flex flex-col items-center gap-2 sm:gap-2.5 text-center pb-1 sm:pb-3 shrink-0">
        {lockScreenShowAvatar && (
          <ProfileAvatar
            src={PROFILE_DATA.avatar.src}
            alt={PROFILE_DATA.avatar.alt}
            fallbackInitials={PROFILE_DATA.avatar.fallbackInitials}
            className="h-14 w-14 sm:h-16 sm:w-16 rounded-full ring-2 ring-white/35 shadow-xl"
          />
        )}

        <div className="space-y-0.5">
          <div className="text-base sm:text-lg font-semibold text-white drop-shadow-sm leading-tight">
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
          className="mt-1 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 hover:bg-white/25 px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-white backdrop-blur-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          <Lock className="h-3.5 w-3.5" />
          <span>Click to Unlock</span>
        </button>

        <span className="text-[11px] text-white/65">
          Click anywhere or press Enter / Escape to unlock
        </span>
      </div>
    </motion.div>
  );
};

export default LockScreenOverlay;
