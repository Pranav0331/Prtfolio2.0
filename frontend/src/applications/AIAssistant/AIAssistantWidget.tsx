import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { AIRobot } from './AIRobot';
import type { AIAssistantWidgetProps } from './assistant.types';

export const AIAssistantWidget: React.FC<AIAssistantWidgetProps> = ({
  onOpenLab,
  className = '',
}) => {
  return (
    <motion.aside
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.6,
        delay: 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{
        y: -3,
        transition: { duration: 0.2, ease: 'easeOut' },
      }}
      className={`group relative flex flex-col items-center justify-between w-full sm:w-[215px] h-[215px] rounded-[22px] border border-indigo-200/80 dark:border-[#383838] bg-gradient-to-b from-indigo-50/95 via-white/95 to-violet-50/95 dark:from-[#1C1C1E]/95 dark:via-[#181818]/95 dark:to-[#121212]/95 p-3.5 shadow-2xl shadow-indigo-950/20 dark:shadow-black/50 backdrop-blur-2xl ring-1 ring-black/[0.06] dark:ring-white/[0.06] select-none overflow-hidden ${className}`}
      aria-label="AI Assistant Desktop Widget"
    >
      {/* Background ambient lighting */}
      <div
        className="absolute -top-12 -left-12 h-28 w-28 rounded-full bg-blue-500/15 dark:bg-white/[0.04] blur-2xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-10 -right-10 h-28 w-28 rounded-full bg-purple-500/15 dark:bg-[#0A84FF]/10 blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Top Header Badge */}
      <div className="flex w-full items-center justify-between px-1">
        <span className="flex items-center gap-1 rounded-full border border-indigo-300/60 dark:border-[#383838] bg-indigo-100/80 dark:bg-[#242424] px-2 py-0.5 text-[9px] font-semibold text-indigo-700 dark:text-[#F5F5F5]">
          <Sparkles className="h-2.5 w-2.5 text-indigo-600 dark:text-[#0A84FF]" />
          <span>AI Lab</span>
        </span>
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
      </div>

      {/* Central Robot Character */}
      <div className="relative my-0.5 flex items-center justify-center">
        <AIRobot size={84} isInteractive />
      </div>

      {/* Typography Content */}
      <div className="text-center w-full px-1">
        <h3 className="text-xs font-bold text-slate-900 dark:text-[#F5F5F5] tracking-tight leading-tight">
          Meet My AI Assistant
        </h3>
        <p className="text-[10px] text-slate-600 dark:text-[#A1A1AA] leading-snug mt-0.5">
          Explore my developer journey with AI.
        </p>
      </div>

      {/* Primary Action Button: "Enter AI Lab →" */}
      <motion.button
        type="button"
        onClick={onOpenLab}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="relative flex w-full items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 px-3 py-1.5 text-[11px] font-semibold text-white shadow-md shadow-blue-500/25 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ring-1 ring-white/20"
        aria-label="Enter AI Lab"
      >
        <span>Enter AI Lab</span>
        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
      </motion.button>
    </motion.aside>
  );
};

export default AIAssistantWidget;
