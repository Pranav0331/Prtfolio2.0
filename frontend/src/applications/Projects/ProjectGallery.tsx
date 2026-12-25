import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SearchX, RotateCcw } from 'lucide-react';
import { ProjectCard } from './ProjectCard';
import type { Project, ViewMode } from '../../types/project.types';

interface ProjectGalleryProps {
  projects: Project[];
  viewMode: ViewMode;
  onSelectProject: (project: Project) => void;
  onResetFilters?: () => void;
  className?: string;
}

export const ProjectGallery: React.FC<ProjectGalleryProps> = ({
  projects,
  viewMode,
  onSelectProject,
  onResetFilters,
  className = '',
}) => {
  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center select-none">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-200/70 dark:bg-[#1C1C1E] border border-black/10 dark:border-[#383838] text-slate-500 dark:text-[#A1A1AA] mb-3">
          <SearchX className="h-6 w-6" />
        </div>
        <h4 className="text-sm font-semibold text-slate-900 dark:text-[#F5F5F5]">No projects found</h4>
        <p className="text-xs text-slate-600 dark:text-[#A1A1AA] mt-1 max-w-xs">
          No matches found for your active search query.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 flex items-center gap-1.5 rounded-xl border border-black/10 dark:border-[#383838] bg-white dark:bg-[#242424] hover:bg-slate-100 dark:hover:bg-[#303030] px-3 py-1.5 text-xs font-medium text-slate-800 dark:text-[#F5F5F5] transition-colors cursor-pointer shadow-2xs"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Search</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      className={`@container overflow-y-auto p-4 sm:p-5 lg:p-6 [scrollbar-width:thin] [scrollbar-color:rgba(15,23,42,0.18)_transparent] dark:[scrollbar-color:rgba(255,255,255,0.22)_transparent] ${className}`}
    >
      <AnimatePresence mode="popLayout">
        {viewMode === 'grid' ? (
          <motion.div
            layout
            className="grid grid-cols-1 @[520px]:grid-cols-2 @[1060px]:grid-cols-3 gap-4 sm:gap-5 items-stretch"
          >
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                viewMode="grid"
                onSelect={onSelectProject}
              />
            ))}
          </motion.div>
        ) : (
          <motion.div layout className="flex flex-col gap-2.5">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                viewMode="list"
                onSelect={onSelectProject}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectGallery;
