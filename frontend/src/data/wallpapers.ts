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

export const FEATURED_WALLPAPERS: FeaturedWallpaperItem[] = [
  {
    id: 'original',
    name: 'Original',
    description: 'Default blue and violet layered abstract flow desktop artwork.',
    fullUrl: '/wallpapers/macos-abstract-flow.svg',
    fallbackUrl: '/wallpapers/macos-abstract-flow.webp',
    thumbUrl: '/wallpapers/original-thumb.webp',
    fallbackGradient:
      'radial-gradient(circle at 75% 25%, rgba(56, 189, 248, 0.25) 0%, transparent 55%), radial-gradient(circle at 25% 75%, rgba(124, 58, 237, 0.28) 0%, transparent 60%), linear-gradient(135deg, #050814 0%, #070f26 40%, #0d143b 75%, #14092d 100%)',
  },
  {
    id: 'ambient',
    name: 'Ambient',
    description: 'Deep purple and obsidian silk dunes crafted for low-glare contrast.',
    fullUrl: '/wallpapers/ambient.webp',
    thumbUrl: '/wallpapers/ambient-thumb.webp',
    fallbackGradient:
      'radial-gradient(circle at 72% 24%, rgba(147, 51, 234, 0.35) 0%, transparent 55%), linear-gradient(145deg, #080610 0%, #1b0a33 55%, #0a0514 100%)',
  },
  {
    id: 'horizon',
    name: 'Horizon',
    description: 'Blue and violet geometric translucent planes angled across the canvas.',
    fullUrl: '/wallpapers/horizon.webp',
    thumbUrl: '/wallpapers/horizon-thumb.webp',
    fallbackGradient:
      'linear-gradient(150deg, #0a1230 0%, #1d4ed8 55%, #7c3aed 100%)',
  },
  {
    id: 'nebula',
    name: 'Nebula',
    description: 'Soft pearlescent and cool slate sculpted waves suited for light themes.',
    fullUrl: '/wallpapers/nebula.webp',
    thumbUrl: '/wallpapers/nebula-thumb.webp',
    fallbackGradient:
      'linear-gradient(135deg, #e2e6ee 0%, #cfd6e3 50%, #f1f3f8 100%)',
    isLightTone: true,
  },
  {
    id: 'midnight',
    name: 'Midnight',
    description: 'Minimalist dark navy horizon tuned for distraction-free focus.',
    fullUrl: '/wallpapers/midnight.webp',
    thumbUrl: '/wallpapers/midnight-thumb.webp',
    fallbackGradient:
      'linear-gradient(160deg, #050a18 0%, #0f1d42 55%, #070d20 100%)',
  },
];

export const SOLID_WALLPAPERS: SolidWallpaperItem[] = [
  { id: 'black', name: 'Black', hex: '#07080C' },
  { id: 'graphite', name: 'Graphite', hex: '#2B2E36' },
  { id: 'navy', name: 'Navy', hex: '#0E1B38' },
  { id: 'purple', name: 'Purple', hex: '#291746' },
  { id: 'blue', name: 'Blue', hex: '#143B75' },
  { id: 'light-grey', name: 'Light grey', hex: '#D6DAE2', isLightTone: true },
];
