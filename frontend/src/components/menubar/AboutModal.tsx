import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Laptop, X, Sparkles, Code2, Cpu } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  embedded?: boolean;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose, embedded = false }) => {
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

  const aboutBody = (
    <div className="flex flex-col items-center text-center p-6 space-y-4">
      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 shadow-xl ring-2 ring-white/20">
        <Laptop className="h-8 w-8 text-white" />
        <div className="absolute -bottom-1 -right-1 rounded-full bg-purple-600 p-1 ring-2 ring-black">
          <Sparkles className="h-3 w-3 text-white" />
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Pranav Mathur</h3>
        <p className="text-xs text-slate-500 dark:text-neutral-400 mt-0.5">macOS-Inspired Developer Portfolio</p>
        <span className="inline-block mt-2 rounded-full bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-blue-600 dark:text-blue-400 ring-1 ring-blue-500/20">
          macOS Sonoma v2.0 • Window Manager
        </span>
      </div>

      <div className="w-full space-y-2 rounded-xl bg-slate-100/80 dark:bg-white/[0.04] p-3.5 text-xs text-left">
        <div className="flex items-center justify-between text-slate-700 dark:text-neutral-300">
          <span className="text-slate-500 dark:text-neutral-400 flex items-center gap-1.5">
            <Code2 className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" /> Frontend:
          </span>
          <span className="font-medium text-slate-900 dark:text-neutral-200">React 19 + TypeScript</span>
        </div>
        <div className="flex items-center justify-between text-slate-700 dark:text-neutral-300">
          <span className="text-slate-500 dark:text-neutral-400 flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" /> UI Engine:
          </span>
          <span className="font-medium text-slate-900 dark:text-neutral-200">Tailwind CSS v4 + Framer Motion</span>
        </div>
        <div className="flex items-center justify-between text-slate-700 dark:text-neutral-300">
          <span className="text-slate-500 dark:text-neutral-400 flex items-center gap-1.5">
            <Cpu className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> Window Manager:
          </span>
          <span className="font-medium text-slate-900 dark:text-neutral-200">macOS Multi-Window Context</span>
        </div>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="w-full cursor-pointer rounded-xl bg-blue-600/90 py-2 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-blue-600 active:scale-[0.98]"
      >
        Done
      </button>
    </div>
  );

  if (embedded) {
    return aboutBody;
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-modal flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-sm rounded-2xl border border-black/10 dark:border-[#383838] bg-white/95 dark:bg-[#1C1C1E]/98 p-6 shadow-2xl backdrop-blur-3xl ring-1 ring-black/5 dark:ring-white/[0.06] text-slate-900 dark:text-[#F5F5F5]"
          >
            {/* Window Controls Header */}
            <div className="flex items-center justify-between pb-3 border-b border-black/10 dark:border-[#2A2A2A]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="h-3 w-3 rounded-full bg-[#ff5f56] inline-block shadow-sm transition-transform hover:scale-110 active:scale-95"
                />
                <span className="h-3 w-3 rounded-full bg-[#ffbd2e] inline-block shadow-sm opacity-60" />
                <span className="h-3 w-3 rounded-full bg-[#27c93f] inline-block shadow-sm opacity-60" />
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-slate-400 hover:text-slate-900 dark:text-[#8E8E93] dark:hover:text-[#F5F5F5] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex flex-col items-center text-center mt-5 space-y-4">
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 shadow-xl ring-2 ring-white/20">
                <Laptop className="h-8 w-8 text-white" />
                <div className="absolute -bottom-1 -right-1 rounded-full bg-purple-600 p-1 ring-2 ring-white dark:ring-[#1C1C1E]">
                  <Sparkles className="h-3 w-3 text-white" />
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-[#F5F5F5]">Pranav Mathur</h3>
                <p className="text-xs text-slate-500 dark:text-[#A1A1AA] mt-0.5">macOS-Inspired Developer Portfolio</p>
                <span className="inline-block mt-2 rounded-full bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-blue-600 dark:text-[#0A84FF] ring-1 ring-blue-500/20">
                  macOS Sonoma v2.0 • Portfolio OS
                </span>
              </div>

              {/* Specs List */}
              <div className="w-full space-y-2 rounded-xl bg-slate-100/80 dark:bg-[#242424] border border-transparent dark:border-[#2A2A2A] p-3.5 text-xs text-left">
                <div className="flex items-center justify-between text-slate-700 dark:text-neutral-300">
                  <span className="text-slate-500 dark:text-neutral-400 flex items-center gap-1.5">
                    <Code2 className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" /> Frontend:
                  </span>
                  <span className="font-medium text-slate-900 dark:text-neutral-200">React 19 + TypeScript</span>
                </div>
                <div className="flex items-center justify-between text-slate-700 dark:text-neutral-300">
                  <span className="text-slate-500 dark:text-neutral-400 flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" /> UI Engine:
                  </span>
                  <span className="font-medium text-slate-900 dark:text-neutral-200">Tailwind CSS v4 + Framer Motion</span>
                </div>
                <div className="flex items-center justify-between text-slate-700 dark:text-neutral-300">
                  <span className="text-slate-500 dark:text-neutral-400 flex items-center gap-1.5">
                    <Cpu className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> Backend API:
                  </span>
                  <span className="font-medium text-slate-900 dark:text-neutral-200">Node.js + Express (TypeScript)</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full cursor-pointer rounded-xl bg-blue-600/90 py-2 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-blue-600 active:scale-[0.98]"
              >
                Done
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AboutModal;

