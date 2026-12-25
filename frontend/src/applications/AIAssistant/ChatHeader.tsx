import React from 'react';
import { Bot, RotateCcw, X, Sparkles } from 'lucide-react';

interface ChatHeaderProps {
  onClose: () => void;
  onReset: () => void;
  messageCount: number;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({
  onClose,
  onReset,
  messageCount,
}) => {
  return (
    <div className="flex items-center justify-between border-b border-black/[0.08] dark:border-[#2A2A2A] bg-slate-100/85 dark:bg-[#181818] px-4 py-3 backdrop-blur-md select-none">
      {/* macOS Traffic Lights */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close AI Lab Window"
          className="group flex h-3 w-3 items-center justify-center rounded-full bg-rose-500/90 hover:bg-rose-600 transition-colors shadow-xs cursor-pointer"
        >
          <X className="h-2 w-2 text-rose-950 opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>
        <div className="h-3 w-3 rounded-full bg-amber-500/80 shadow-xs opacity-75" />
        <div className="h-3 w-3 rounded-full bg-emerald-500/80 shadow-xs opacity-75" />
      </div>

      {/* Center Title with Robot Icon */}
      <div className="flex items-center gap-2">
        <div className="flex h-5 w-5 items-center justify-center rounded-md bg-blue-600/15 dark:bg-[#0A84FF]/20 text-blue-600 dark:text-[#0A84FF] ring-1 ring-blue-500/30 dark:ring-[#0A84FF]/30">
          <Bot className="h-3.5 w-3.5" />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-semibold text-slate-900 dark:text-[#F5F5F5] tracking-tight">
            AI Lab
          </span>
          <span className="hidden sm:inline text-slate-400 dark:text-[#8E8E93] text-xs">—</span>
          <span className="hidden sm:inline text-[11px] text-slate-600 dark:text-[#A1A1AA] font-medium">
            Pranav's Assistant
          </span>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-blue-500/10 dark:bg-[#242424] border border-blue-500/25 dark:border-[#383838] px-2 py-0.5 text-[10px] font-medium text-blue-700 dark:text-[#0A84FF]">
          <Sparkles className="h-2.5 w-2.5" />
          <span>Demo</span>
        </span>
      </div>

      {/* Right Controls: Reset Chat & Close */}
      <div className="flex items-center gap-2">
        {messageCount > 1 && (
          <button
            type="button"
            onClick={onReset}
            title="Reset Conversation"
            aria-label="Reset Conversation"
            className="flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-slate-500 dark:text-[#A1A1AA] hover:text-slate-900 dark:hover:text-[#F5F5F5] hover:bg-black/5 dark:hover:bg-[#303030] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        )}

        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="rounded-lg p-1 text-slate-400 dark:text-[#8E8E93] hover:text-slate-900 dark:hover:text-[#F5F5F5] hover:bg-black/5 dark:hover:bg-[#303030] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default ChatHeader;

