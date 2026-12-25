import React from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Repeat1,
  Volume2,
  VolumeX,
  Volume1,
} from 'lucide-react';
import type { MusicControlsProps } from '../../types/music.types';

interface ExtendedMusicControlsProps extends MusicControlsProps {
  volume?: number;
  isMuted?: boolean;
  onVolumeChange?: (val: number) => void;
  onToggleMute?: () => void;
  showVolume?: boolean;
}

export const MusicControls: React.FC<ExtendedMusicControlsProps> = ({
  isPlaying,
  onPlayPause,
  onNext,
  onPrev,
  isShuffled = false,
  onToggleShuffle,
  repeatMode = 'all',
  onToggleRepeat,
  volume = 0.75,
  isMuted = false,
  onVolumeChange,
  onToggleMute,
  showVolume = false,
  disabled = false,
  compact = false,
  className = '',
}) => {
  const renderVolumeIcon = () => {
    if (isMuted || volume === 0) return <VolumeX className="h-4 w-4 text-slate-400" />;
    if (volume < 0.5) return <Volume1 className="h-4 w-4 text-slate-600 dark:text-slate-300" />;
    return <Volume2 className="h-4 w-4 text-slate-600 dark:text-slate-300" />;
  };

  return (
    <div className={`flex items-center justify-between select-none ${className}`}>
      {/* 1. Playback Buttons (Shuffle, Prev, Play/Pause, Next, Repeat) */}
      <div className="flex items-center gap-1 sm:gap-2">
        {/* Shuffle Button (expanded player only) */}
        {!compact && onToggleShuffle && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={onToggleShuffle}
            disabled={disabled}
            aria-label={isShuffled ? 'Disable shuffle' : 'Enable shuffle'}
            className={`relative p-1.5 rounded-lg transition-colors cursor-pointer ${
              isShuffled
                ? 'text-blue-600 dark:text-blue-500 bg-blue-500/10'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            <Shuffle className="h-4 w-4" />
            {isShuffled && (
              <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-blue-500" />
            )}
          </motion.button>
        )}

        {/* Previous Track */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={onPrev}
          disabled={disabled}
          aria-label="Previous track"
          className="p-1.5 rounded-lg text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <SkipBack className={compact ? 'h-4 w-4' : 'h-5 w-5'} />
        </motion.button>

        {/* Play / Pause Primary Button */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          onClick={onPlayPause}
          disabled={disabled}
          aria-label={isPlaying ? 'Pause' : 'Play'}
          className={`flex items-center justify-center rounded-full bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-600/30 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
            compact ? 'h-8 w-8' : 'h-10 w-10'
          }`}
        >
          {isPlaying ? (
            <Pause className={compact ? 'h-4 w-4 fill-white' : 'h-5 w-5 fill-white'} />
          ) : (
            <Play className={`${compact ? 'h-4 w-4 fill-white' : 'h-5 w-5 fill-white'} ml-0.5`} />
          )}
        </motion.button>

        {/* Next Track */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={onNext}
          disabled={disabled}
          aria-label="Next track"
          className="p-1.5 rounded-lg text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <SkipForward className={compact ? 'h-4 w-4' : 'h-5 w-5'} />
        </motion.button>

        {/* Repeat Button (expanded player only) */}
        {!compact && onToggleRepeat && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={onToggleRepeat}
            disabled={disabled}
            aria-label={`Repeat mode: ${repeatMode}`}
            className={`relative p-1.5 rounded-lg transition-colors cursor-pointer ${
              repeatMode !== 'off'
                ? 'text-blue-600 dark:text-blue-500 bg-blue-500/10'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            {repeatMode === 'one' ? (
              <Repeat1 className="h-4 w-4" />
            ) : (
              <Repeat className="h-4 w-4" />
            )}
            {repeatMode !== 'off' && (
              <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-blue-500" />
            )}
          </motion.button>
        )}
      </div>

      {/* 2. Volume Slider (when showVolume is enabled) */}
      {showVolume && onVolumeChange && onToggleMute && (
        <div className="flex items-center gap-2 pl-3">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Unmute' : 'Mute'}
            className="p-1 rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            {renderVolumeIcon()}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.02}
            value={isMuted ? 0 : volume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            aria-label="Volume slider"
            className="w-18 sm:w-24 h-1.5 bg-slate-300 dark:bg-white/20 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
        </div>
      )}
    </div>
  );
};

export default MusicControls;

