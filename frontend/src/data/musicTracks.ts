import type { MusicTrack } from '../types/music.types';

export const MUSIC_TRACKS: MusicTrack[] = [
  {
    id: 'midnight-coding',
    title: 'Midnight Coding',
    artist: 'Pranav Mathur',
    album: 'Developer Waves, Vol. 1',
    cover: '/assets/music/cover/midnight-coding.svg',
    fallbackGradient: 'from-blue-600 via-indigo-600 to-purple-700',
    audioSrc: '/assets/music/tracks/midnight-coding.wav',
    duration: 16,
    accentColor: '#818cf8',
  },
  {
    id: 'silicon-sunset',
    title: 'Silicon Valley Sunset',
    artist: 'Pranav Mathur',
    album: 'Developer Waves, Vol. 1',
    cover: '/assets/music/cover/silicon-sunset.svg',
    fallbackGradient: 'from-pink-600 via-rose-600 to-amber-500',
    audioSrc: '/assets/music/tracks/silicon-sunset.wav',
    duration: 16,
    accentColor: '#f97316',
  },
  {
    id: 'deep-focus',
    title: 'Deep Focus Flow',
    artist: 'Pranav Mathur',
    album: 'Algorithmic Mindset',
    cover: '/assets/music/cover/deep-focus.svg',
    fallbackGradient: 'from-teal-600 via-emerald-600 to-cyan-600',
    audioSrc: '/assets/music/tracks/deep-focus.wav',
    duration: 18,
    accentColor: '#2dd4bf',
  },
  {
    id: 'electric-horizon',
    title: 'Electric Horizon',
    artist: 'Pranav Mathur',
    album: 'Future Terminal',
    cover: '/assets/music/cover/electric-horizon.svg',
    fallbackGradient: 'from-cyan-600 via-blue-600 to-indigo-800',
    audioSrc: '/assets/music/tracks/electric-horizon.wav',
    duration: 16,
    accentColor: '#38bdf8',
  },
];

