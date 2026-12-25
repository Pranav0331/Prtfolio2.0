import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  CheckCircle2,
  Calendar,
  Layers,
  Sparkles,
  Code2,
  Activity,
  FolderGit2,
} from 'lucide-react';
import type { ProjectDetailsProps } from '../../types/project.types';

export const ProjectDetails: React.FC<ProjectDetailsProps> = ({
  project,
  isOpen,
  onClose,
  className = '',
}) => {
  const [imageError, setImageError] = useState(false);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const renderProjectIcon = (iconName?: string) => {
    switch (iconName) {
      case 'code':
        return <Code2 className="h-10 w-10 text-white" />;
      case 'sparkles':
        return <Sparkles className="h-10 w-10 text-white" />;
      case 'layers':
        return <Layers className="h-10 w-10 text-white" />;
      case 'activity':
        return <Activity className="h-10 w-10 text-white" />;
      default:
        return <FolderGit2 className="h-10 w-10 text-white" />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-details-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-md select-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className={`flex flex-col w-full max-w-[620px] max-h-[88vh] rounded-[24px] border border-[#383838] bg-[#121212] text-[#F5F5F5] shadow-2xl shadow-black/90 backdrop-blur-3xl ring-1 ring-white/[0.06] overflow-hidden select-text ${className}`}
          >
            {/* 1. Header Toolbar */}
            <div className="flex items-center justify-between border-b border-[#2A2A2A] bg-[#181818] px-4 py-3 select-none">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="group flex h-3 w-3 items-center justify-center rounded-full bg-rose-500 hover:bg-rose-600 transition-colors cursor-pointer"
                >
                  <X className="h-2 w-2 text-rose-950 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
                <div className="h-3 w-3 rounded-full bg-amber-500/80 opacity-70" />
                <div className="h-3 w-3 rounded-full bg-emerald-500/80 opacity-70" />
              </div>

              <div className="text-xs font-semibold text-slate-300 tracking-tight">
                Project Inspector
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Project Details"
                className="rounded-lg p-1 text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* 2. Scrollable Content Body */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.1)_transparent]">
              {/* Banner / Large Preview */}
              <div
                className={`relative h-44 sm:h-52 w-full rounded-2xl bg-gradient-to-tr ${
                  project.fallbackGradient || 'from-blue-600 to-indigo-600'
                } shadow-md ring-1 ring-white/15 overflow-hidden flex items-center justify-center select-none`}
              >
                {project.imageUrl && !imageError ? (
                  <img
                    src={project.imageUrl}
                    alt={project.name}
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white/15 backdrop-blur-md shadow-lg ring-1 ring-white/30">
                      {renderProjectIcon(project.iconName)}
                    </div>
                    <span className="text-xs font-medium text-white/80">
                      {project.name}
                    </span>
                  </div>
                )}

                {/* Status Badge */}
                {project.status && (
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-black/60 border border-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md shadow-sm">
                    <span
                      className={`h-2 w-2 rounded-full ${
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

              {/* Title & Metadata */}
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-cyan-950/80 border border-cyan-500/30 px-2.5 py-0.5 text-xs font-semibold text-cyan-300">
                    {project.category}
                  </span>
                  {project.date && (
                    <span className="flex items-center gap-1 text-xs text-slate-400 font-medium">
                      <Calendar className="h-3 w-3" />
                      <span>{project.date}</span>
                    </span>
                  )}
                </div>
                <h3
                  id="project-details-title"
                  className="text-xl sm:text-2xl font-bold text-white tracking-tight"
                >
                  {project.name}
                </h3>
                <p className="text-xs sm:text-[13px] leading-relaxed text-slate-300">
                  {project.detailedDescription || project.description}
                </p>
              </div>

              {/* Problem Solved Section (if available) */}
              {project.problemSolved && (
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 space-y-1">
                  <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
                    Problem & Objectives
                  </h4>
                  <p className="text-xs leading-relaxed text-slate-300">
                    {project.problemSolved}
                  </p>
                </div>
              )}

              {/* Key Features (if available) */}
              {project.keyFeatures && project.keyFeatures.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
                    Key Features
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {project.keyFeatures.map((feat, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 rounded-lg bg-white/[0.03] border border-white/5 p-2.5 text-xs text-slate-300"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Technologies Used */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
                  Technologies & Architecture
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-medium text-slate-200 shadow-2xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Personal Contribution (if available) */}
              {project.contribution && (
                <div className="rounded-xl border border-white/10 bg-blue-950/20 p-3.5 space-y-1">
                  <h4 className="text-xs font-semibold text-blue-300 uppercase tracking-wider">
                    My Engineering Role & Contribution
                  </h4>
                  <p className="text-xs leading-relaxed text-slate-300">
                    {project.contribution}
                  </p>
                </div>
              )}
            </div>

            {/* 3. Action Footer Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-slate-900/80 px-5 sm:px-6 py-3.5 backdrop-blur-md select-none">
              <div className="flex items-center gap-2">
                {/* Live Demo button (only rendered if URL exists) */}
                {project.links.liveDemo && (
                  <motion.a
                    href={project.links.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 active:bg-blue-700 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-blue-600/30 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <span>Visit Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </motion.a>
                )}

                {/* GitHub button (only rendered if URL exists) */}
                {project.links.github && (
                  <motion.a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/[0.08] hover:bg-white/[0.14] px-4 py-2 text-xs font-semibold text-white transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
                  >
                    <span>View Source Code</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </motion.a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] px-4 py-2 text-xs font-medium text-slate-300 transition-colors cursor-pointer"
              >
                Close Inspector
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectDetails;
