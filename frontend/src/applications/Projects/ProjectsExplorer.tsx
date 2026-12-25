import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FolderGit2 } from 'lucide-react';
import { ProjectToolbar } from './ProjectToolbar';
import { ProjectGallery } from './ProjectGallery';
import { PROJECTS_DATA } from '../../data/projects';
import type {
  Project,
  ViewMode,
  SortOption,
  ProjectsExplorerProps,
} from '../../types/project.types';

export const ProjectsExplorer: React.FC<ProjectsExplorerProps> = ({
  isOpen,
  onClose,
  onSelectProject,
  className = '',
  embedded = false,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortOption, setSortOption] = useState<SortOption>('featured');

  // Close standalone non-embedded view on Escape
  useEffect(() => {
    if (embedded || !isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [embedded, isOpen, onClose]);

  // Search & Sort Pipeline across the finalized 5-project collection
  const filteredProjects = useMemo(() => {
    const trimmed = searchQuery.trim().toLowerCase();
    return PROJECTS_DATA.filter((project) => {
      if (!trimmed) return true;
      const matchesName = project.name.toLowerCase().includes(trimmed);
      const matchesDesc = project.description.toLowerCase().includes(trimmed);
      const matchesTech = project.technologies.some((t) =>
        t.toLowerCase().includes(trimmed)
      );
      const matchesCat = project.category.toLowerCase().includes(trimmed);
      return matchesName || matchesDesc || matchesTech || matchesCat;
    }).sort((a, b) => {
      if (sortOption === 'name-asc') {
        return a.name.localeCompare(b.name);
      }
      if (sortOption === 'name-desc') {
        return b.name.localeCompare(a.name);
      }
      // 'featured' (default): preserve curated dataset order
      return 0;
    });
  }, [searchQuery, sortOption]);

  const handleSelectProject = (project: Project) => {
    if (onSelectProject) {
      onSelectProject(project.id);
    }
  };

  if (embedded) {
    return (
      <div
        className={`flex flex-col h-full w-full min-w-0 bg-slate-50/90 dark:bg-[#121212] text-slate-900 dark:text-[#F5F5F5] select-none ${className}`}
      >
        <ProjectToolbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          sortOption={sortOption}
          onSortChange={setSortOption}
          totalCount={filteredProjects.length}
          canGoBack={Boolean(searchQuery.trim())}
          onBack={() => setSearchQuery('')}
        />

        <div className="flex-1 min-h-0 min-w-0 flex flex-col bg-slate-100/70 dark:bg-[#121212] overflow-hidden">
          <ProjectGallery
            projects={filteredProjects}
            viewMode={viewMode}
            onSelectProject={handleSelectProject}
            onResetFilters={() => setSearchQuery('')}
            className="flex-1"
          />
        </div>
      </div>
    );
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Projects Explorer"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-modal flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-md select-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={`flex flex-col w-full max-w-[920px] h-[640px] max-h-[90vh] rounded-[24px] border border-black/10 dark:border-[#383838] bg-white/95 dark:bg-[#121212] text-slate-900 dark:text-[#F5F5F5] shadow-2xl shadow-slate-900/20 dark:shadow-black/85 backdrop-blur-3xl ring-1 ring-black/5 dark:ring-white/[0.06] overflow-hidden ${className}`}
          >
            {/* Window Chrome Title Bar */}
            <div className="flex items-center justify-between border-b border-black/10 dark:border-[#2A2A2A] bg-slate-100/90 dark:bg-[#181818] px-4 py-3 select-none">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Projects Window"
                  className="group flex h-3 w-3 items-center justify-center rounded-full bg-rose-500 hover:bg-rose-600 transition-colors cursor-pointer"
                >
                  <X className="h-2 w-2 text-rose-950 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
                <div className="h-3 w-3 rounded-full bg-amber-500/80 opacity-70" />
                <div className="h-3 w-3 rounded-full bg-emerald-500/80 opacity-70" />
              </div>

              <div className="flex items-center gap-2">
                <div className="flex h-5 w-5 items-center justify-center rounded-md bg-blue-600/15 dark:bg-blue-600/30 text-blue-600 dark:text-cyan-400 ring-1 ring-blue-500/30 dark:ring-cyan-500/30">
                  <FolderGit2 className="h-3.5 w-3.5" />
                </div>
                <span className="text-xs font-semibold text-slate-900 dark:text-white tracking-tight">
                  Projects — Finder
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="rounded-lg p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Finder Top Toolbar */}
            <ProjectToolbar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              sortOption={sortOption}
              onSortChange={setSortOption}
              totalCount={filteredProjects.length}
              canGoBack={Boolean(searchQuery.trim())}
              onBack={() => setSearchQuery('')}
            />

            {/* Full-Width Main Gallery Area */}
            <div className="flex-1 min-h-0 min-w-0 flex flex-col bg-slate-900/40 overflow-hidden">
              <ProjectGallery
                projects={filteredProjects}
                viewMode={viewMode}
                onSelectProject={handleSelectProject}
                onResetFilters={() => setSearchQuery('')}
                className="flex-1"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectsExplorer;
