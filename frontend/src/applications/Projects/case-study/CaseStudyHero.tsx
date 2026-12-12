import React, { useState } from 'react';
import {
  Calendar,
  ExternalLink,
  FolderGit2,
  Maximize2,
  UserCheck,
  Clock,
} from 'lucide-react';
import type { Project } from '../../../types/project.types';
import {
  getStatusDotClass,
  renderProjectGlyph,
  resolveProjectAccent,
} from './caseStudyTheme';

interface CaseStudyHeroProps {
  project: Project;
  onExpandHeroImage?: (src: string, alt: string, caption?: string) => void;
}

export const CaseStudyHero: React.FC<CaseStudyHeroProps> = ({
  project,
  onExpandHeroImage,
}) => {
  const [heroImageError, setHeroImageError] = useState(false);
  const accent = resolveProjectAccent(project);
  const role = project.caseStudy?.role;
  const duration = project.caseStudy?.duration;

  const displayHost = project.links.liveDemo
    ? project.links.liveDemo.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
    : `${project.id}.local`;

  return (
    <section
      id="hero"
      className="border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#0E131D]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10 py-8 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Category, Title, Intro, Status & Actions */}
          <div className="lg:col-span-6 space-y-5 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`text-xs font-semibold uppercase tracking-wider ${accent.eyebrowText}`}
              >
                {project.category}
              </span>

              {project.status && (
                <>
                  <span className="text-slate-300 dark:text-slate-700">•</span>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:text-slate-300">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${getStatusDotClass(project.status)}`}
                    />
                    <span>{project.status}</span>
                  </span>
                </>
              )}
            </div>

            <div className="space-y-3">
              <h1 className="text-2xl sm:text-4xl lg:text-[40px] font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.14]">
                {project.name}
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-xl">
                {project.caseStudy?.subtitle || project.description}
              </p>
            </div>

            {/* Metadata Strip */}
            {(project.date || role || duration) && (
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-slate-500 dark:text-slate-400">
                {project.date && (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{project.date}</span>
                  </span>
                )}
                {role && (
                  <span className="inline-flex items-center gap-1.5">
                    <UserCheck className="h-3.5 w-3.5" />
                    <span>{role}</span>
                  </span>
                )}
                {duration && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{duration}</span>
                  </span>
                )}
              </div>
            )}

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.links.liveDemo ? (
                <a
                  href={project.links.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${accent.buttonBg}`}
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Live demo link will be added once verified"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/[0.04] px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-400 dark:text-slate-500 cursor-not-allowed"
                >
                  <span>Live Demo Pending</span>
                </button>
              )}

              {project.links.github ? (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-white/[0.04] hover:bg-slate-50 dark:hover:bg-white/[0.08] px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <FolderGit2 className="h-4 w-4" />
                  <span>GitHub Repository</span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Repository URL will be added in the next content update"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.02] px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-400 dark:text-slate-500 cursor-not-allowed"
                >
                  <FolderGit2 className="h-4 w-4" />
                  <span>GitHub Repo Pending</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Clean Browser-Style Screenshot Frame */}
          <div className="lg:col-span-6 min-w-0">
            <div
              className={`rounded-xl border ${accent.subtleBorder} ${accent.softSurface} p-3 sm:p-4`}
            >
              <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131926] shadow-sm">
                {/* Browser Frame Header */}
                <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/10 bg-slate-50 dark:bg-[#171E2E] px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/20" />
                  </div>
                  <div className="max-w-[65%] truncate rounded bg-white dark:bg-black/30 border border-slate-200/80 dark:border-white/10 px-2.5 py-0.5 text-[10px] font-mono text-slate-500 dark:text-slate-400">
                    {displayHost}
                  </div>
                  <div className="w-8 flex justify-end">
                    {project.imageUrl && !heroImageError && onExpandHeroImage && (
                      <button
                        type="button"
                        onClick={() =>
                          onExpandHeroImage(
                            project.imageUrl!,
                            project.name,
                            `${project.name} — Primary Preview`
                          )
                        }
                        aria-label={`Expand preview screenshot for ${project.name}`}
                        title="Expand preview"
                        className="rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors cursor-pointer"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Screenshot Viewport */}
                <div className="relative aspect-[16/10] w-full bg-slate-100 dark:bg-[#0D111A] flex items-center justify-center overflow-hidden">
                  {project.imageUrl && !heroImageError ? (
                    <button
                      type="button"
                      onClick={() =>
                        onExpandHeroImage?.(
                          project.imageUrl!,
                          project.name,
                          `${project.name} — Primary Preview`
                        )
                      }
                      className="group relative h-full w-full cursor-zoom-in focus-visible:outline-none"
                      aria-label={`View full-size preview for ${project.name}`}
                    >
                      <img
                        src={project.imageUrl}
                        alt={project.name}
                        onError={() => setHeroImageError(true)}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
                      />
                    </button>
                  ) : (
                    <div className="flex flex-col items-center justify-center px-6 py-8 text-center space-y-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 shadow-2xs">
                        {renderProjectGlyph(project.iconName, 'h-6 w-6')}
                      </div>
                      <div className="space-y-1 max-w-xs">
                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                          Screenshot Preview Pending
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                          Actual application screenshot will display here once the asset is added.
                        </p>
                        {project.imageUrl && (
                          <p className="pt-1 font-mono text-[10px] text-slate-400 dark:text-slate-500 break-all">
                            {project.imageUrl}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudyHero;
