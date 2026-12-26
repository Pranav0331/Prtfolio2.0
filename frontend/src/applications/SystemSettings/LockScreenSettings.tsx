import React, { useEffect, useState } from 'react';
import { Lock } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import {
  FEATURED_WALLPAPERS,
  SOLID_WALLPAPERS,
  getDefaultFeaturedWallpaper,
} from '../../data/wallpapers';
import { PROFILE_DATA } from '../../data/profile';
import { ProfileAvatar } from '../../components/shared/ProfileAvatar';

export const LockScreenSettings: React.FC = () => {
  const {
    wallpaperSelection,
    showWallpaperOnDesktop,
    customWallpaperUrl,
    lockScreenShowDate,
    lockScreenShowAvatar,
    clockFormat,
    setLockScreenShowDate,
    setLockScreenShowAvatar,
    setClockFormat,
    lockScreen,
  } = useSettings();

  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = now.toLocaleTimeString(undefined, {
    hour: clockFormat === '24h' ? '2-digit' : 'numeric',
    minute: '2-digit',
    hour12: clockFormat === '12h',
  });

  const formattedDate = now.toLocaleDateString(undefined, {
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
    <div className="space-y-6 select-none">
      {/* 1. Live Lock Screen Preview */}
      <section className="rounded-xl border border-black/[0.08] dark:border-[#383838] bg-white/80 dark:bg-[#1C1C1E] p-4 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-[13px] font-semibold text-slate-900 dark:text-[#F5F5F5]">
              Lock Screen Preview
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-[#A1A1AA] mt-0.5">
              Visual portfolio lock overlay displaying local time and active wallpaper.
            </p>
          </div>
          <button
            type="button"
            onClick={lockScreen}
            style={{
              backgroundColor: 'var(--system-accent)',
              color: 'var(--system-accent-contrast)',
            }}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium shadow-xs hover:opacity-90 transition-opacity cursor-pointer shrink-0"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>Preview Lock Screen</span>
          </button>
        </div>

        {/* Miniature Live Canvas Preview */}
        <div className="relative aspect-[16/9] max-h-[240px] w-full overflow-hidden rounded-xl border border-black/15 dark:border-[#383838] bg-[#0A0A0A] flex flex-col items-center justify-between py-5 px-4 text-white">
          {/* Background Mirror */}
          {!showWallpaperOnDesktop ? (
            <div className="absolute inset-0 bg-[#121212]" />
          ) : wallpaperSelection.kind === 'custom' && customWallpaperUrl ? (
            <img
              src={customWallpaperUrl}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : activeSolid ? (
            <div className="absolute inset-0" style={{ backgroundColor: activeSolid.hex }} />
          ) : activeFeatured ? (
            <img
              src={activeFeatured.lockScreenUrl || activeFeatured.thumbUrl}
              alt=""
              style={{
                objectPosition:
                  activeFeatured.lockScreenObjectPosition ||
                  activeFeatured.objectPosition ||
                  '50% 50%',
              }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : null}

          <div
            className={`absolute inset-0 ${
              activeFeatured?.id === 'pm-signature'
                ? 'bg-black/25 backdrop-blur-[2px]'
                : 'bg-black/35 backdrop-blur-xs'
            }`}
          />

          {/* Clock & Date */}
          <div className="relative z-10 text-center">
            {lockScreenShowDate && (
              <div className="text-[11px] font-medium text-white/85">{formattedDate}</div>
            )}
            <div className="text-3xl sm:text-4xl font-bold tracking-tight text-white drop-shadow-sm">
              {formattedTime}
            </div>
          </div>

          {/* Profile & Unlock Prompt */}
          <div className="relative z-10 flex flex-col items-center gap-1.5">
            {lockScreenShowAvatar && (
              <ProfileAvatar
                src={PROFILE_DATA.avatar.src}
                alt={PROFILE_DATA.avatar.alt}
                fallbackInitials={PROFILE_DATA.avatar.fallbackInitials}
                className="h-8 w-8 rounded-full ring-2 ring-white/30"
              />
            )}
            <span className="text-[11px] font-semibold text-white">{PROFILE_DATA.name}</span>
            <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-medium text-white/90 backdrop-blur-xs">
              Click to Unlock
            </span>
          </div>
        </div>
      </section>

      {/* 2. Functional Lock Screen Preferences */}
      <section className="rounded-xl border border-black/[0.08] dark:border-[#383838] bg-white/80 dark:bg-[#1C1C1E] divide-y divide-black/[0.06] dark:divide-[#2A2A2A]">
        {/* Clock Format */}
        <div className="p-4 flex items-center justify-between gap-4">
          <div>
            <div className="text-[13px] font-medium text-slate-900 dark:text-[#F5F5F5]">
              Clock format
            </div>
            <div className="text-[11px] text-slate-500 dark:text-[#A1A1AA]">
              Synchronized across menu bar clock and Lock Screen overlay.
            </div>
          </div>
          <div className="inline-flex rounded-lg border border-black/10 dark:border-[#383838] bg-black/[0.04] dark:bg-[#242424] p-0.5">
            {(['12h', '24h'] as const).map((fmt) => {
              const active = clockFormat === fmt;
              return (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setClockFormat(fmt)}
                  style={
                    active
                      ? {
                          backgroundColor: 'var(--system-accent)',
                          color: 'var(--system-accent-contrast)',
                        }
                      : undefined
                  }
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    active ? 'shadow-2xs' : 'text-slate-600 dark:text-neutral-300'
                  }`}
                >
                  {fmt === '12h' ? '12-hour' : '24-hour'}
                </button>
              );
            })}
          </div>
        </div>

        {/* Show Date */}
        <div className="p-4 flex items-center justify-between gap-4">
          <div>
            <div className="text-[13px] font-medium text-slate-900 dark:text-white">
              Show date above clock
            </div>
            <div className="text-[11px] text-slate-500 dark:text-neutral-400">
              Display local weekday, month, and day above the Lock Screen time.
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={lockScreenShowDate}
            aria-label="Show date above clock"
            onClick={() => setLockScreenShowDate(!lockScreenShowDate)}
            style={lockScreenShowDate ? { backgroundColor: 'var(--system-accent)' } : undefined}
            className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
              lockScreenShowDate ? '' : 'bg-slate-300 dark:bg-white/20'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                lockScreenShowDate ? 'translate-x-4.5' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>

        {/* Show Avatar */}
        <div className="p-4 flex items-center justify-between gap-4">
          <div>
            <div className="text-[13px] font-medium text-slate-900 dark:text-white">
              Show profile photograph
            </div>
            <div className="text-[11px] text-slate-500 dark:text-neutral-400">
              Display owner portrait and identity card on the Lock Screen.
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={lockScreenShowAvatar}
            aria-label="Show profile photograph on Lock Screen"
            onClick={() => setLockScreenShowAvatar(!lockScreenShowAvatar)}
            style={lockScreenShowAvatar ? { backgroundColor: 'var(--system-accent)' } : undefined}
            className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
              lockScreenShowAvatar ? '' : 'bg-slate-300 dark:bg-white/20'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                lockScreenShowAvatar ? 'translate-x-4.5' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
      </section>
    </div>
  );
};

export default LockScreenSettings;
