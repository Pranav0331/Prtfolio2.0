import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Command, X } from 'lucide-react';

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SHORTCUTS = [
  { key: '⌘ + M', description: 'Minimize Active Window' },
  { key: '⌘ + ⇧ + M', description: 'Restore Last Minimized Window' },
  { key: '⌘ + ⇧ + F', description: 'Maximize / Restore Active Window' },
  { key: '⌘ + W', description: 'Close Active Window' },
  { key: '⌘ + /', description: 'Toggle Keyboard Shortcuts' },
  { key: 'Esc', description: 'Dismiss Active Window / Menu' },
];

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({
  isOpen,
  onClose,
}) => {
  // Listen for Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-modal flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-sm rounded-2xl border border-black/10 dark:border-[#383838] bg-white/95 dark:bg-[#1C1C1E]/98 p-5 shadow-2xl backdrop-blur-3xl ring-1 ring-black/5 dark:ring-white/[0.06] text-slate-900 dark:text-[#F5F5F5]"
          >
            <div className="flex items-center justify-between pb-3 border-b border-black/10 dark:border-[#2A2A2A]">
              <div className="flex items-center gap-2">
                <Command className="h-4 w-4 text-blue-600 dark:text-[#0A84FF]" />
                <h4 className="text-sm font-semibold tracking-tight">Keyboard Shortcuts</h4>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-slate-400 hover:text-slate-900 dark:text-[#8E8E93] dark:hover:text-[#F5F5F5] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2">
              {SHORTCUTS.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between rounded-lg bg-slate-100/80 dark:bg-[#242424] px-3 py-2 text-xs"
                >
                  <span className="text-slate-700 dark:text-[#A1A1AA]">{item.description}</span>
                  <kbd className="rounded border border-slate-300 dark:border-[#383838] bg-white dark:bg-[#2C2C2E] px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-800 dark:text-[#F5F5F5] shadow-sm">
                    {item.key}
                  </kbd>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-5 w-full cursor-pointer rounded-xl bg-blue-600/90 py-2 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-blue-600 active:scale-[0.98]"
            >
              Close
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default KeyboardShortcutsModal;

