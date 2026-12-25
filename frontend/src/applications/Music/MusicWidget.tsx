import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Music2,
  Maximize2,
  Disc3,
  AlertCircle,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { Equalizer } from './Equalizer';
import { MusicProgress } from './MusicProgress';
import { MusicControls } from './MusicControls';
import type { MusicWidgetProps } from '../../types/music.types';

export const MusicWidget: React.FC<MusicWidgetProps> = ({
  onExpandPlayer,
  className = '',
}) => {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    togglePlayPause,
    nextTrack,
    prevTrack,
    seek,
    isMuted,
    toggleMute,
    isLoading,
    error,
  } = useAudioPlayer();

  const [coverError, setCoverError] = useState(false);

  // Fallback empty state if no tracks loaded
  if (!currentTrack) {
    return (
      <div
        className={`w-full sm:w-[320px] rounded-[22px] border border-white/70 dark:border-[#383838] bg-white/95 dark:bg-[#1C1C1E]/95 text-slate-800 dark:text-[#F5F5F5] shadow-2xl backdrop-blur-2xl p-4 select-none ${className}`}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 dark:bg-[#242424] text-slate-400 dark:text-[#8E8E93]">
            <Disc3 className="h-6 w-6" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800 dark:text-[#F5F5F5]">Music Player</h4>
            <p className="text-[11px] text-slate-500 dark:text-[#A1A1AA]">No tracks available</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className={`group relative w-full sm:w-[320px] rounded-[22px] border border-white/70 dark:border-[#383838] bg-white/95 dark:bg-[#1C1C1E]/95 text-slate-800 dark:text-[#F5F5F5] shadow-2xl shadow-black/25 backdrop-blur-2xl ring-1 ring-black/[0.08] dark:ring-white/[0.06] p-4 select-none transition-shadow hover:shadow-black/35 ${className}`}
      aria-label="Desktop Music Player Widget"
    >
      {/* 1. Header Bar: Widget Label, Equalizer & Expand Button */}
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-[#2A2A2A]">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600/10 text-blue-600 dark:bg-[#0A84FF]/15 dark:text-[#0A84FF]">
            <Music2 className="h-3.5 w-3.5" />
          </div>
          <span className="text-[11px] font-bold tracking-tight text-slate-700 dark:text-[#F5F5F5]">
            Music
          </span>
          <Equalizer isPlaying={isPlaying} barsCount={4} className="h-3.5" />
        </div>

        <div className="flex items-center gap-1">
          {/* Quick Mute Toggle */}
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute' : 'Mute'}
            className="p-1 rounded-md text-slate-400 dark:text-[#8E8E93] hover:text-slate-600 dark:hover:text-[#F5F5F5] hover:bg-slate-100 dark:hover:bg-[#303030] transition-colors cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5 text-rose-500" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
          </button>

          {/* Expand to Full macOS Music Player */}
          {onExpandPlayer && (
            <motion.button
              type="button"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={onExpandPlayer}
              aria-label="Expand Music Player Window"
              className="p-1 rounded-md text-slate-400 dark:text-[#8E8E93] hover:text-blue-600 dark:hover:text-[#0A84FF] hover:bg-slate-100 dark:hover:bg-[#303030] transition-colors cursor-pointer"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </motion.button>
          )}
        </div>
      </div>

      {/* 2. Main Track Row: Album Artwork + Title/Artist */}
      <div className="flex items-center gap-3 mb-3">
        {/* Album Artwork with vinyl glow & hover zoom */}
        <motion.div
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.2 }}
          className={`relative h-14 w-14 shrink-0 rounded-xl overflow-hidden shadow-md shadow-black/15 ring-1 ring-black/10 dark:ring-white/15 bg-gradient-to-tr ${
            currentTrack.fallbackGradient || 'from-blue-600 to-indigo-600'
          } flex items-center justify-center`}
        >
          {currentTrack.cover && !coverError ? (
            <img
              src={currentTrack.cover}
              alt={currentTrack.title}
              onError={() => setCoverError(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <Disc3 className={`h-7 w-7 text-white ${isPlaying ? 'animate-spin' : ''}`} />
          )}

          {/* Vinyl subtle glass shine */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
        </motion.div>

        {/* Track Title & Artist */}
        <div className="min-w-0 flex-1">
          <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-[#F5F5F5] truncate">
            {currentTrack.title}
          </h4>
          <p className="text-[11px] font-medium text-slate-500 dark:text-[#A1A1AA] truncate">
            {currentTrack.artist}
          </p>
          {currentTrack.album && (
            <p className="text-[10px] text-slate-400 dark:text-[#8E8E93] truncate">
              {currentTrack.album}
            </p>
          )}
        </div>
      </div>

      {/* Error Banner (if audio fails to play) */}
      {error && (
        <div className="flex items-center gap-1.5 p-1.5 mb-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-[10px]">
          <AlertCircle className="h-3 w-3 shrink-0" />
          <span className="truncate">{error}</span>
        </div>
      )}

      {/* 3. Progress Bar */}
      <div className="mb-2">
        <MusicProgress
          currentTime={currentTime}
          duration={duration}
          onSeek={seek}
          disabled={isLoading}
        />
      </div>

      {/* 4. Playback Controls */}
      <div className="flex items-center justify-center pt-1">
        <MusicControls
          isPlaying={isPlaying}
          onPlayPause={togglePlayPause}
          onNext={nextTrack}
          onPrev={prevTrack}
          compact={true}
          disabled={isLoading}
        />
      </div>
    </motion.section>
  );
};

export default MusicWidget;

