import React from 'react';
import {
  Code,
  Layout,
  Server,
  Database,
  Wrench,
  Binary,
  LineChart,
  Layers,
} from 'lucide-react';
import type { SkillCategory, SkillCategoryFilter } from '../../types/skill.types';

interface SkillsSidebarProps {
  categories: SkillCategoryFilter[];
  activeCategory: SkillCategory | 'all';
  onSelectCategory: (id: SkillCategory | 'all') => void;
  className?: string;
}

export const SkillsSidebar: React.FC<SkillsSidebarProps> = ({
  categories,
  activeCategory,
  onSelectCategory,
  className = '',
}) => {
  const getIcon = (id: SkillCategory | 'all') => {
    const iconClass = 'h-3.5 w-3.5';
    switch (id) {
      case 'all':
        return <Layers className={iconClass} />;
      case 'languages':
        return <Code className={iconClass} />;
      case 'frontend':
        return <Layout className={iconClass} />;
      case 'backend':
        return <Server className={iconClass} />;
      case 'databases':
        return <Database className={iconClass} />;
      case 'tools':
        return <Wrench className={iconClass} />;
      case 'cs':
        return <Binary className={iconClass} />;
      case 'datascience':
        return <LineChart className={iconClass} />;
      default:
        return <Layers className={iconClass} />;
    }
  };

  return (
    <aside className={`flex flex-col border-r border-black/[0.08] dark:border-[#2A2A2A] bg-slate-100/75 dark:bg-[#181818] p-3 select-none ${className}`}>
      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#8E8E93] px-2.5 mb-2">
        Categories
      </span>

      <nav className="space-y-1">
        {categories.map((cat) => {
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[var(--system-accent)] text-[var(--system-accent-contrast)] shadow-sm'
                  : 'text-slate-700 dark:text-[#A1A1AA] hover:bg-black/[0.05] dark:hover:bg-[#303030] hover:text-slate-950 dark:hover:text-[#F5F5F5]'
              }`}
            >
              <div className="flex items-center gap-2 truncate">
                {getIcon(cat.id)}
                <span className="truncate">{cat.shortLabel}</span>
              </div>
              <span
                className={`font-mono text-[10px] px-1.5 py-0.5 rounded-full ${
                  isSelected
                    ? 'bg-white/20 text-current'
                    : 'bg-black/[0.06] dark:bg-[#242424] text-slate-500 dark:text-[#8E8E93]'
                }`}
              >
                {cat.count}
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

export default SkillsSidebar;

