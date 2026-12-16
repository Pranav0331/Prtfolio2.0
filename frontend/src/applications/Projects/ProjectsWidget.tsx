import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FolderGit2,
  ArrowRight,
  Sparkles,
  ExternalLink,
  Code2,
  Layers,
  Activity,
} from 'lucide-react';
import { PROJECTS_DATA } from '../../data/projects';
import type { ProjectsWidgetProps, Project } from '../../types/project.types';

export const ProjectsWidget: React.FC<ProjectsWidgetProps> = ({
  onViewAllProjects,
  onSelectProject,
  className = '',
}) => {
  // Show top 2 featured projects in the compact desktop widget
  const featuredProjects = PROJECTS_DATA.slice(0, 2);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setImageErrors((prev) => ({ ...prev, [id]: true }));
  };

  const getIcon = (iconName?: string) => {
    switch (iconName) {
      case 'code':
        return <Code2 className="h-5 w-5 text-white" />;
      case 'sparkles':
        return <Sparkles className="h-5 w-5 text-white" />;
      case 'layers':
        return <Layers className="h-5 w-5 text-white" />;
      case 'activity':
        return <Activity className="h-5 w-5 text-white" />;
      default:
        return <FolderGit2 className="h-5 w-5 text-white" />;
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3, transition: { duration: 0.2, ease: 'easeOut' } }}
      className={`group relative w-full min-w-0 max-w-[820px] rounded-[22px] border border-white/70 bg-white/95 text-slate-800 shadow-2xl shadow-slate-950/25 backdrop-blur-2xl ring-1 ring-black/[0.08] transition-shadow duration-300 hover:shadow-indigo-950/35 overflow-hidden select-none p-4 sm:p-5 ${className}`}
      aria-label="Featured Projects Desktop Widget"
    >
      {/* 1. Header with Title & Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 ring-1 ring-blue-600/20">
            <FolderGit2 className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight leading-tight">
              Featured Projects
            </h3>
            <p className="text-[11px] text-slate-500 font-medium">
              Things I've been building.
            </p>
          </div>
        </div>

        {/* View All Projects Button */}
        <motion.button
          type="button"
          onClick={onViewAllProjects}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-1.5 rounded-xl bg-slate-100 hover:bg-blue-50 hover:text-blue-600 border border-slate-200/80 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors cursor-pointer self-start sm:self-auto"
        >
          <span>View All ({PROJECTS_DATA.length})</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </motion.button>
      </div>

      {/* 2. Featured Project Previews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 min-w-0">
        {featuredProjects.map((project: Project) => {
          const isError = imageErrors[project.id];

          return (
            <motion.div
              key={project.id}
              role="button"
              tabIndex={0}
              onClick={() => onSelectProject ? onSelectProject(project.id) : onViewAllProjects()}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject ? onSelectProject(project.id) : onViewAllProjects();
                }
              }}
              whileHover={{ y: -2 }}
              className="group/card min-w-0 flex flex-col justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 hover:bg-slate-50 hover:border-slate-300 p-3 shadow-2xs transition-all cursor-pointer overflow-hidden"
            >
              <div>
                {/* Visual Thumbnail */}
                <div
                  className={`relative h-24 w-full rounded-lg bg-gradient-to-tr ${
                    project.fallbackGradient || 'from-blue-600 to-indigo-600'
                  } mb-2.5 overflow-hidden flex items-center justify-center shadow-xs ring-1 ring-black/5`}
                >
                  {(project.thumbnailUrl || project.imageUrl) && !isError ? (
                    <img
                      src={project.thumbnailUrl || project.imageUrl}
                      alt={project.name}
                      onError={() => handleImageError(project.id)}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/card:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm ring-1 ring-white/30">
                      {getIcon(project.iconName)}
                    </div>
                  )}

                  {/* Status Tag */}
                  {project.status && (
                    <div className="absolute top-1.5 right-1.5 rounded-full bg-black/50 px-2 py-0.5 text-[9px] font-semibold text-white backdrop-blur-md">
                      {project.status}
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="space-y-0.5">
                  <div className="text-[10px] font-semibold text-blue-600 uppercase tracking-wide">
                    {project.category}
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover/card:text-blue-600 transition-colors line-clamp-1">
                    {project.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Bottom Technologies & Quick Action */}
              <div className="pt-2 mt-2 border-t border-slate-200/60 flex items-center justify-between">
                <div className="flex flex-wrap items-center gap-1">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-white border border-slate-200/80 px-1.5 py-0.5 text-[9px] font-medium text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-1 text-[11px] font-semibold text-blue-600 group-hover/card:translate-x-0.5 transition-transform">
                  <span>Explore</span>
                  {project.links.liveDemo ? (
                    <ExternalLink className="h-3 w-3" />
                  ) : (
                    <ArrowRight className="h-3 w-3" />
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
};

export default ProjectsWidget;

