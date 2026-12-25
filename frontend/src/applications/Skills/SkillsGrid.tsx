import React from 'react';
import { SearchX, RotateCcw } from 'lucide-react';
import { SkillCard } from './SkillCard';
import type { SkillItem } from '../../types/skill.types';

interface SkillsGridProps {
  skills: SkillItem[];
  searchQuery: string;
  onSelectSkill: (skill: SkillItem) => void;
  onResetSearch: () => void;
  className?: string;
}

export const SkillsGrid: React.FC<SkillsGridProps> = ({
  skills,
  searchQuery,
  onSelectSkill,
  onResetSearch,
  className = '',
}) => {
  if (skills.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center space-y-3 min-h-[300px]">
        <div className="h-12 w-12 rounded-2xl bg-slate-200/70 dark:bg-[#1C1C1E] border border-black/10 dark:border-[#383838] flex items-center justify-center text-slate-500 dark:text-[#A1A1AA]">
          <SearchX className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-[#F5F5F5]">No skills found</h3>
          <p className="text-xs text-slate-600 dark:text-[#A1A1AA] mt-1 max-w-sm">
            {searchQuery
              ? `No technologies matched "${searchQuery}". Try searching for React, Python, TypeScript, or C++.`
              : 'No technologies found in this category.'}
          </p>
        </div>
        <button
          type="button"
          onClick={onResetSearch}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600/15 dark:bg-blue-600/30 hover:bg-blue-600/25 dark:hover:bg-blue-600/50 text-blue-700 dark:text-blue-300 border border-blue-500/30 text-xs font-medium transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reset Filters</span>
        </button>
      </div>
    );
  }

  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-3.5 p-4 sm:p-5 overflow-y-auto [scrollbar-width:thin] [scrollbar-color:rgba(15,23,42,0.18)_transparent] dark:[scrollbar-color:rgba(255,255,255,0.22)_transparent] ${className}`}
    >
      {skills.map((skill) => (
        <SkillCard
          key={skill.id}
          skill={skill}
          onSelect={onSelectSkill}
        />
      ))}
    </div>
  );
};

export default SkillsGrid;
