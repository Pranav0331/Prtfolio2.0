import type {
  AccentColorId,
  AccentSwatchConfig,
  FeaturedWallpaperItem,
  SolidWallpaperItem,
} from '../types/settings.types';

const DEFAULT_ACCENT_SWATCH: AccentSwatchConfig = {
  id: 'auto',
  label: 'Multicolour / Auto',
  hex: '#007AFF',
  hoverHex: '#0062CC',
  softRgba: 'rgba(0, 122, 255, 0.16)',
  selectionRgba: 'rgba(0, 122, 255, 0.30)',
  contrastText: '#FFFFFF',
};

export const ACCENT_SWATCHES: AccentSwatchConfig[] = [
  DEFAULT_ACCENT_SWATCH,
  {
    id: 'blue',
    label: 'Blue',
    hex: '#007AFF',
    hoverHex: '#0062CC',
    softRgba: 'rgba(0, 122, 255, 0.16)',
    selectionRgba: 'rgba(0, 122, 255, 0.30)',
    contrastText: '#FFFFFF',
  },
  {
    id: 'purple',
    label: 'Purple',
    hex: '#AF52DE',
    hoverHex: '#9333EA',
    softRgba: 'rgba(175, 82, 222, 0.18)',
    selectionRgba: 'rgba(175, 82, 222, 0.32)',
    contrastText: '#FFFFFF',
  },
  {
    id: 'pink',
    label: 'Pink',
    hex: '#FF2D55',
    hoverHex: '#E11D48',
    softRgba: 'rgba(255, 45, 85, 0.18)',
    selectionRgba: 'rgba(255, 45, 85, 0.30)',
    contrastText: '#FFFFFF',
  },
  {
    id: 'red',
    label: 'Red',
    hex: '#FF3B30',
    hoverHex: '#DC2626',
    softRgba: 'rgba(255, 59, 48, 0.18)',
    selectionRgba: 'rgba(255, 59, 48, 0.30)',
    contrastText: '#FFFFFF',
  },
  {
    id: 'orange',
    label: 'Orange',
    hex: '#FF9500',
    hoverHex: '#EA580C',
    softRgba: 'rgba(255, 149, 0, 0.18)',
    selectionRgba: 'rgba(255, 149, 0, 0.32)',
    contrastText: '#111827',
  },
  {
    id: 'yellow',
    label: 'Yellow',
    hex: '#FFCC00',
    hoverHex: '#CA8A04',
    softRgba: 'rgba(255, 204, 0, 0.22)',
    selectionRgba: 'rgba(255, 204, 0, 0.35)',
    contrastText: '#111827',
  },
  {
    id: 'green',
    label: 'Green',
    hex: '#34C759',
    hoverHex: '#16A34A',
    softRgba: 'rgba(52, 199, 89, 0.18)',
    selectionRgba: 'rgba(52, 199, 89, 0.32)',
    contrastText: '#052E16',
  },
  {
    id: 'graphite',
    label: 'Graphite',
    hex: '#6E7380',
    hoverHex: '#525661',
    softRgba: 'rgba(110, 115, 128, 0.20)',
    selectionRgba: 'rgba(110, 115, 128, 0.32)',
    contrastText: '#FFFFFF',
  },
];

export const getAccentConfig = (id: AccentColorId): AccentSwatchConfig =>
  ACCENT_SWATCHES.find((item) => item.id === id) ?? DEFAULT_ACCENT_SWATCH;

export const DEFAULT_FEATURED_WALLPAPER_ID = 'pm-signature';

const PM_SIGNATURE_WALLPAPER: FeaturedWallpaperItem = {
  id: 'pm-signature',
  name: 'PM Signature',
  description: 'Deep midnight blue light-wave backdrop featuring the right-aligned PM monogram.',
  fullUrl: '/assets/wallpapers/pm-signature.webp',
  thumbUrl: '/assets/wallpapers/pm-signature-thumb.webp',
  lockScreenUrl: '/assets/wallpapers/pm-signature-lock.webp',
  lockScreenObjectPosition: '50% 47%',
  objectPosition: '68% 48%',
  fallbackGradient:
    'linear-gradient(145deg, #020814 0%, #071936 52%, #020a18 100%)',
};

export const getDefaultFeaturedWallpaper = (): FeaturedWallpaperItem =>
  FEATURED_WALLPAPERS.find((w) => w.id === DEFAULT_FEATURED_WALLPAPER_ID) ??
  PM_SIGNATURE_WALLPAPER;

export const FEATURED_WALLPAPERS: FeaturedWallpaperItem[] = [
  {
    id: 'apple-glow',
    name: 'Apple Glow',
    description: 'Cinematic alpine twilight lake reflecting a glowing cyan-lit Apple silhouette.',
    fullUrl: '/assets/wallpapers/apple-glow.webp',
    thumbUrl: '/assets/wallpapers/apple-glow-thumb.webp',
    objectPosition: '50% 45%',
    fallbackGradient:
      'linear-gradient(160deg, #1b0b2e 0%, #5c2751 45%, #120e24 100%)',
  },
  {
    id: 'neon-pro',
    name: 'Neon Pro',
    description: 'Deep obsidian canvas with sweeping electric blue, magenta, and amber neon ribbons.',
    fullUrl: '/assets/wallpapers/neon-pro.webp',
    thumbUrl: '/assets/wallpapers/neon-pro-thumb.webp',
    objectPosition: '50% 50%',
    fallbackGradient:
      'linear-gradient(145deg, #040409 0%, #150d2a 55%, #06060c 100%)',
  },
  {
    id: 'developer-dog',
    name: 'Developer Dog',
    description: 'Bespectacled Golden Retriever coding at a bright studio desk framed clear of widgets.',
    fullUrl: '/assets/wallpapers/developer-dog.webp',
    thumbUrl: '/assets/wallpapers/developer-dog-thumb.webp',
    objectPosition: '68% 42%',
    fallbackGradient:
      'linear-gradient(135deg, #dfe4ea 0%, #c8ccd4 60%, #a59888 100%)',
    isLightTone: true,
  },
  {
    id: 'liquid-glass',
    name: 'Liquid Glass',
    description: 'Refractive vertical glass capsules layered over purple, electric blue, and mint hues.',
    fullUrl: '/assets/wallpapers/liquid-glass.webp',
    thumbUrl: '/assets/wallpapers/liquid-glass-thumb.webp',
    objectPosition: '50% 50%',
    fallbackGradient:
      'linear-gradient(145deg, #1a0b38 0%, #1e40af 52%, #1d5d6e 100%)',
  },
  PM_SIGNATURE_WALLPAPER,
];

export const SOLID_WALLPAPERS: SolidWallpaperItem[] = [
  { id: 'black', name: 'Black', hex: '#07080C' },
  { id: 'graphite', name: 'Graphite', hex: '#2B2E36' },
  { id: 'navy', name: 'Navy', hex: '#0E1B38' },
  { id: 'purple', name: 'Purple', hex: '#291746' },
  { id: 'blue', name: 'Blue', hex: '#143B75' },
  { id: 'light-grey', name: 'Light grey', hex: '#D6DAE2', isLightTone: true },
];
