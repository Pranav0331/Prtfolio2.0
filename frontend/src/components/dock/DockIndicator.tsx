import React from 'react';
import type { DockIndicatorProps } from './dock.types';

export const DockIndicator: React.FC<DockIndicatorProps> = ({
  isRunning,
  className = '',
}) => {
  return (
    <div
      className={`h-1 flex items-center justify-center transition-opacity duration-200 ${className}`}
      aria-hidden="true"
    >
      <span
        className={`h-1 w-1 rounded-full bg-slate-300 dark:bg-white shadow-[0_0_4px_rgba(255,255,255,0.8)] transition-all duration-200 ${
          isRunning ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
        }`}
      />
    </div>
  );
};

export default DockIndicator;

