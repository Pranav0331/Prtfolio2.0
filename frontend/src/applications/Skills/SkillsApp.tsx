import React, { useState, useMemo } from 'react';
import { SkillSearch } from './SkillSearch';
import { SkillsSidebar } from './SkillsSidebar';
import { SkillsGrid } from './SkillsGrid';
import { SkillDetailsModal } from './SkillDetailsModal';
import {
  SKILLS_DATA,
  getCategoryFilters,
} from '../../data/skills';
import type { SkillCategory, SkillItem } from '../../types/skill.types';

interface SkillsAppProps {
  className?: string;
  isOpen?: boolean;
  onClose?: () => void;
  embedded?: boolean;
}

export const SkillsApp: React.FC<SkillsAppProps> = ({ className = '' }) => {
  const [activeCategory, setActiveCategory] = useState<SkillCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  // Compute category filters with dynamic counts
  const categories = useMemo(() => getCategoryFilters(), []);

  // Filter skills by category & search query
  const filteredSkills = useMemo(() => {
    return SKILLS_DATA.filter((skill) => {
      // 1. Category Filter
      if (activeCategory !== 'all' && skill.category !== activeCategory) {
        return false;
      }

      // 2. Search Filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = skill.name.toLowerCase().includes(query);
        const matchesCategory = skill.categoryLabel.toLowerCase().includes(query);
        const matchesStatus = skill.status.toLowerCase().includes(query);
        const matchesDesc = skill.description.toLowerCase().includes(query);
        const matchesHighlights = skill.highlights?.some((h) =>
          h.toLowerCase().includes(query)
        );

        return (
          matchesName ||
          matchesCategory ||
          matchesStatus ||
          matchesDesc ||
          Boolean(matchesHighlights)
        );
      }

      return true;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className={`flex flex-col h-full w-full bg-slate-50/90 dark:bg-slate-950/40 text-slate-900 dark:text-slate-100 select-none overflow-hidden ${className}`}>
      {/* Top Search & Filter Bar */}
      <SkillSearch
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalFiltered={filteredSkills.length}
        totalAll={SKILLS_DATA.length}
      />

      {/* Main Layout: Left Category Sidebar + Right Grid */}
      <div className="flex flex-col md:flex-row flex-1 min-h-0 overflow-hidden relative">
        {/* Category Navigation (Hidden on mobile, uses top tabs or compact select) */}
        <SkillsSidebar
          categories={categories}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          className="hidden md:flex w-56 shrink-0"
        />

        {/* Mobile Category Horizontal Scroll Bar */}
        <div className="flex md:hidden items-center gap-1.5 p-2 overflow-x-auto border-b border-black/[0.08] dark:border-white/10 bg-white/80 dark:bg-slate-900/40 shrink-0 [scrollbar-width:none]">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-[var(--system-accent)] text-[var(--system-accent-contrast)] shadow-sm'
                    : 'bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10'
                }`}
              >
                <span>{cat.shortLabel}</span>
                <span className="font-mono text-[10px] opacity-70">
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <div className="flex-1 min-w-0 flex flex-col bg-slate-100/60 dark:bg-slate-950/20 overflow-hidden">
          <SkillsGrid
            skills={filteredSkills}
            searchQuery={searchQuery}
            onSelectSkill={setSelectedSkill}
            onResetSearch={() => {
              setActiveCategory('all');
              setSearchQuery('');
            }}
            className="flex-1"
          />
        </div>
      </div>

      {/* Skill Detail Inspector Modal */}
      <SkillDetailsModal
        skill={selectedSkill}
        onClose={() => setSelectedSkill(null)}
      />
    </div>
  );
};

export default SkillsApp;
