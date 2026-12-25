import React from 'react';
import { Search, X, Cpu } from 'lucide-react';

interface SkillSearchProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  totalFiltered: number;
  totalAll: number;
}

export const SkillSearch: React.FC<SkillSearchProps> = ({
  searchQuery,
  onSearchChange,
  totalFiltered,
  totalAll,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 sm:px-4 sm:py-2.5 border-b border-black/[0.08] dark:border-[#2A2A2A] bg-white/85 dark:bg-[#181818] select-none">
      {/* Search Input */}
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 dark:text-[#8E8E93] pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search technologies, frameworks, tools..."
          spellCheck={false}
          className="w-full h-8 pl-8 pr-7 rounded-lg bg-white dark:bg-[#2C2C2E] border border-slate-200 dark:border-[#383838] text-xs text-slate-900 dark:text-[#F5F5F5] placeholder-slate-400 dark:placeholder-[#8E8E93] focus:outline-none focus:border-blue-500 dark:focus:border-[#0A84FF] focus:ring-1 focus:ring-blue-500/30 dark:focus:ring-[#0A84FF]/40 transition-all"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-slate-400 dark:text-[#8E8E93] hover:text-slate-800 dark:hover:text-[#F5F5F5] hover:bg-black/5 dark:hover:bg-[#303030] transition-colors cursor-pointer"
          >
            <X className="h-3 w-3" />
          </button>
        )}
      </div>

      {/* Count & Status Badge */}
      <div className="flex items-center justify-between sm:justify-end gap-3 text-xs">
        <span className="text-slate-500 dark:text-[#A1A1AA] font-mono text-[11px]">
          Showing <span className="text-slate-900 dark:text-[#F5F5F5] font-semibold">{totalFiltered}</span> of {totalAll}
        </span>
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400 text-[10px] font-semibold">
          <Cpu className="h-3 w-3" />
          <span>Active Stack</span>
        </div>
      </div>
    </div>
  );
};

export default SkillSearch;

