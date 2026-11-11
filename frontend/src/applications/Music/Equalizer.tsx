import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { EqualizerProps } from '../../types/music.types';

export const Equalizer: React.FC<EqualizerProps> = ({
  isPlaying,
  barsCount = 4,
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();

  // Distinct heights and timing for realistic audio frequency fluctuation
  const barConfigs = [
    { min: 4, max: 16, duration: 0.55 },
    { min: 5, max: 20, duration: 0.4 },
    { min: 3, max: 14, duration: 0.6 },
    { min: 6, max: 18, duration: 0.48 },
    { min: 4, max: 15, duration: 0.52 },
  ];

  return (
    <div
      className={`flex items-end justify-center gap-[2.5px] h-5 px-1 py-0.5 select-none ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: barsCount }).map((_, index) => {
        const config = barConfigs[index % barConfigs.length] ?? {
          min: 4,
          max: 16,
          duration: 0.5,
        };

        return (
          <motion.span
            key={index}
            className="w-[3px] rounded-full bg-gradient-to-t from-blue-500 to-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.5)] origin-bottom"
            animate={
              isPlaying && !shouldReduceMotion
                ? {
                    height: [
                      `${config.min}px`,
                      `${config.max}px`,
                      `${config.min + 2}px`,
                      `${config.max - 4}px`,
                      `${config.min}px`,
                    ],
                  }
                : { height: isPlaying ? '12px' : '3.5px' }
            }
            transition={
              isPlaying && !shouldReduceMotion
                ? {
                    duration: config.duration,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'easeInOut',
                    delay: index * 0.08,
                  }
                : { duration: 0.25, ease: 'easeOut' }
            }
          />
        );
      })}
    </div>
  );
};

export default Equalizer;

