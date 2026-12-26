import React, { useRef, useState } from 'react';
import { Check, Upload, Trash2, RotateCcw, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import {
  FEATURED_WALLPAPERS,
  SOLID_WALLPAPERS,
  getDefaultFeaturedWallpaper,
} from '../../data/wallpapers';

export const WallpaperSettings: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const {
    wallpaperSelection,
    showWallpaperOnDesktop,
    customWallpaperMeta,
    customWallpaperUrl,
    selectFeaturedWallpaper,
    selectSolidWallpaper,
    selectCustomWallpaper,
    setShowWallpaperOnDesktop,
    uploadCustomWallpaper,
    removeCustomWallpaper,
    resetWallpaper,
  } = useSettings();

  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const activeFeatured =
    wallpaperSelection.kind === 'featured'
      ? FEATURED_WALLPAPERS.find((w) => w.id === wallpaperSelection.id) ||
        getDefaultFeaturedWallpaper()
      : null;

  const activeSolid =
    wallpaperSelection.kind === 'solid'
      ? SOLID_WALLPAPERS.find((s) => s.id === wallpaperSelection.id) || SOLID_WALLPAPERS[0]
      : null;

  const currentTitle = !showWallpaperOnDesktop
    ? 'Neutral Desktop (Wallpaper Hidden)'
    : wallpaperSelection.kind === 'custom' && customWallpaperMeta
      ? customWallpaperMeta.name
      : activeSolid
        ? `Solid · ${activeSolid.name}`
        : activeFeatured?.name || getDefaultFeaturedWallpaper().name;

  const currentDescription = !showWallpaperOnDesktop
    ? 'Wallpaper visibility is disabled. Desktop widgets and windows remain intact.'
    : wallpaperSelection.kind === 'custom' && customWallpaperMeta
      ? `Local custom image (${customWallpaperMeta.width}×${customWallpaperMeta.height} · ${Math.max(1, Math.round(customWallpaperMeta.byteSize / 1024))} KB WebP stored locally in IndexedDB).`
      : activeSolid
        ? `Solid backdrop fill (${activeSolid.hex}) rendered with zero image decode overhead.`
        : activeFeatured?.description || '';

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setUploadError(null);
    setIsUploading(true);
    try {
      await uploadCustomWallpaper(file);
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Could not process the selected wallpaper file.'
      );
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-6 select-none">
      {/* 1. Large Current Wallpaper Preview & Controls */}
      <section className="rounded-xl border border-black/[0.08] dark:border-[#383838] bg-white/80 dark:bg-[#1C1C1E] p-4">
        <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
          {/* Preview Frame */}
          <div className="relative aspect-[16/10] w-full sm:w-[236px] shrink-0 overflow-hidden rounded-lg border border-black/15 dark:border-[#383838] bg-[#121212] shadow-sm">
            {!showWallpaperOnDesktop ? (
              <div className="h-full w-full flex items-center justify-center bg-slate-200 dark:bg-[#181818] text-[11px] font-medium text-slate-500 dark:text-[#A1A1AA]">
                Wallpaper Off
              </div>
            ) : wallpaperSelection.kind === 'custom' && customWallpaperUrl ? (
              <img
                src={customWallpaperUrl}
                alt="Current custom wallpaper preview"
                className="h-full w-full object-cover"
              />
            ) : activeSolid ? (
              <div className="h-full w-full" style={{ backgroundColor: activeSolid.hex }} />
            ) : activeFeatured ? (
              <img
                src={activeFeatured.thumbUrl}
                alt={`${activeFeatured.name} wallpaper preview`}
                style={{ objectPosition: activeFeatured.objectPosition || '50% 50%' }}
                className="h-full w-full object-cover"
              />
            ) : null}

            {/* Tiny Menu Bar Accent Cue inside Preview */}
            <div className="pointer-events-none absolute top-0 inset-x-0 h-2 bg-black/25 backdrop-blur-xs" />
          </div>

          {/* Info & Quick Actions */}
          <div className="flex-1 min-w-0 space-y-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-[#F5F5F5] truncate">
                {currentTitle}
              </h3>
              <p className="text-[11px] leading-relaxed text-slate-500 dark:text-[#A1A1AA] mt-0.5">
                {currentDescription}
              </p>
            </div>

            {/* Show Wallpaper Toggle */}
            <div className="flex items-center justify-between gap-3 border-t border-black/[0.06] dark:border-[#2A2A2A] pt-2.5">
              <span className="text-xs font-medium text-slate-700 dark:text-[#F5F5F5]">
                Show on Desktop
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={showWallpaperOnDesktop}
                aria-label="Show Wallpaper on Desktop"
                onClick={() => setShowWallpaperOnDesktop(!showWallpaperOnDesktop)}
                style={
                  showWallpaperOnDesktop
                    ? { backgroundColor: 'var(--system-accent)' }
                    : undefined
                }
                className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                  showWallpaperOnDesktop ? '' : 'bg-slate-300 dark:bg-white/20'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                    showWallpaperOnDesktop ? 'translate-x-4.5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="sr-only"
                aria-label="Upload custom wallpaper photo"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                style={{
                  backgroundColor: 'var(--system-accent)',
                  color: 'var(--system-accent-contrast)',
                }}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium shadow-xs transition-opacity hover:opacity-90 disabled:opacity-60 cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>{isUploading ? 'Processing...' : customWallpaperMeta ? 'Replace Photo...' : 'Add Photo...'}</span>
              </button>

              <button
                type="button"
                onClick={resetWallpaper}
                className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 dark:border-[#383838] bg-white/75 dark:bg-[#242424] hover:bg-slate-100 dark:hover:bg-[#303030] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-[#F5F5F5] transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Default</span>
              </button>
            </div>
          </div>
        </div>

        {uploadError && (
          <div
            role="alert"
            className="mt-3 flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-700 dark:text-rose-300"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{uploadError}</span>
          </div>
        )}
      </section>

      {/* 2. Your Custom Photo (Only rendered when present in IndexedDB) */}
      {customWallpaperUrl && customWallpaperMeta && (
        <section className="rounded-xl border border-black/[0.08] dark:border-[#383838] bg-white/80 dark:bg-[#1C1C1E] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-[13px] font-semibold text-slate-900 dark:text-[#F5F5F5] flex items-center gap-1.5">
              <ImageIcon className="h-4 w-4 text-slate-500 dark:text-[#A1A1AA]" />
              <span>Your Photo (Local Only)</span>
            </h4>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-[11px] font-medium text-slate-600 dark:text-[#A1A1AA] hover:underline cursor-pointer"
              >
                Replace
              </button>
              <button
                type="button"
                onClick={() => {
                  void removeCustomWallpaper();
                }}
                aria-label="Remove custom wallpaper"
                className="inline-flex items-center gap-1 rounded-md border border-rose-500/25 bg-rose-500/10 hover:bg-rose-500/20 px-2 py-0.5 text-[11px] font-medium text-rose-700 dark:text-rose-300 transition-colors cursor-pointer"
              >
                <Trash2 className="h-3 w-3" />
                <span>Remove</span>
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={selectCustomWallpaper}
            className="group flex items-center gap-3 w-full text-left rounded-lg border border-black/[0.07] dark:border-[#383838] p-2 hover:bg-black/[0.03] dark:hover:bg-[#303030] transition-colors cursor-pointer"
          >
            <div
              className={`relative aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-md border-2 ${
                wallpaperSelection.kind === 'custom' && showWallpaperOnDesktop
                  ? 'border-[var(--system-accent)]'
                  : 'border-black/10 dark:border-[#383838]'
              }`}
            >
              <img
                src={customWallpaperUrl}
                alt={customWallpaperMeta.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-medium text-slate-900 dark:text-[#F5F5F5] truncate">
                {customWallpaperMeta.name}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-[#A1A1AA]">
                {customWallpaperMeta.width}×{customWallpaperMeta.height} · Compressed locally to WebP (never uploaded)
              </div>
            </div>
          </button>
        </section>
      )}

      {/* 3. Featured Wallpapers Grid */}
      <section className="rounded-xl border border-black/[0.08] dark:border-[#383838] bg-white/80 dark:bg-[#1C1C1E] p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-[13px] font-semibold text-slate-900 dark:text-[#F5F5F5]">
            Featured Wallpapers
          </h4>
          <span className="text-[11px] text-slate-400 dark:text-[#8E8E93]">
            JPEG, PNG &amp; WebP upload up to 10 MB supported
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {FEATURED_WALLPAPERS.map((wp) => {
            const isSelected =
              showWallpaperOnDesktop &&
              wallpaperSelection.kind === 'featured' &&
              wallpaperSelection.id === wp.id;

            return (
              <button
                key={wp.id}
                type="button"
                onClick={() => selectFeaturedWallpaper(wp.id)}
                aria-pressed={isSelected}
                className="group flex flex-col items-start gap-2 cursor-pointer focus-visible:outline-none text-left"
              >
                <div
                  className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl border-2 transition-all ${
                    isSelected
                      ? 'border-[var(--system-accent)] shadow-md scale-[1.01]'
                      : 'border-black/10 dark:border-white/15 group-hover:border-black/25 dark:group-hover:border-white/30'
                  }`}
                  style={{ background: wp.fallbackGradient }}
                >
                  <img
                    src={wp.thumbUrl}
                    alt={`${wp.name} wallpaper thumbnail`}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: wp.objectPosition || '50% 50%' }}
                    className="h-full w-full object-cover"
                  />
                  {isSelected && (
                    <span
                      style={{
                        backgroundColor: 'var(--system-accent)',
                        color: 'var(--system-accent-contrast)',
                      }}
                      className="absolute bottom-2 right-2 flex h-5 w-5 items-center justify-center rounded-full shadow"
                    >
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                  )}
                </div>
                <div className="w-full px-0.5">
                  <div
                    className={`text-xs font-semibold ${
                      isSelected
                        ? 'text-slate-900 dark:text-white'
                        : 'text-slate-700 dark:text-neutral-200'
                    }`}
                  >
                    {wp.name}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. Solid Colours */}
      <section className="rounded-xl border border-black/[0.08] dark:border-[#383838] bg-white/80 dark:bg-[#1C1C1E] p-4 space-y-3">
        <h4 className="text-[13px] font-semibold text-slate-900 dark:text-[#F5F5F5]">
          Colours
        </h4>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {SOLID_WALLPAPERS.map((solid) => {
            const isSelected =
              showWallpaperOnDesktop &&
              wallpaperSelection.kind === 'solid' &&
              wallpaperSelection.id === solid.id;

            return (
              <button
                key={solid.id}
                type="button"
                onClick={() => selectSolidWallpaper(solid.id)}
                aria-pressed={isSelected}
                className="group flex flex-col items-center gap-1.5 cursor-pointer focus-visible:outline-none"
              >
                <div
                  className={`relative aspect-[16/10] w-full rounded-lg border-2 transition-all ${
                    isSelected
                      ? 'border-[var(--system-accent)] shadow-sm scale-[1.02]'
                      : 'border-black/10 dark:border-white/15 group-hover:border-black/30 dark:group-hover:border-white/35'
                  }`}
                  style={{ backgroundColor: solid.hex }}
                >
                  {isSelected && (
                    <span
                      style={{
                        backgroundColor: 'var(--system-accent)',
                        color: 'var(--system-accent-contrast)',
                      }}
                      className="absolute bottom-1 right-1 flex h-4 w-4 items-center justify-center rounded-full shadow"
                    >
                      <Check className="h-2.5 w-2.5 stroke-[3]" />
                    </span>
                  )}
                </div>
                <span
                  className={`text-[11px] font-medium ${
                    isSelected
                      ? 'text-slate-900 dark:text-white'
                      : 'text-slate-600 dark:text-neutral-300'
                  }`}
                >
                  {solid.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default WallpaperSettings;
