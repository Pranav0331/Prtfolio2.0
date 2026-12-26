export type ThemeMode = 'auto' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';
export type GlassAppearance = 'clear' | 'tinted';

export type AccentColorId =
  | 'auto'
  | 'blue'
  | 'purple'
  | 'pink'
  | 'red'
  | 'orange'
  | 'yellow'
  | 'green'
  | 'graphite';

export type SettingsPageId = 'appearance' | 'wallpaper' | 'lock-screen' | 'about';
export type ClockFormat = '12h' | '24h';

export type WallpaperSelection =
  | { kind: 'featured'; id: string }
  | { kind: 'solid'; id: string }
  | { kind: 'custom' };

export interface CustomWallpaperMeta {
  name: string;
  width: number;
  height: number;
  byteSize: number;
  updatedAt: number;
}

export interface FeaturedWallpaperItem {
  id: string;
  name: string;
  description: string;
  fullUrl: string;
  thumbUrl: string;
  lockScreenUrl?: string;
  lockScreenObjectPosition?: string;
  fallbackGradient: string;
  objectPosition?: string;
  isLightTone?: boolean;
}

export interface SolidWallpaperItem {
  id: string;
  name: string;
  hex: string;
  isLightTone?: boolean;
}

export interface AccentSwatchConfig {
  id: AccentColorId;
  label: string;
  hex: string;
  hoverHex: string;
  softRgba: string;
  selectionRgba: string;
  contrastText: string;
}

export interface PersistedSettingsState {
  themeMode: ThemeMode;
  glassAppearance: GlassAppearance;
  accentColor: AccentColorId;
  textHighlightColor: AccentColorId;
  wallpaperSelection: WallpaperSelection;
  showWallpaperOnDesktop: boolean;
  displayBrightness: number;
  lockScreenShowDate: boolean;
  lockScreenShowAvatar: boolean;
  clockFormat: ClockFormat;
  lastSettingsPage: SettingsPageId;
  customWallpaperMeta: CustomWallpaperMeta | null;
}

export interface SettingsContextType {
  themeMode: ThemeMode;
  resolvedTheme: ResolvedTheme;
  glassAppearance: GlassAppearance;
  accentColor: AccentColorId;
  textHighlightColor: AccentColorId;
  resolvedAccent: AccentSwatchConfig;
  wallpaperSelection: WallpaperSelection;
  showWallpaperOnDesktop: boolean;
  displayBrightness: number;
  customWallpaperMeta: CustomWallpaperMeta | null;
  customWallpaperUrl: string | null;
  isLocked: boolean;
  lockScreenShowDate: boolean;
  lockScreenShowAvatar: boolean;
  clockFormat: ClockFormat;
  activeSettingsPage: SettingsPageId;
  canGoBack: boolean;
  canGoForward: boolean;
  setThemeMode: (mode: ThemeMode) => void;
  toggleQuickTheme: () => void;
  setGlassAppearance: (mode: GlassAppearance) => void;
  setAccentColor: (color: AccentColorId) => void;
  setTextHighlightColor: (color: AccentColorId) => void;
  resetAppearance: () => void;
  selectFeaturedWallpaper: (id: string) => void;
  selectSolidWallpaper: (id: string) => void;
  selectCustomWallpaper: () => void;
  setShowWallpaperOnDesktop: (show: boolean) => void;
  uploadCustomWallpaper: (file: File) => Promise<void>;
  removeCustomWallpaper: () => Promise<void>;
  resetWallpaper: () => void;
  setDisplayBrightness: (brightness: number) => void;
  lockScreen: () => void;
  unlockScreen: () => void;
  setLockScreenShowDate: (show: boolean) => void;
  setLockScreenShowAvatar: (show: boolean) => void;
  setClockFormat: (format: ClockFormat) => void;
  navigateSettingsPage: (page: SettingsPageId) => void;
  goBackSettingsPage: () => void;
  goForwardSettingsPage: () => void;
}
