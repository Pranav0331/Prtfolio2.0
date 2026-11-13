import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { DockTooltipProps } from './dock.types';

export const DockTooltip: React.FC<DockTooltipProps> = ({
  title,
  isVisible,
  className = '',
}) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="tooltip"
          initial={{ opacity: 0, y: 6, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 4, scale: 0.94 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          className={`absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-slate-950/85 text-white border border-white/20 text-[11px] font-semibold tracking-tight shadow-xl shadow-black/60 backdrop-blur-xl pointer-events-none whitespace-nowrap z-50 ${className}`}
        >
          {title}
          {/* Subtle bottom arrow */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-950/85" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DockTooltip;

