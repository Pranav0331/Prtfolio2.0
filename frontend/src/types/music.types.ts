export type RepeatMode = 'off' | 'all' | 'one';

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  album?: string;
  cover: string;
  fallbackGradient?: string;
  audioSrc: string;
  duration?: number; // duration in seconds
  accentColor?: string;
}

export interface AudioPlayerState {
  currentTrack: MusicTrack | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number; // 0.0 to 1.0
  isMuted: boolean;
  isLoading: boolean;
  error: string | null;
  repeatMode: RepeatMode;
  isShuffled: boolean;
}

export interface UseAudioPlayerReturn extends AudioPlayerState {
  play: () => Promise<void>;
  pause: () => void;
  togglePlayPause: () => void;
  playTrack: (track: MusicTrack) => Promise<void>;
  selectTrack: (track: MusicTrack) => void;
  nextTrack: () => void;
  prevTrack: () => void;
  seek: (time: number) => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
  toggleRepeat: () => void;
  toggleShuffle: () => void;
  tracks: MusicTrack[];
  currentTrackIndex: number;
}

export interface MusicWidgetProps {
  onExpandPlayer?: () => void;
  className?: string;
}

export interface MusicPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
  embedded?: boolean;
}

export interface EqualizerProps {
  isPlaying: boolean;
  barsCount?: number;
  className?: string;
}

export interface MusicProgressProps {
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
  disabled?: boolean;
  className?: string;
}

export interface MusicControlsProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  isShuffled?: boolean;
  onToggleShuffle?: () => void;
  repeatMode?: RepeatMode;
  onToggleRepeat?: () => void;
  disabled?: boolean;
  compact?: boolean;
  className?: string;
}

export interface MusicLibraryProps {
  tracks: MusicTrack[];
  currentTrackId?: string;
  isPlaying: boolean;
  onSelectTrack: (track: MusicTrack) => void;
  className?: string;
}

