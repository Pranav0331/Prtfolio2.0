import React from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { ACCENT_SWATCHES } from '../../data/wallpapers';
import type { AccentColorId, GlassAppearance, ThemeMode } from '../../types/settings.types';

const THEME_OPTIONS: { id: ThemeMode; label: string; description: string }[] = [
  { id: 'auto', label: 'Auto', description: 'Follow OS theme' },
  { id: 'light', label: 'Light', description: 'Bright frosted surfaces' },
  { id: 'dark', label: 'Dark', description: 'Dark vibrancy mode' },
];

const GLASS_OPTIONS: { id: GlassAppearance; label: string; description: string }[] = [
  {
    id: 'clear',
    label: 'Clear',
    description: 'Restrained translucent panels that let desktop depth subtly show through.',
  },
  {
    id: 'tinted',
    label: 'Tinted',
    description: 'Higher surface opacity and firmer contrast across menus and system popovers.',
  },
];

export const AppearanceSettings: React.FC = () => {
  const {
    themeMode,
    glassAppearance,
    accentColor,
    textHighlightColor,
    setThemeMode,
    setGlassAppearance,
    setAccentColor,
    setTextHighlightColor,
    resetAppearance,
  } = useSettings();

  const renderSwatch = (
    swatchId: AccentColorId,
    hex: string,
    label: string,
    isSelected: boolean,
    onSelect: () => void,
    isAuto = false
  ) => (
    <button
      key={swatchId}
      type="button"
      onClick={onSelect}
      title={label}
      aria-label={label}
      aria-pressed={isSelected}
      className={`group relative flex h-6 w-6 items-center justify-center rounded-full transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--system-accent)] ${
        isSelected ? 'scale-110 ring-2 ring-slate-900 dark:ring-white ring-offset-2 ring-offset-white dark:ring-offset-[#18181b]' : 'hover:scale-105'
      }`}
      style={
        isAuto
          ? {
              background:
                'conic-gradient(from 0deg, #007AFF, #AF52DE, #FF2D55, #FF9500, #34C759, #007AFF)',
            }
          : { backgroundColor: hex }
      }
    >
      {isSelected && (
        <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white/95 text-slate-900 shadow-xs">
          <Check className="h-2.5 w-2.5 stroke-[3]" />
        </span>
      )}
    </button>
  );

  return (
    <div className="space-y-6 select-none">
      {/* 1. Theme Selection */}
      <section className="rounded-xl border border-black/[0.08] dark:border-white/[0.09] bg-white/80 dark:bg-white/[0.04] p-4 space-y-3">
        <div>
          <h3 className="text-[13px] font-semibold text-slate-900 dark:text-white">
            Appearance
          </h3>
          <p className="text-[11px] text-slate-500 dark:text-neutral-400 mt-0.5">
            Choose light, dark, or automatic switching synced with your system preference.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {THEME_OPTIONS.map((opt) => {
            const isActive = themeMode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setThemeMode(opt.id)}
                aria-pressed={isActive}
                className="group flex flex-col items-center gap-2 text-center cursor-pointer focus-visible:outline-none"
              >
                <div
                  className={`relative aspect-[16/10] w-full overflow-hidden rounded-lg border-2 transition-all ${
                    isActive
                      ? 'border-[var(--system-accent)] shadow-md'
                      : 'border-black/10 dark:border-white/15 group-hover:border-black/25 dark:group-hover:border-white/30'
                  }`}
                >
                  {opt.id === 'auto' ? (
                    <div className="flex h-full w-full">
                      {/* Light half */}
                      <div className="relative w-1/2 h-full bg-gradient-to-br from-sky-200 via-indigo-100 to-purple-100 p-1.5">
                        <div className="h-1.5 w-full rounded-xs bg-white/85 mb-1.5" />
                        <div className="h-7 w-full rounded border border-black/10 bg-white/95 p-1">
                          <div className="flex gap-0.5">
                            <span className="h-1 w-1 rounded-full bg-rose-400" />
                            <span className="h-1 w-1 rounded-full bg-amber-400" />
                            <span className="h-1 w-1 rounded-full bg-emerald-400" />
                          </div>
                        </div>
                      </div>
                      {/* Dark half */}
                      <div className="relative w-1/2 h-full bg-gradient-to-bl from-indigo-950 via-slate-900 to-purple-950 p-1.5">
                        <div className="h-1.5 w-full rounded-xs bg-white/15 mb-1.5" />
                        <div className="h-7 w-full rounded border border-white/15 bg-slate-900/90 p-1" />
                      </div>
                    </div>
                  ) : opt.id === 'light' ? (
                    <div className="h-full w-full bg-gradient-to-br from-sky-200 via-blue-100 to-indigo-200 p-2 flex flex-col justify-between">
                      <div className="h-1.5 w-full rounded-xs bg-white/80" />
                      <div className="h-8 w-[84%] mx-auto rounded-md border border-black/10 bg-white/95 p-1.5 shadow-xs">
                        <div className="flex gap-1">
                          <span className="h-1 w-1 rounded-full bg-rose-400" />
                          <span className="h-1 w-1 rounded-full bg-amber-400" />
                          <span className="h-1 w-1 rounded-full bg-emerald-400" />
                        </div>
                        <div
                          className="mt-1.5 h-1.5 w-8 rounded-full"
                          style={{ backgroundColor: 'var(--system-accent)' }}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-[#070f26] via-[#0d143b] to-[#1e103d] p-2 flex flex-col justify-between">
                      <div className="h-1.5 w-full rounded-xs bg-white/15" />
                      <div className="h-8 w-[84%] mx-auto rounded-md border border-white/15 bg-slate-900/95 p-1.5 shadow-xs">
                        <div className="flex gap-1">
                          <span className="h-1 w-1 rounded-full bg-rose-500" />
                          <span className="h-1 w-1 rounded-full bg-amber-500" />
                          <span className="h-1 w-1 rounded-full bg-emerald-500" />
                        </div>
                        <div
                          className="mt-1.5 h-1.5 w-8 rounded-full"
                          style={{ backgroundColor: 'var(--system-accent)' }}
                        />
                      </div>
                    </div>
                  )}
                </div>
                <div>
                  <span
                    className={`block text-xs font-medium ${
                      isActive
                        ? 'text-slate-950 dark:text-white'
                        : 'text-slate-600 dark:text-neutral-300'
                    }`}
                  >
                    {opt.label}
                  </span>
                  <span className="hidden sm:block text-[10px] text-slate-400 dark:text-neutral-500">
                    {opt.description}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Liquid / Translucent Glass Appearance */}
      <section className="rounded-xl border border-black/[0.08] dark:border-white/[0.09] bg-white/80 dark:bg-white/[0.04] p-4 space-y-3">
        <div>
          <h3 className="text-[13px] font-semibold text-slate-900 dark:text-white">
            Surface Glass Appearance
          </h3>
          <p className="text-[11px] text-slate-500 dark:text-neutral-400 mt-0.5">
            Adjust translucency across menu bar, popovers, and translucent panels.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {GLASS_OPTIONS.map((opt) => {
            const isSelected = glassAppearance === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setGlassAppearance(opt.id)}
                aria-pressed={isSelected}
                className={`flex items-start gap-3 rounded-lg border p-3 text-left transition-colors cursor-pointer focus-visible:outline-none ${
                  isSelected
                    ? 'border-[var(--system-accent)] bg-[var(--system-accent-soft)]'
                    : 'border-black/10 dark:border-white/10 hover:bg-black/[0.03] dark:hover:bg-white/[0.05]'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                    isSelected
                      ? 'border-[var(--system-accent)] bg-[var(--system-accent)] text-[var(--system-accent-contrast)]'
                      : 'border-black/25 dark:border-white/25'
                  }`}
                >
                  {isSelected && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">
                    {opt.label}
                  </div>
                  <p className="text-[11px] leading-snug text-slate-500 dark:text-neutral-400 mt-0.5">
                    {opt.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Accent Colour & Text Highlight Colour */}
      <section className="rounded-xl border border-black/[0.08] dark:border-white/[0.09] bg-white/80 dark:bg-white/[0.04] divide-y divide-black/[0.06] dark:divide-white/[0.07]">
        {/* Accent Colour Row */}
        <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-[13px] font-semibold text-slate-900 dark:text-white">
              Accent colour
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-neutral-400 mt-0.5">
              Applies to active navigation, controls, focus rings, and toggles.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {ACCENT_SWATCHES.map((sw) =>
              renderSwatch(
                sw.id,
                sw.hex,
                sw.label,
                accentColor === sw.id,
                () => setAccentColor(sw.id),
                sw.id === 'auto'
              )
            )}
          </div>
        </div>

        {/* Text Highlight Colour Row */}
        <div className="p-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-[13px] font-semibold text-slate-900 dark:text-white">
                Text highlight colour
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-neutral-400 mt-0.5">
                Customizes text selection highlight across documents and windows.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {ACCENT_SWATCHES.map((sw) =>
                renderSwatch(
                  sw.id,
                  sw.hex,
                  `Highlight: ${sw.label}`,
                  textHighlightColor === sw.id,
                  () => setTextHighlightColor(sw.id),
                  sw.id === 'auto'
                )
              )}
            </div>
          </div>

          <div className="rounded-lg border border-dashed border-black/15 dark:border-white/15 bg-black/[0.02] dark:bg-white/[0.02] px-3 py-2 text-[11px] text-slate-600 dark:text-neutral-300 select-text">
            Tip: Drag to highlight this sentence to preview your active text selection colour.
          </div>
        </div>
      </section>

      {/* 4. Reset Appearance */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={resetAppearance}
          className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 dark:border-white/15 bg-white/80 dark:bg-white/[0.06] hover:bg-slate-100 dark:hover:bg-white/[0.1] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-neutral-200 transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Appearance to Default</span>
        </button>
      </div>
    </div>
  );
};

export default AppearanceSettings;
