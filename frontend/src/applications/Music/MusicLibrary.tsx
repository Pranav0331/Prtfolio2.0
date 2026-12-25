import React from 'react';
import { motion } from 'framer-motion';
import { Disc3, Music2 } from 'lucide-react';
import { Equalizer } from './Equalizer';
import type { MusicLibraryProps, MusicTrack } from '../../types/music.types';

const formatDuration = (seconds?: number): string => {
  if (!seconds || isNaN(seconds)) return '--:--';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
};

export const MusicLibrary: React.FC<MusicLibraryProps> = ({
  tracks,
  currentTrackId,
  isPlaying,
  onSelectTrack,
  className = '',
}) => {
  if (tracks.length === 0) {
    return (
      <div className={`flex flex-col items-center justify-center p-8 text-center text-slate-500 dark:text-slate-400 ${className}`}>
        <Disc3 className="h-10 w-10 text-slate-400 dark:text-slate-500 mb-2 opacity-60 animate-spin" />
        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">No tracks in library</p>
        <p className="text-xs text-slate-500 mt-1">Add royalty-free audio tracks to public/assets/music/tracks/</p>
      </div>
    );
  }

  return (
    <div className={`flex flex-col space-y-1 select-none overflow-y-auto max-h-[340px] pr-1 [scrollbar-width:thin] [scrollbar-color:rgba(15,23,42,0.18)_transparent] dark:[scrollbar-color:rgba(255,255,255,0.22)_transparent] ${className}`}>
      <div className="flex items-center justify-between px-3 py-1.5 text-[11px] font-semibold tracking-wider text-slate-500 dark:text-[#8E8E93] uppercase border-b border-black/[0.08] dark:border-[#2A2A2A] mb-1">
        <span>Track ({tracks.length})</span>
        <span>Duration</span>
      </div>

      {tracks.map((track: MusicTrack, index: number) => {
        const isActive = track.id === currentTrackId;

        return (
          <motion.div
            key={track.id}
            role="button"
            tabIndex={0}
            onClick={() => onSelectTrack(track)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectTrack(track);
              }
            }}
            whileHover={{ x: 2 }}
            className={`group flex items-center justify-between p-2 rounded-xl transition-all cursor-pointer ${
              isActive
                ? 'bg-blue-500/12 dark:bg-[#0A84FF]/20 border border-blue-500/30 dark:border-[#0A84FF]/40 text-slate-900 dark:text-[#F5F5F5] shadow-xs'
                : 'hover:bg-black/[0.04] dark:hover:bg-[#303030] text-slate-700 dark:text-[#A1A1AA] hover:text-slate-950 dark:hover:text-[#F5F5F5] border border-transparent'
            }`}
          >
            {/* Left: Track Index / Cover Thumbnail + Title */}
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg overflow-hidden bg-slate-200 dark:bg-[#242424] shadow-xs ring-1 ring-black/10 dark:ring-[#383838]">
                {track.cover ? (
                  <img
                    src={track.cover}
                    alt={track.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <Music2 className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                )}

                {/* Playing overlay with mini Equalizer */}
                {isActive && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-2xs">
                    <Equalizer isPlaying={isPlaying} barsCount={3} className="h-3" />
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 w-4 shrink-0">
                    {index + 1}.
                  </span>
                  <h4 className={`text-xs font-semibold truncate ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-800 dark:text-slate-200 group-hover:text-slate-950 dark:group-hover:text-white'}`}>
                    {track.title}
                  </h4>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate pl-5">
                  {track.artist}
                </p>
              </div>
            </div>

            {/* Right: Duration */}
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 pl-3 shrink-0">
              {formatDuration(track.duration)}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
};

export default MusicLibrary;

