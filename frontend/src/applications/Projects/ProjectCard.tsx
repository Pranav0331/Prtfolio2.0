import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Sparkles,
  Layers,
  Activity,
  ExternalLink,
  ArrowRight,
  FolderGit2,
} from 'lucide-react';
import type { Project, ViewMode } from '../../types/project.types';

interface ProjectCardProps {
  project: Project;
  viewMode?: ViewMode;
  onSelect: (project: Project) => void;
  className?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  viewMode = 'grid',
  onSelect,
  className = '',
}) => {
  const [imageError, setImageError] = useState(false);

  const renderIcon = (iconName?: string) => {
    switch (iconName) {
      case 'code':
        return <Code2 className="h-6 w-6 text-white" />;
      case 'sparkles':
        return <Sparkles className="h-6 w-6 text-white" />;
      case 'layers':
        return <Layers className="h-6 w-6 text-white" />;
      case 'activity':
        return <Activity className="h-6 w-6 text-white" />;
      default:
        return <FolderGit2 className="h-6 w-6 text-white" />;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(project);
    }
  };

  // 1. LIST VIEW RENDERING
  if (viewMode === 'list') {
    return (
      <motion.div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(project)}
        onKeyDown={handleKeyDown}
        whileHover={{ x: 2 }}
        className={`group flex w-full min-w-0 items-center justify-between gap-4 rounded-xl border border-black/[0.08] dark:border-[#383838] bg-white dark:bg-[#1C1C1E] hover:bg-slate-50 dark:hover:bg-[#242424] hover:border-blue-500/40 dark:hover:border-[#4A4A4D] p-3.5 shadow-2xs dark:shadow-none transition-all cursor-pointer select-none ${className}`}
        aria-label={`View details for ${project.name}`}
      >
        <div className="flex items-center gap-3 min-w-0">
          {/* Mini Thumbnail */}
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-tr ${
              project.fallbackGradient || 'from-blue-600 to-indigo-600'
            } shadow-sm ring-1 ring-black/10 dark:ring-white/10 overflow-hidden`}
          >
            {(project.thumbnailUrl || project.imageUrl) && !imageError ? (
              <img
                src={project.thumbnailUrl || project.imageUrl}
                alt=""
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-top"
                loading="lazy"
                decoding="async"
              />
            ) : (
              <div className="scale-75">{renderIcon(project.iconName)}</div>
            )}
          </div>

          {/* Project Details */}
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h4 className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-[#F5F5F5] truncate group-hover:text-blue-600 dark:group-hover:text-[#0A84FF] transition-colors">
                {project.name}
              </h4>
              <span className="shrink-0 text-[10px] font-medium text-slate-600 dark:text-[#A1A1AA] bg-slate-100 dark:bg-[#2C2C2E] px-2 py-0.5 rounded-full border border-slate-200/80 dark:border-[#383838]">
                {project.category}
              </span>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-[#A1A1AA] truncate mt-0.5">
              {project.description}
            </p>
          </div>
        </div>

        {/* Right Info: Tech Pills & Action */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:flex items-center gap-1.5">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="text-[10px] text-slate-700 dark:text-[#A1A1AA] bg-slate-100 dark:bg-[#2C2C2E] border border-slate-200/80 dark:border-[#383838] px-2 py-0.5 rounded-md"
              >
                {tech}
              </span>
            ))}
          </div>
          <ArrowRight className="h-4 w-4 text-slate-400 dark:text-[#8E8E93] group-hover:text-slate-900 dark:group-hover:text-[#F5F5F5] group-hover:translate-x-1 transition-all" />
        </div>
      </motion.div>
    );
  }

  // 2. GRID VIEW RENDERING
  return (
    <motion.article
      role="button"
      tabIndex={0}
      onClick={() => onSelect(project)}
      onKeyDown={handleKeyDown}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`group flex h-full min-w-0 flex-col justify-between rounded-2xl border border-black/[0.08] dark:border-[#383838] bg-white dark:bg-[#1C1C1E] hover:bg-slate-50/90 dark:hover:bg-[#242424] hover:border-blue-500/40 dark:hover:border-[#4A4A4D] p-4 shadow-md shadow-slate-900/[0.06] dark:shadow-lg dark:shadow-black/40 backdrop-blur-xl ring-1 ring-black/[0.03] dark:ring-white/[0.04] transition-all cursor-pointer select-none overflow-hidden ${className}`}
      aria-label={`View details for ${project.name}`}
    >
      <div>
        {/* Project Thumbnail with Gradient Fallback */}
        <div
          className={`relative aspect-[16/9] max-h-44 w-full rounded-xl bg-gradient-to-tr ${
            project.fallbackGradient || 'from-blue-600 to-indigo-600'
          } mb-3.5 shadow-inner ring-1 ring-black/[0.08] dark:ring-white/10 overflow-hidden flex items-center justify-center`}
        >
          {(project.thumbnailUrl || project.imageUrl) && !imageError ? (
            <img
              src={project.thumbnailUrl || project.imageUrl}
              alt={project.name}
              onError={() => setImageError(true)}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <motion.div
              whileHover={{ scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="flex flex-col items-center gap-1.5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md shadow-md ring-1 ring-white/25">
                {renderIcon(project.iconName)}
              </div>
            </motion.div>
          )}

          {/* Status Badge */}
          {project.status && (
            <div className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-black/50 border border-white/20 px-2 py-0.5 text-[9px] font-medium text-white/95 backdrop-blur-md">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  project.status === 'Live'
                    ? 'bg-emerald-400'
                    : project.status === 'Completed'
                    ? 'bg-blue-400'
                    : 'bg-amber-400'
                }`}
              />
              <span>{project.status}</span>
            </div>
          )}
        </div>

        {/* Category & Title */}
        <div className="space-y-1 mb-2">
          <div className="text-[10px] font-semibold text-blue-600 dark:text-[#0A84FF] uppercase tracking-wider">
            {project.category}
          </div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-[#F5F5F5] group-hover:text-blue-600 dark:group-hover:text-[#0A84FF] transition-colors line-clamp-1">
            {project.name}
          </h4>
          <p className="text-xs text-slate-600 dark:text-[#A1A1AA] leading-relaxed line-clamp-2">
            {project.description}
          </p>
        </div>
      </div>

      {/* Footer: Tech Stack & Actions */}
      <div className="pt-2 border-t border-black/[0.07] dark:border-[#2A2A2A] mt-2">
        <div className="flex flex-wrap items-center gap-1 mb-2.5">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="text-[10px] font-medium text-slate-700 dark:text-[#A1A1AA] bg-slate-100 dark:bg-[#2C2C2E] border border-slate-200/80 dark:border-[#383838] px-2 py-0.5 rounded-md"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="text-[9px] text-slate-500 dark:text-[#8E8E93] font-medium px-1">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-[#A1A1AA] group-hover:text-blue-600 dark:group-hover:text-[#0A84FF] font-medium transition-colors">
          <span>View Details</span>
          <div className="flex items-center gap-1.5">
            {/* Live Demo Quick Indicator (only if URL exists) */}
            {project.links.liveDemo && (
              <span
                title="Live Demo Available"
                className="flex h-5 w-5 items-center justify-center rounded-md bg-emerald-500/15 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400"
              >
                <ExternalLink className="h-3 w-3" />
              </span>
            )}
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;

