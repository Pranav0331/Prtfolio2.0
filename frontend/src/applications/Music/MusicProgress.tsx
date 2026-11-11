import React, { useRef, useState } from 'react';
import type { MusicProgressProps } from '../../types/music.types';

const formatTime = (seconds: number): string => {
  if (isNaN(seconds) || seconds < 0 || !isFinite(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
};

export const MusicProgress: React.FC<MusicProgressProps> = ({
  currentTime,
  duration,
  onSeek,
  disabled = false,
  className = '',
}) => {
  const barRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isScrubbing, setIsScrubbing] = useState(false);

  const percentage = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  const calculateSeekTime = (clientX: number): number => {
    if (!barRef.current || duration <= 0) return 0;
    const rect = barRef.current.getBoundingClientRect();
    const clickX = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const ratio = clickX / rect.width;
    return ratio * duration;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || duration <= 0) return;
    setIsScrubbing(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    const newTime = calculateSeekTime(e.clientX);
    onSeek(newTime);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbing || disabled || duration <= 0) return;
    const newTime = calculateSeekTime(e.clientX);
    onSeek(newTime);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbing) return;
    setIsScrubbing(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already lost
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled || duration <= 0) return;
    const step = 5; // 5 seconds
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      onSeek(Math.min(duration, currentTime + step));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onSeek(Math.max(0, currentTime - step));
    } else if (e.key === 'Home') {
      e.preventDefault();
      onSeek(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      onSeek(duration);
    }
  };

  return (
    <div className={`w-full select-none ${className}`}>
      {/* Slider Bar */}
      <div
        ref={barRef}
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label="Playback progress"
        aria-valuemin={0}
        aria-valuemax={duration}
        aria-valuenow={Math.round(currentTime)}
        aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
        aria-disabled={disabled}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onKeyDown={handleKeyDown}
        className={`group relative flex items-center h-4 w-full cursor-pointer touch-none focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500/70 rounded-full ${
          disabled ? 'opacity-40 cursor-not-allowed' : ''
        }`}
      >
        {/* Track Track Background */}
        <div className="relative h-1 w-full rounded-full bg-slate-300/40 dark:bg-white/15 overflow-hidden transition-all duration-150 group-hover:h-1.5">
          {/* Fill Progress Bar */}
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-[width] duration-75"
            style={{ width: `${percentage}%` }}
          />
        </div>

        {/* Thumb Scrubber */}
        <div
          className={`absolute h-2.5 w-2.5 rounded-full bg-white shadow-md shadow-black/30 ring-1 ring-black/10 transition-transform duration-150 pointer-events-none -translate-x-1/2 ${
            isHovered || isScrubbing ? 'scale-125 opacity-100' : 'scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100'
          }`}
          style={{ left: `${percentage}%` }}
        />
      </div>

      {/* Time Labels */}
      <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>
    </div>
  );
};

export default MusicProgress;

