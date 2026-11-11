import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from 'react';
import { MUSIC_TRACKS } from '../data/musicTracks';
import type {
  MusicTrack,
  UseAudioPlayerReturn,
  RepeatMode,
} from '../types/music.types';

const MusicContext = createContext<UseAudioPlayerReturn | null>(null);

const VOLUME_STORAGE_KEY = 'portfolio_music_volume';
const MUTED_STORAGE_KEY = 'portfolio_music_muted';

export const MusicProvider: React.FC<{
  children: React.ReactNode;
  initialTracks?: MusicTrack[];
}> = ({ children, initialTracks = MUSIC_TRACKS }) => {
  const [tracks] = useState<MusicTrack[]>(initialTracks);
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(() => {
    return initialTracks[0]?.duration || 0;
  });
  const [volume, setVolumeState] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(VOLUME_STORAGE_KEY);
      if (saved !== null) {
        const parsed = parseFloat(saved);
        if (!isNaN(parsed) && parsed >= 0 && parsed <= 1) return parsed;
      }
    }
    return 0.75;
  });
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(MUTED_STORAGE_KEY) === 'true';
    }
    return false;
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>('all');
  const [isShuffled, setIsShuffled] = useState<boolean>(false);

  // Single shared HTMLAudioElement reference
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack = useMemo(() => tracks[currentTrackIndex] || null, [tracks, currentTrackIndex]);

  // Initialize Audio instance once
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audio.volume = isMuted ? 0 : volume;
    audioRef.current = audio;

    const handleLoadedMetadata = () => {
      if (audio.duration && !isNaN(audio.duration) && isFinite(audio.duration)) {
        setDuration(audio.duration);
      }
      setIsLoading(false);
      setError(null);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleWaiting = () => {
      setIsLoading(true);
    };

    const handleCanPlay = () => {
      setIsLoading(false);
    };

    const handlePlay = () => {
      setIsPlaying(true);
      setError(null);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    const handleAudioError = () => {
      setIsLoading(false);
      setIsPlaying(false);
      setError('Unable to load audio track. Please verify file format.');
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('error', handleAudioError);

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('error', handleAudioError);
      audio.src = '';
      audioRef.current = null;
    };
  }, []);

  // Sync active track source when currentTrack changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    setError(null);
    setCurrentTime(0);
    setDuration(currentTrack.duration || 0);

    const prevSrc = audio.getAttribute('src');
    if (prevSrc !== currentTrack.audioSrc) {
      audio.src = currentTrack.audioSrc;
      audio.load();

      if (isPlaying) {
        setIsLoading(true);
        audio
          .play()
          .catch((err) => {
            console.warn('Playback error on track switch:', err);
            setIsPlaying(false);
            setIsLoading(false);
            setError('Playback interrupted or blocked by browser.');
          });
      }
    }
  }, [currentTrack]);

  // Sync volume & muted state with audio element
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  // Play handler
  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    if (!audio.src || !audio.src.includes(currentTrack.audioSrc)) {
      audio.src = currentTrack.audioSrc;
      audio.load();
    }

    try {
      setIsLoading(true);
      setError(null);
      await audio.play();
      setIsPlaying(true);
    } catch (err: unknown) {
      console.warn('Audio play failed:', err);
      setIsPlaying(false);
      setError('Autoplay restricted or audio source unavailable.');
    } finally {
      setIsLoading(false);
    }
  }, [currentTrack]);

  // Pause handler
  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setIsPlaying(false);
  }, []);

  // Toggle play/pause
  const togglePlayPause = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, play, pause]);

  // Play specific track
  const playTrack = useCallback(
    async (track: MusicTrack) => {
      const index = tracks.findIndex((t) => t.id === track.id);
      if (index !== -1) {
        setCurrentTrackIndex(index);
      }
      const audio = audioRef.current;
      if (!audio) return;

      audio.src = track.audioSrc;
      audio.load();
      try {
        setIsLoading(true);
        setError(null);
        await audio.play();
        setIsPlaying(true);
      } catch (err) {
        console.warn('Play track failed:', err);
        setIsPlaying(false);
        setError('Failed to play selected track.');
      } finally {
        setIsLoading(false);
      }
    },
    [tracks]
  );

  // Select track without auto-playing immediately
  const selectTrack = useCallback(
    (track: MusicTrack) => {
      const index = tracks.findIndex((t) => t.id === track.id);
      if (index !== -1) {
        setCurrentTrackIndex(index);
      }
    },
    [tracks]
  );

  // Next track handler
  const nextTrack = useCallback(() => {
    if (tracks.length === 0) return;

    if (isShuffled && tracks.length > 1) {
      let nextIndex = Math.floor(Math.random() * tracks.length);
      while (nextIndex === currentTrackIndex && tracks.length > 1) {
        nextIndex = Math.floor(Math.random() * tracks.length);
      }
      setCurrentTrackIndex(nextIndex);
      return;
    }

    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
  }, [tracks.length, isShuffled, currentTrackIndex]);

  // Previous track handler
  const prevTrack = useCallback(() => {
    const audio = audioRef.current;
    // If more than 3 seconds in, restart current track
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      setCurrentTime(0);
      return;
    }

    if (tracks.length === 0) return;
    setCurrentTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
  }, [tracks.length]);

  // Track ended handler
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => {
      if (repeatMode === 'one') {
        audio.currentTime = 0;
        audio.play().catch(() => setIsPlaying(false));
      } else if (repeatMode === 'all') {
        nextTrack();
      } else {
        // Repeat off
        if (currentTrackIndex < tracks.length - 1) {
          nextTrack();
        } else {
          setIsPlaying(false);
          setCurrentTime(0);
          audio.currentTime = 0;
        }
      }
    };

    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('ended', handleEnded);
    };
  }, [repeatMode, nextTrack, currentTrackIndex, tracks.length]);

  // Seek handler
  const seek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const clampedTime = Math.max(0, Math.min(time, audio.duration || Infinity));
    audio.currentTime = clampedTime;
    setCurrentTime(clampedTime);
  }, []);

  // Volume handler
  const setVolume = useCallback((newVolume: number) => {
    const clamped = Math.max(0, Math.min(1, newVolume));
    setVolumeState(clamped);
    if (clamped > 0 && isMuted) {
      setIsMuted(false);
      localStorage.setItem(MUTED_STORAGE_KEY, 'false');
    }
    localStorage.setItem(VOLUME_STORAGE_KEY, clamped.toString());
  }, [isMuted]);

  // Mute toggle handler
  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      localStorage.setItem(MUTED_STORAGE_KEY, next.toString());
      return next;
    });
  }, []);

  // Repeat toggle handler
  const toggleRepeat = useCallback(() => {
    setRepeatMode((prev) => {
      if (prev === 'off') return 'all';
      if (prev === 'all') return 'one';
      return 'off';
    });
  }, []);

  // Shuffle toggle handler
  const toggleShuffle = useCallback(() => {
    setIsShuffled((prev) => !prev);
  }, []);

  const value: UseAudioPlayerReturn = {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    isLoading,
    error,
    repeatMode,
    isShuffled,
    play,
    pause,
    togglePlayPause,
    playTrack,
    selectTrack,
    nextTrack,
    prevTrack,
    seek,
    setVolume,
    toggleMute,
    toggleRepeat,
    toggleShuffle,
    tracks,
    currentTrackIndex,
  };

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>;
};

export const useAudioPlayer = (): UseAudioPlayerReturn => {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error('useAudioPlayer must be used within a MusicProvider');
  }
  return context;
};

