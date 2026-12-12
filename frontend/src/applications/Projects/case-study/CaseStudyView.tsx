import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderGit2,
  X,
} from 'lucide-react';
import type { Project, ProjectScreenshot } from '../../../types/project.types';
import { CaseStudyHero } from './CaseStudyHero';
import {
  CaseStudySections,
  getAvailableCaseStudySections,
} from './CaseStudySections';
import { getStatusDotClass, resolveProjectAccent } from './caseStudyTheme';

interface CaseStudyViewProps {
  project: Project;
  allProjects: Project[];
  onBack: () => void;
  onSelectProject: (projectId: string) => void;
}

interface LightboxState {
  items: ProjectScreenshot[];
  index: number;
}

export const CaseStudyView: React.FC<CaseStudyViewProps> = ({
  project,
  allProjects,
  onBack,
  onSelectProject,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const currentIndex = useMemo(
    () => Math.max(0, allProjects.findIndex((p) => p.id === project.id)),
    [allProjects, project.id]
  );
  const prevProject =
    allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length] || project;
  const nextProject =
    allProjects[(currentIndex + 1) % allProjects.length] || project;

  const sections = useMemo(() => getAvailableCaseStudySections(project), [project]);
  const accent = resolveProjectAccent(project);

  // Scroll document back to top when switching projects cleanly
  useEffect(() => {
    setLightbox(null);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [project.id]);

  // Keyboard navigation for lightbox and Previous/Next case study
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (lightbox) {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          setLightbox(null);
          return;
        }
        if (e.key === 'ArrowRight' && lightbox.items.length > 1) {
          e.preventDefault();
          setLightbox((prev) =>
            prev
              ? { ...prev, index: (prev.index + 1) % prev.items.length }
              : null
          );
        } else if (e.key === 'ArrowLeft' && lightbox.items.length > 1) {
          e.preventDefault();
          setLightbox((prev) =>
            prev
              ? {
                  ...prev,
                  index: (prev.index - 1 + prev.items.length) % prev.items.length,
                }
              : null
          );
        }
        return;
      }

      if (e.key === 'ArrowRight' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        onSelectProject(nextProject.id);
      } else if (e.key === 'ArrowLeft' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        onSelectProject(prevProject.id);
      }
    };

    // Capture phase ensures Escape closes Lightbox before global window Escape fires
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [lightbox, nextProject.id, prevProject.id, onSelectProject]);

  const scrollToSection = (sectionId: string) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const el = container.querySelector(`#${CSS.escape(sectionId)}`);
    el?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  const openHeroLightbox = (src: string, alt: string, caption?: string) => {
    setLightbox({
      items: [{ id: `${project.id}-hero`, src, alt, caption }],
      index: 0,
    });
  };

  const openGalleryLightbox = (index: number) => {
    const shots = project.caseStudy?.screenshots || [];
    if (shots.length === 0) return;
    setLightbox({ items: shots, index });
  };

  const activeLightboxItem = lightbox ? lightbox.items[lightbox.index] : null;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, y: 6 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col h-full w-full min-w-0 bg-slate-50 dark:bg-[#0B0F17] text-slate-900 dark:text-slate-100 select-text"
      aria-label={`${project.name} Case Study`}
    >
      {/* Top Document Navigation Bar */}
      <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#0E131D]/95 px-4 sm:px-6 py-2.5 backdrop-blur-md select-none shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] hover:bg-slate-100 dark:hover:bg-white/[0.08] px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Projects</span>
          </button>

          <div className="hidden md:flex items-center gap-2 min-w-0 text-xs text-slate-500 dark:text-slate-400">
            <span>/</span>
            <span className="truncate font-medium text-slate-800 dark:text-slate-200 max-w-[260px] lg:max-w-md">
              {project.name}
            </span>
          </div>
        </div>

        {/* Previous / Next Project Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="hidden sm:inline-block mr-1 text-[11px] font-mono text-slate-500 dark:text-slate-400">
            {currentIndex + 1} / {allProjects.length}
          </span>
          <button
            type="button"
            onClick={() => onSelectProject(prevProject.id)}
            title={`Previous Project: ${prevProject.name}`}
            aria-label={`Previous Project: ${prevProject.name}`}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] hover:bg-slate-50 dark:hover:bg-white/[0.08] px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Previous</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectProject(nextProject.id)}
            title={`Next Project: ${nextProject.name}`}
            aria-label={`Next Project: ${nextProject.name}`}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] hover:bg-slate-50 dark:hover:bg-white/[0.08] px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Scrollable Case Study Document */}
      <div
        ref={scrollContainerRef}
        className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden [scrollbar-width:thin] [scrollbar-color:rgba(148,163,184,0.35)_transparent]"
      >
        <CaseStudyHero project={project} onExpandHeroImage={openHeroLightbox} />

        {/* Document Body + Metadata Sidebar */}
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10 py-8 sm:py-12">
          {/* Tablet & Mobile Compact Project Metadata Panel */}
          <div className="lg:hidden mb-8 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111722] p-4 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Category
              </div>
              <div className="mt-0.5 font-semibold text-slate-900 dark:text-slate-100">
                {project.category}
              </div>
            </div>
            {project.status && (
              <div>
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Status
                </div>
                <div className="mt-0.5 inline-flex items-center gap-1.5 font-semibold text-slate-900 dark:text-slate-100">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${getStatusDotClass(project.status)}`}
                  />
                  <span>{project.status}</span>
                </div>
              </div>
            )}
            {project.date && (
              <div>
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Timeline
                </div>
                <div className="mt-0.5 font-semibold text-slate-900 dark:text-slate-100">
                  {project.date}
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Desktop Sticky Project Metadata & Table of Contents */}
            <aside className="hidden lg:block lg:col-span-3 sticky top-6 space-y-6 select-none">
              {/* Project Info Card */}
              <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111722] p-4 space-y-3.5">
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Project Information
                </h3>

                <dl className="space-y-3 text-xs">
                  <div>
                    <dt className="text-slate-500 dark:text-slate-400">Category</dt>
                    <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                      {project.category}
                    </dd>
                  </div>

                  {project.status && (
                    <div>
                      <dt className="text-slate-500 dark:text-slate-400">Status</dt>
                      <dd className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-slate-900 dark:text-slate-100">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${getStatusDotClass(project.status)}`}
                        />
                        <span>{project.status}</span>
                      </dd>
                    </div>
                  )}

                  {project.date && (
                    <div>
                      <dt className="text-slate-500 dark:text-slate-400">Year</dt>
                      <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                        {project.date}
                      </dd>
                    </div>
                  )}

                  {project.caseStudy?.role && (
                    <div>
                      <dt className="text-slate-500 dark:text-slate-400">Role</dt>
                      <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                        {project.caseStudy.role}
                      </dd>
                    </div>
                  )}

                  <div>
                    <dt className="text-slate-500 dark:text-slate-400">Core Stack</dt>
                    <dd className="mt-1 flex flex-wrap gap-1">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] px-2 py-0.5 text-[11px] text-slate-700 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>

                {(project.links.liveDemo || project.links.github) && (
                  <div className="pt-3 border-t border-slate-100 dark:border-white/10 flex flex-col gap-2">
                    {project.links.liveDemo && (
                      <a
                        href={project.links.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${accent.buttonBg}`}
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] hover:bg-slate-100 dark:hover:bg-white/[0.08] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                        <ExternalLink className="h-3 w-3 text-slate-400" />
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* Dynamic Table of Contents */}
              {sections.length > 1 && (
                <nav
                  aria-label="Case study sections"
                  className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111722] p-4 space-y-2.5"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    On This Page
                  </div>
                  <ul className="space-y-1">
                    {sections.map((sec) => (
                      <li key={sec.id}>
                        <button
                          type="button"
                          onClick={() => scrollToSection(sec.id)}
                          className="w-full rounded-md px-2.5 py-1.5 text-left text-xs text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.05] hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
                        >
                          {sec.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </aside>

            {/* Main Readable Case Study Column */}
            <main className="lg:col-span-9 min-w-0 max-w-3xl">
              <CaseStudySections
                project={project}
                prevProject={prevProject}
                nextProject={nextProject}
                onSelectProject={onSelectProject}
                onBack={onBack}
                onExpandGalleryImage={openGalleryLightbox}
              />
            </main>
          </div>
        </div>
      </div>

      {/* Expandable Screenshot Lightbox */}
      {lightbox && activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded Screenshot Preview"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightbox(null);
          }}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/85 p-4 sm:p-8 backdrop-blur-xs"
        >
          <div className="relative flex max-h-full w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0E131D] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs text-slate-200">
              <span className="truncate font-medium">
                {activeLightboxItem.caption || activeLightboxItem.alt}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                {lightbox.items.length > 1 && (
                  <span className="font-mono text-[11px] text-slate-400">
                    {lightbox.index + 1} / {lightbox.items.length}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Close expanded preview"
                  className="rounded-md p-1 text-slate-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex items-center justify-center bg-black p-2 sm:p-4 max-h-[80vh]">
              <img
                src={activeLightboxItem.src}
                alt={activeLightboxItem.alt}
                className="max-h-[74vh] w-auto max-w-full rounded object-contain"
              />

              {lightbox.items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index - 1 + prev.items.length) % prev.items.length,
                            }
                          : null
                      )
                    }
                    aria-label="Previous screenshot"
                    className="absolute left-3 rounded-full bg-black/70 p-2 text-white hover:bg-black border border-white/15 cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? { ...prev, index: (prev.index + 1) % prev.items.length }
                          : null
                      )
                    }
                    aria-label="Next screenshot"
                    className="absolute right-3 rounded-full bg-black/70 p-2 text-white hover:bg-black border border-white/15 cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default CaseStudyView;
