import React from 'react';
import {
  Folder,
  Layers,
  Sparkles,
  Cpu,
  Boxes,
} from 'lucide-react';
import { PROJECT_CATEGORIES } from '../../data/projects';
import type { ProjectCategorySlug } from '../../types/project.types';

interface ProjectSidebarProps {
  activeCategory: ProjectCategorySlug;
  onSelectCategory: (category: ProjectCategorySlug) => void;
  className?: string;
}

export const ProjectSidebar: React.FC<ProjectSidebarProps> = ({
  activeCategory,
  onSelectCategory,
  className = '',
}) => {
  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'all':
        return <Folder className="h-4 w-4" />;
      case 'full-stack':
        return <Layers className="h-4 w-4" />;
      case 'ai-ml':
        return <Sparkles className="h-4 w-4" />;
      case 'automation':
        return <Cpu className="h-4 w-4" />;
      default:
        return <Boxes className="h-4 w-4" />;
    }
  };

  return (
    <aside
      className={`w-full sm:w-48 shrink-0 border-b sm:border-b-0 sm:border-r border-white/10 bg-slate-950/40 p-3 select-none ${className}`}
      aria-label="Project Categories"
    >
      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 mb-2">
        Finder Locations
      </div>

      <nav className="flex sm:flex-col gap-1 overflow-x-auto sm:overflow-x-visible pb-1 sm:pb-0 [scrollbar-width:none]">
        {PROJECT_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id as ProjectCategorySlug)}
              className={`flex items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer shrink-0 sm:shrink ${
                isActive
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className={isActive ? 'text-white' : 'text-cyan-400'}>
                  {getCategoryIcon(cat.id)}
                </span>
                <span>{cat.label}</span>
              </div>
              <span
                className={`text-[10px] rounded-full px-1.5 py-0.2 ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-white/5 text-slate-400'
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

export default ProjectSidebar;

