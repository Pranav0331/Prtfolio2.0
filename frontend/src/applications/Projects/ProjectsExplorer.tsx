import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FolderGit2 } from 'lucide-react';
import { ProjectSidebar } from './ProjectSidebar';
import { ProjectToolbar } from './ProjectToolbar';
import { ProjectGallery } from './ProjectGallery';
import { ProjectDetails } from './ProjectDetails';
import { PROJECTS_DATA } from '../../data/projects';
import type {
  Project,
  ProjectCategorySlug,
  ViewMode,
  SortOption,
  ProjectsExplorerProps,
} from '../../types/project.types';

export const ProjectsExplorer: React.FC<ProjectsExplorerProps> = ({
  isOpen,
  onClose,
  selectedProjectId: initialSelectedId = null,
  onSelectProject,
  className = '',
  embedded = false,
}) => {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategorySlug>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortOption, setSortOption] = useState<SortOption>('featured');
  const [activeProject, setActiveProject] = useState<Project | null>(() => {
    if (initialSelectedId) {
      return PROJECTS_DATA.find((p) => p.id === initialSelectedId) || null;
    }
    return null;
  });

  // Sync initial selected project if passed
  useEffect(() => {
    if (initialSelectedId) {
      const found = PROJECTS_DATA.find((p) => p.id === initialSelectedId);
      if (found) setActiveProject(found);
    }
  }, [initialSelectedId]);

  // Close on Escape when no detail modal is active
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen && !activeProject) {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeProject, onClose]);

  // Filter & Sort Pipeline
  const filteredProjects = useMemo(() => {
    return PROJECTS_DATA.filter((project) => {
      // 1. Category Filter
      if (activeCategory !== 'all' && project.categorySlug !== activeCategory) {
        return false;
      }

      // 2. Search Query Filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = project.name.toLowerCase().includes(query);
        const matchesDesc = project.description.toLowerCase().includes(query);
        const matchesTech = project.technologies.some((t) =>
          t.toLowerCase().includes(query)
        );
        const matchesCat = project.category.toLowerCase().includes(query);
        return matchesName || matchesDesc || matchesTech || matchesCat;
      }

      return true;
    }).sort((a, b) => {
      // 3. Sorting
      if (sortOption === 'name-asc') {
        return a.name.localeCompare(b.name);
      }
      if (sortOption === 'name-desc') {
        return b.name.localeCompare(a.name);
      }
      // 'featured' (default): preserve order in dataset
      return 0;
    });
  }, [activeCategory, searchQuery, sortOption]);

  const handleSelectProject = (project: Project) => {
    setActiveProject(project);
    if (onSelectProject) {
      onSelectProject(project.id);
    }
  };

  const handleCloseDetails = () => {
    setActiveProject(null);
    if (onSelectProject) {
      onSelectProject(null);
    }
  };

  if (embedded) {
    return (
      <div className={`flex flex-col h-full w-full bg-slate-950/40 text-white select-none ${className}`}>
        <ProjectToolbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          sortOption={sortOption}
          onSortChange={setSortOption}
          totalCount={filteredProjects.length}
          canGoBack={activeCategory !== 'all' || !!searchQuery}
          onBack={() => {
            setActiveCategory('all');
            setSearchQuery('');
          }}
        />

        <div className="flex flex-col sm:flex-row flex-1 min-h-0 overflow-hidden relative">
          <ProjectSidebar
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />
          <div className="flex-1 min-w-0 flex flex-col bg-slate-900/40">
            <ProjectGallery
              projects={filteredProjects}
              viewMode={viewMode}
              onSelectProject={handleSelectProject}
              onResetFilters={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="flex-1"
            />
          </div>
        </div>

        {activeProject && (
          <ProjectDetails
            project={activeProject}
            isOpen={!!activeProject}
            onClose={handleCloseDetails}
          />
        )}
      </div>
    );
  }

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Projects Explorer"
            onClick={(e) => {
              if (e.target === e.currentTarget && !activeProject) onClose();
            }}
            className="fixed inset-0 z-modal flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-md select-none"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col w-full max-w-[880px] h-[640px] max-h-[90vh] rounded-[24px] border border-white/20 bg-slate-950/90 text-white shadow-2xl shadow-black/85 backdrop-blur-3xl ring-1 ring-white/10 overflow-hidden ${className}`}
            >
              {/* Window Chrome Title Bar */}
              <div className="flex items-center justify-between border-b border-white/10 bg-slate-950/70 px-4 py-3 select-none">
                {/* Traffic lights */}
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

                {/* Window Title */}
                <div className="flex items-center gap-2">
                  <div className="flex h-5 w-5 items-center justify-center rounded-md bg-blue-600/30 text-cyan-400 ring-1 ring-cyan-500/30">
                    <FolderGit2 className="h-3.5 w-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-white tracking-tight">
                    Projects — Finder
                  </span>
                </div>

                {/* Close Button */}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="rounded-lg p-1 text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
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
                canGoBack={activeCategory !== 'all' || !!searchQuery}
                onBack={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
              />

              {/* Split Pane: Sidebar + Main Content Gallery */}
              <div className="flex flex-col sm:flex-row flex-1 min-h-0 overflow-hidden">
                {/* Finder Sidebar */}
                <ProjectSidebar
                  activeCategory={activeCategory}
                  onSelectCategory={setActiveCategory}
                />

                {/* Main Gallery Area */}
                <div className="flex-1 min-w-0 flex flex-col bg-slate-900/40">
                  <ProjectGallery
                    projects={filteredProjects}
                    viewMode={viewMode}
                    onSelectProject={handleSelectProject}
                    onResetFilters={() => {
                      setActiveCategory('all');
                      setSearchQuery('');
                    }}
                    className="flex-1"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Detail Inspector Modal */}
      {activeProject && (
        <ProjectDetails
          project={activeProject}
          isOpen={!!activeProject}
          onClose={handleCloseDetails}
        />
      )}
    </>
  );
};

export default ProjectsExplorer;
