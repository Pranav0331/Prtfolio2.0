import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { SnapPreviewState } from '../../types/window.types';

interface WindowSnapPreviewProps {
  preview: SnapPreviewState | null;
}

export const WindowSnapPreview: React.FC<WindowSnapPreviewProps> = ({ preview }) => {
  return (
    <AnimatePresence>
      {preview && preview.zone && (
        <motion.div
          key={preview.zone}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          style={{
            position: 'fixed',
            left: `${preview.bounds.x}px`,
            top: `${preview.bounds.y}px`,
            width: `${preview.bounds.width}px`,
            height: `${preview.bounds.height}px`,
            zIndex: 48, // just below dock (50) and active window
          }}
          className="pointer-events-none rounded-[20px] bg-blue-500/15 dark:bg-cyan-500/15 border-2 border-blue-400/50 dark:border-cyan-400/50 shadow-2xl shadow-blue-500/20 backdrop-blur-md"
        />
      )}
    </AnimatePresence>
  );
};

export default WindowSnapPreview;

