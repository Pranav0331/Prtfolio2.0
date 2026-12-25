import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  ACCENT_SWATCHES,
  DEFAULT_FEATURED_WALLPAPER_ID,
  FEATURED_WALLPAPERS,
  SOLID_WALLPAPERS,
  getAccentConfig,
} from '../data/wallpapers';
import {
  clearCustomWallpaperRecord,
  loadCustomWallpaperRecord,
  processAndSaveCustomWallpaper,
} from '../services/wallpaperStorage';
import type {
  AccentColorId,
  ClockFormat,
  GlassAppearance,
  PersistedSettingsState,
  ResolvedTheme,
  SettingsContextType,
  SettingsPageId,
  ThemeMode,
  WallpaperSelection,
} from '../types/settings.types';

const SETTINGS_STORAGE_KEY = 'portfolio-os-settings';
const LEGACY_THEME_KEY = 'portfolio-theme';

const VALID_THEME_MODES = new Set<ThemeMode>(['auto', 'light', 'dark']);
const VALID_GLASS_MODES = new Set<GlassAppearance>(['clear', 'tinted']);
const VALID_ACCENTS = new Set<AccentColorId>(ACCENT_SWATCHES.map((a) => a.id));
const VALID_PAGES = new Set<SettingsPageId>(['appearance', 'wallpaper', 'lock-screen', 'about']);

const DEFAULT_SETTINGS: PersistedSettingsState = {
  themeMode: 'dark',
  glassAppearance: 'clear',
  accentColor: 'auto',
  textHighlightColor: 'auto',
  wallpaperSelection: { kind: 'featured', id: DEFAULT_FEATURED_WALLPAPER_ID },
  showWallpaperOnDesktop: true,
  displayBrightness: 100,
  lockScreenShowDate: true,
  lockScreenShowAvatar: true,
  clockFormat: '12h',
  lastSettingsPage: 'appearance',
  customWallpaperMeta: null,
};

const getSystemPrefersDark = (): boolean => {
  if (typeof window === 'undefined' || !window.matchMedia) return true;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
};

const readInitialSettings = (): PersistedSettingsState => {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;

  let legacyTheme: ThemeMode | null = null;
  try {
    const rawLegacy = localStorage.getItem(LEGACY_THEME_KEY);
    if (rawLegacy === 'light' || rawLegacy === 'dark' || rawLegacy === 'auto') {
      legacyTheme = rawLegacy;
    }
  } catch {
    // Ignore storage read errors
  }

  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) {
      return legacyTheme ? { ...DEFAULT_SETTINGS, themeMode: legacyTheme } : DEFAULT_SETTINGS;
    }
    const parsed = JSON.parse(raw) as Partial<PersistedSettingsState>;

    const themeMode: ThemeMode = VALID_THEME_MODES.has(parsed.themeMode as ThemeMode)
      ? (parsed.themeMode as ThemeMode)
      : legacyTheme || DEFAULT_SETTINGS.themeMode;

    const glassAppearance: GlassAppearance = VALID_GLASS_MODES.has(
      parsed.glassAppearance as GlassAppearance
    )
      ? (parsed.glassAppearance as GlassAppearance)
      : DEFAULT_SETTINGS.glassAppearance;

    const accentColor: AccentColorId = VALID_ACCENTS.has(parsed.accentColor as AccentColorId)
      ? (parsed.accentColor as AccentColorId)
      : DEFAULT_SETTINGS.accentColor;

    const textHighlightColor: AccentColorId = VALID_ACCENTS.has(
      parsed.textHighlightColor as AccentColorId
    )
      ? (parsed.textHighlightColor as AccentColorId)
      : DEFAULT_SETTINGS.textHighlightColor;

    let wallpaperSelection: WallpaperSelection = DEFAULT_SETTINGS.wallpaperSelection;
    if (parsed.wallpaperSelection && typeof parsed.wallpaperSelection === 'object') {
      const ws = parsed.wallpaperSelection;
      if (
        ws.kind === 'featured' &&
        typeof ws.id === 'string' &&
        FEATURED_WALLPAPERS.some((f) => f.id === ws.id)
      ) {
        wallpaperSelection = { kind: 'featured', id: ws.id };
      } else if (
        ws.kind === 'solid' &&
        typeof ws.id === 'string' &&
        SOLID_WALLPAPERS.some((s) => s.id === ws.id)
      ) {
        wallpaperSelection = { kind: 'solid', id: ws.id };
      } else if (ws.kind === 'custom') {
        wallpaperSelection = { kind: 'custom' };
      }
    }

    const displayBrightness =
      typeof parsed.displayBrightness === 'number' &&
      Number.isFinite(parsed.displayBrightness)
        ? Math.max(30, Math.min(100, Math.round(parsed.displayBrightness)))
        : DEFAULT_SETTINGS.displayBrightness;

    const clockFormat: ClockFormat = parsed.clockFormat === '24h' ? '24h' : '12h';
    const lastSettingsPage: SettingsPageId = VALID_PAGES.has(
      parsed.lastSettingsPage as SettingsPageId
    )
      ? (parsed.lastSettingsPage as SettingsPageId)
      : 'appearance';

    return {
      themeMode,
      glassAppearance,
      accentColor,
      textHighlightColor,
      wallpaperSelection,
      showWallpaperOnDesktop:
        typeof parsed.showWallpaperOnDesktop === 'boolean'
          ? parsed.showWallpaperOnDesktop
          : true,
      displayBrightness,
      lockScreenShowDate:
        typeof parsed.lockScreenShowDate === 'boolean' ? parsed.lockScreenShowDate : true,
      lockScreenShowAvatar:
        typeof parsed.lockScreenShowAvatar === 'boolean' ? parsed.lockScreenShowAvatar : true,
      clockFormat,
      lastSettingsPage,
      customWallpaperMeta:
        parsed.customWallpaperMeta && typeof parsed.customWallpaperMeta.name === 'string'
          ? parsed.customWallpaperMeta
          : null,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
};

