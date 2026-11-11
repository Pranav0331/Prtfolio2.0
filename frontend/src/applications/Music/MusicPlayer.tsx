import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Music2,
  Disc3,
  ListMusic,
  Sliders,
  AlertCircle,
} from 'lucide-react';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { Equalizer } from './Equalizer';
import { MusicProgress } from './MusicProgress';
import { MusicControls } from './MusicControls';
import { MusicLibrary } from './MusicLibrary';
import type { MusicPlayerModalProps, MusicTrack } from '../../types/music.types';

export const MusicPlayer: React.FC<MusicPlayerModalProps> = ({
  isOpen,
  onClose,
  className = '',
}) => {
  const {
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
    togglePlayPause,
    playTrack,
    nextTrack,
    prevTrack,
    seek,
    setVolume,
    toggleMute,
    toggleRepeat,
    toggleShuffle,
    tracks,
  } = useAudioPlayer();

  const [coverError, setCoverError] = useState(false);
  const [activeTab, setActiveTab] = useState<'now-playing' | 'library'>('now-playing');

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="macOS Music Player"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        className="fixed inset-0 z-modal flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-md select-none"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className={`flex flex-col w-full max-w-[780px] max-h-[90vh] rounded-[24px] border border-white/20 bg-slate-950/92 text-white shadow-2xl shadow-black/85 backdrop-blur-3xl ring-1 ring-white/10 overflow-hidden ${className}`}
        >
          {/* 1. macOS Window Chrome Title Bar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-slate-900/60 px-4 py-3 select-none">
            {/* Traffic Lights */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Music Window"
                className="group flex h-3 w-3 items-center justify-center rounded-full bg-rose-500 hover:bg-rose-600 transition-colors cursor-pointer"
              >
                <X className="h-2 w-2 text-rose-950 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <div className="h-3 w-3 rounded-full bg-amber-500/80 opacity-70" />
              <div className="h-3 w-3 rounded-full bg-emerald-500/80 opacity-70" />
            </div>

            {/* Window Title & Equalizer */}
            <div className="flex items-center gap-2">
              <div className="flex h-5 w-5 items-center justify-center rounded-md bg-blue-600/30 text-blue-400 ring-1 ring-blue-500/30">
                <Music2 className="h-3 w-3" />
              </div>
              <span className="text-xs font-semibold text-white tracking-tight">
                Music
              </span>
              <Equalizer isPlaying={isPlaying} barsCount={3} className="h-3.5" />
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="rounded-lg p-1 text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* 2. Responsive Content Layout: 2 Columns on Desktop, Tabbed on Mobile */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.15)_transparent]">
            {/* Mobile Tab Switcher */}
            <div className="flex sm:hidden items-center justify-center gap-2 mb-4 p-1 rounded-xl bg-white/5 border border-white/10">
              <button
                type="button"
                onClick={() => setActiveTab('now-playing')}
                className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  activeTab === 'now-playing' ? 'bg-blue-600 text-white' : 'text-slate-400'
                }`}
              >
                <Sliders className="h-3.5 w-3.5" />
                <span>Now Playing</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('library')}
                className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  activeTab === 'library' ? 'bg-blue-600 text-white' : 'text-slate-400'
                }`}
              >
                <ListMusic className="h-3.5 w-3.5" />
                <span>Playlist</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
              {/* Left Column: Now Playing (Album Art, Meta, Controls, Scrubber, Volume) */}
              <div
                className={`sm:col-span-6 flex flex-col items-center text-center space-y-4 ${
                  activeTab === 'library' ? 'hidden sm:flex' : 'flex'
                }`}
              >
                {/* Large Album Artwork */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className={`relative h-44 w-44 sm:h-52 sm:w-52 rounded-2xl overflow-hidden shadow-2xl shadow-black/80 ring-1 ring-white/20 bg-gradient-to-tr ${
                    currentTrack?.fallbackGradient || 'from-blue-600 to-indigo-600'
                  } flex items-center justify-center select-none`}
                >
                  {currentTrack?.cover && !coverError ? (
                    <img
                      src={currentTrack.cover}
                      alt={currentTrack.title}
                      onError={() => setCoverError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Disc3 className={`h-20 w-20 text-white/80 ${isPlaying ? 'animate-spin' : ''}`} />
                  )}

                  {/* Frosted Vinyl Reflection Ring */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
                </motion.div>

                {/* Track Details */}
                <div className="space-y-1 w-full max-w-[280px]">
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight truncate">
                    {currentTrack?.title || 'No Track Selected'}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-slate-300 truncate">
                    {currentTrack?.artist || 'Unknown Artist'}
                  </p>
                  {currentTrack?.album && (
                    <p className="text-xs text-slate-400 truncate">
                      {currentTrack.album}
                    </p>
                  )}
                </div>

                {/* Error Banner */}
                {error && (
                  <div className="flex items-center gap-1.5 p-2 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs w-full max-w-[300px]">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span className="truncate">{error}</span>
                  </div>
                )}

                {/* Scrubber Progress Bar */}
                <div className="w-full max-w-[300px]">
                  <MusicProgress
                    currentTime={currentTime}
                    duration={duration}
                    onSeek={seek}
                    disabled={isLoading}
                  />
                </div>

                {/* Full Controls (with Shuffle, Repeat, Volume) */}
                <div className="w-full max-w-[320px] pt-1">
                  <MusicControls
                    isPlaying={isPlaying}
                    onPlayPause={togglePlayPause}
                    onNext={nextTrack}
                    onPrev={prevTrack}
                    isShuffled={isShuffled}
                    onToggleShuffle={toggleShuffle}
                    repeatMode={repeatMode}
                    onToggleRepeat={toggleRepeat}
                    volume={volume}
                    isMuted={isMuted}
                    onVolumeChange={setVolume}
                    onToggleMute={toggleMute}
                    showVolume={true}
                    disabled={isLoading}
                    className="flex-col gap-3"
                  />
                </div>
              </div>

              {/* Right Column: Up Next Library / Queue */}
              <div
                className={`sm:col-span-6 flex flex-col space-y-2 rounded-2xl border border-white/10 bg-white/[0.03] p-3 sm:p-4 ${
                  activeTab === 'now-playing' ? 'hidden sm:flex' : 'flex'
                }`}
              >
                <div className="flex items-center justify-between pb-2 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <ListMusic className="h-4 w-4 text-blue-400" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                      Up Next
                    </h4>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono">
                    {tracks.length} tracks
                  </span>
                </div>

                {/* Track List */}
                <MusicLibrary
                  tracks={tracks}
                  currentTrackId={currentTrack?.id}
                  isPlaying={isPlaying}
                  onSelectTrack={(track: MusicTrack) => {
                    playTrack(track);
                  }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default MusicPlayer;