export const SettingsContext = createContext<SettingsContextType | null>(null);

export const SettingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<PersistedSettingsState>(readInitialSettings);
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(getSystemPrefersDark);
  const [isLocked, setIsLocked] = useState<boolean>(false);
  const [customWallpaperUrl, setCustomWallpaperUrl] = useState<string | null>(null);
  const activeObjectUrlRef = useRef<string | null>(null);

  // Page navigation history inside System Settings
  const [pageHistory, setPageHistory] = useState<SettingsPageId[]>([
    settings.lastSettingsPage,
  ]);
  const [historyIndex, setHistoryIndex] = useState<number>(0);

  const activeSettingsPage = pageHistory[historyIndex] || 'appearance';

  // Sync OS prefers-color-scheme updates
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => setSystemPrefersDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const resolvedTheme: ResolvedTheme = useMemo(() => {
    if (settings.themeMode === 'auto') {
      return systemPrefersDark ? 'dark' : 'light';
    }
    return settings.themeMode;
  }, [settings.themeMode, systemPrefersDark]);

  const resolvedAccent = useMemo(
    () => getAccentConfig(settings.accentColor),
    [settings.accentColor]
  );

  const resolvedHighlight = useMemo(() => {
    const id =
      settings.textHighlightColor === 'auto'
        ? settings.accentColor
        : settings.textHighlightColor;
    return getAccentConfig(id);
  }, [settings.textHighlightColor, settings.accentColor]);

  // Apply root classes & CSS variables immediately
  useEffect(() => {
    const root = document.documentElement;
    if (resolvedTheme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }

    root.setAttribute('data-glass', settings.glassAppearance);
    const isDefaultBlue =
      resolvedAccent.id === 'auto' || resolvedAccent.id === 'blue';
    const effectiveAccentHex =
      resolvedTheme === 'dark' && isDefaultBlue ? '#0A84FF' : resolvedAccent.hex;
    const effectiveHoverHex =
      resolvedTheme === 'dark' && isDefaultBlue ? '#0071E3' : resolvedAccent.hoverHex;
    const effectiveSoftRgba =
      resolvedTheme === 'dark' && isDefaultBlue
        ? 'rgba(10, 132, 255, 0.18)'
        : resolvedAccent.softRgba;

    root.style.setProperty('--system-accent', effectiveAccentHex);
    root.style.setProperty('--system-accent-hover', effectiveHoverHex);
    root.style.setProperty('--system-accent-soft', effectiveSoftRgba);
    root.style.setProperty('--system-accent-contrast', resolvedAccent.contrastText);
    root.style.setProperty('--system-selection-bg', resolvedHighlight.selectionRgba);
  }, [resolvedTheme, settings.glassAppearance, resolvedAccent, resolvedHighlight]);

  // Persist settings metadata to localStorage cleanly
  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
      localStorage.setItem(LEGACY_THEME_KEY, settings.themeMode);
    } catch {
      // Ignore quota / privacy mode write errors
    }
  }, [settings]);

  // Load persisted custom wallpaper blob from IndexedDB on mount if needed & revoke on unmount
  useEffect(() => {
    let cancelled = false;
    loadCustomWallpaperRecord().then((record) => {
      if (cancelled) return;
      if (record) {
        const nextUrl = URL.createObjectURL(record.blob);
        activeObjectUrlRef.current = nextUrl;
        setCustomWallpaperUrl(nextUrl);
        setSettings((prev) => ({ ...prev, customWallpaperMeta: record.meta }));
      } else {
        setSettings((prev) => {
          if (prev.wallpaperSelection.kind === 'custom') {
            return {
              ...prev,
              wallpaperSelection: DEFAULT_SETTINGS.wallpaperSelection,
              customWallpaperMeta: null,
            };
          }
          return prev.customWallpaperMeta ? { ...prev, customWallpaperMeta: null } : prev;
        });
      }
    });

    return () => {
      cancelled = true;
      if (activeObjectUrlRef.current) {
        URL.revokeObjectURL(activeObjectUrlRef.current);
        activeObjectUrlRef.current = null;
      }
    };
  }, []);

  const setThemeMode = useCallback((themeMode: ThemeMode) => {
    setSettings((prev) => ({ ...prev, themeMode }));
  }, []);

  const toggleQuickTheme = useCallback(() => {
    setSettings((prev) => {
      const currentResolved =
        prev.themeMode === 'auto'
          ? getSystemPrefersDark()
            ? 'dark'
            : 'light'
          : prev.themeMode;
      return {
        ...prev,
        themeMode: currentResolved === 'dark' ? 'light' : 'dark',
      };
    });
  }, []);

  const setGlassAppearance = useCallback((glassAppearance: GlassAppearance) => {
    setSettings((prev) => ({ ...prev, glassAppearance }));
  }, []);

  const setAccentColor = useCallback((accentColor: AccentColorId) => {
    setSettings((prev) => ({ ...prev, accentColor }));
  }, []);

  const setTextHighlightColor = useCallback((textHighlightColor: AccentColorId) => {
    setSettings((prev) => ({ ...prev, textHighlightColor }));
  }, []);

  const resetAppearance = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      themeMode: DEFAULT_SETTINGS.themeMode,
      glassAppearance: DEFAULT_SETTINGS.glassAppearance,
      accentColor: DEFAULT_SETTINGS.accentColor,
      textHighlightColor: DEFAULT_SETTINGS.textHighlightColor,
    }));
  }, []);

  const selectFeaturedWallpaper = useCallback((id: string) => {
    setSettings((prev) => ({
      ...prev,
      wallpaperSelection: { kind: 'featured', id },
      showWallpaperOnDesktop: true,
    }));
  }, []);

  const selectSolidWallpaper = useCallback((id: string) => {
    setSettings((prev) => ({
      ...prev,
      wallpaperSelection: { kind: 'solid', id },
      showWallpaperOnDesktop: true,
    }));
  }, []);

  const selectCustomWallpaper = useCallback(() => {
    if (!activeObjectUrlRef.current) return;
    setSettings((prev) => ({
      ...prev,
      wallpaperSelection: { kind: 'custom' },
      showWallpaperOnDesktop: true,
    }));
  }, []);

  const setShowWallpaperOnDesktop = useCallback((showWallpaperOnDesktop: boolean) => {
    setSettings((prev) => ({ ...prev, showWallpaperOnDesktop }));
  }, []);

  const uploadCustomWallpaper = useCallback(async (file: File) => {
    const { blob, meta } = await processAndSaveCustomWallpaper(file);
    if (activeObjectUrlRef.current) {
      URL.revokeObjectURL(activeObjectUrlRef.current);
    }
    const nextUrl = URL.createObjectURL(blob);
    activeObjectUrlRef.current = nextUrl;
    setCustomWallpaperUrl(nextUrl);
    setSettings((prev) => ({
      ...prev,
      customWallpaperMeta: meta,
      wallpaperSelection: { kind: 'custom' },
      showWallpaperOnDesktop: true,
    }));
  }, []);

  const removeCustomWallpaper = useCallback(async () => {
    await clearCustomWallpaperRecord();
    if (activeObjectUrlRef.current) {
      URL.revokeObjectURL(activeObjectUrlRef.current);
      activeObjectUrlRef.current = null;
    }
    setCustomWallpaperUrl(null);
    setSettings((prev) => ({
      ...prev,
      customWallpaperMeta: null,
      wallpaperSelection:
        prev.wallpaperSelection.kind === 'custom'
          ? DEFAULT_SETTINGS.wallpaperSelection
          : prev.wallpaperSelection,
    }));
  }, []);

  const resetWallpaper = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      wallpaperSelection: DEFAULT_SETTINGS.wallpaperSelection,
      showWallpaperOnDesktop: true,
    }));
  }, []);

  const setDisplayBrightness = useCallback((value: number) => {
    const clamped = Math.max(30, Math.min(100, Math.round(value)));
    setSettings((prev) => ({ ...prev, displayBrightness: clamped }));
  }, []);

  const lockScreen = useCallback(() => setIsLocked(true), []);
  const unlockScreen = useCallback(() => setIsLocked(false), []);

  const setLockScreenShowDate = useCallback((lockScreenShowDate: boolean) => {
    setSettings((prev) => ({ ...prev, lockScreenShowDate }));
  }, []);

  const setLockScreenShowAvatar = useCallback((lockScreenShowAvatar: boolean) => {
    setSettings((prev) => ({ ...prev, lockScreenShowAvatar }));
  }, []);

  const setClockFormat = useCallback((clockFormat: ClockFormat) => {
    setSettings((prev) => ({ ...prev, clockFormat }));
  }, []);

  const navigateSettingsPage = useCallback(
    (page: SettingsPageId) => {
      setPageHistory((prev) => {
        const current = prev[historyIndex];
        if (current === page) return prev;
        const sliced = prev.slice(0, historyIndex + 1);
        const updated = [...sliced, page];
        setHistoryIndex(updated.length - 1);
        return updated;
      });
      setSettings((prev) => ({ ...prev, lastSettingsPage: page }));
    },
    [historyIndex]
  );

  const goBackSettingsPage = useCallback(() => {
    setHistoryIndex((idx) => {
      const next = Math.max(0, idx - 1);
      const target = pageHistory[next];
      if (target) {
        setSettings((prev) => ({ ...prev, lastSettingsPage: target }));
      }
      return next;
    });
  }, [pageHistory]);

  const goForwardSettingsPage = useCallback(() => {
    setHistoryIndex((idx) => {
      const next = Math.min(pageHistory.length - 1, idx + 1);
      const target = pageHistory[next];
      if (target) {
        setSettings((prev) => ({ ...prev, lastSettingsPage: target }));
      }
      return next;
    });
  }, [pageHistory]);

  const value = useMemo<SettingsContextType>(
    () => ({
      themeMode: settings.themeMode,
      resolvedTheme,
      glassAppearance: settings.glassAppearance,
      accentColor: settings.accentColor,
      textHighlightColor: settings.textHighlightColor,
      resolvedAccent,
      wallpaperSelection: settings.wallpaperSelection,
      showWallpaperOnDesktop: settings.showWallpaperOnDesktop,
      displayBrightness: settings.displayBrightness,
      customWallpaperMeta: settings.customWallpaperMeta,
      customWallpaperUrl,
      isLocked,
      lockScreenShowDate: settings.lockScreenShowDate,
      lockScreenShowAvatar: settings.lockScreenShowAvatar,
      clockFormat: settings.clockFormat,
      activeSettingsPage,
      canGoBack: historyIndex > 0,
      canGoForward: historyIndex < pageHistory.length - 1,
      setThemeMode,
      toggleQuickTheme,
      setGlassAppearance,
      setAccentColor,
      setTextHighlightColor,
      resetAppearance,
      selectFeaturedWallpaper,
      selectSolidWallpaper,
      selectCustomWallpaper,
      setShowWallpaperOnDesktop,
      uploadCustomWallpaper,
      removeCustomWallpaper,
      resetWallpaper,
      setDisplayBrightness,
      lockScreen,
      unlockScreen,
      setLockScreenShowDate,
      setLockScreenShowAvatar,
      setClockFormat,
      navigateSettingsPage,
      goBackSettingsPage,
      goForwardSettingsPage,
    }),
    [
      settings,
      resolvedTheme,
      resolvedAccent,
      customWallpaperUrl,
      isLocked,
      activeSettingsPage,
      historyIndex,
      pageHistory.length,
      setThemeMode,
      toggleQuickTheme,
      setGlassAppearance,
      setAccentColor,
      setTextHighlightColor,
      resetAppearance,
      selectFeaturedWallpaper,
      selectSolidWallpaper,
      selectCustomWallpaper,
      setShowWallpaperOnDesktop,
      uploadCustomWallpaper,
      removeCustomWallpaper,
      resetWallpaper,
      setDisplayBrightness,
      lockScreen,
      unlockScreen,
      setLockScreenShowDate,
      setLockScreenShowAvatar,
      setClockFormat,
      navigateSettingsPage,
      goBackSettingsPage,
      goForwardSettingsPage,
    ]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
};

export const useSettings = (): SettingsContextType => {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error('useSettings must be used inside a SettingsProvider');
  }
  return ctx;
};
