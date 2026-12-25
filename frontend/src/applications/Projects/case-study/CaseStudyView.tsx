import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  PanelLeft,
  X,
} from 'lucide-react';
import type { Project, ProjectScreenshot } from '../../../types/project.types';
import { CaseStudyHero } from './CaseStudyHero';
import { CaseStudySidebar } from './CaseStudySidebar';
import {
  CaseStudySections,
  getAvailableCaseStudySections,
} from './CaseStudySections';
import { resolveProjectAccent } from './caseStudyTheme';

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
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const currentIndex = useMemo(
    () => Math.max(0, allProjects.findIndex((p) => p.id === project.id)),
    [allProjects, project.id]
  );
  const prevProject =
    allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length] || project;
  const nextProject =
    allProjects[(currentIndex + 1) % allProjects.length] || project;

  const sections = useMemo(() => getAvailableCaseStudySections(project), [project]);
  const [activeSectionId, setActiveSectionId] = useState<string>(
    sections[0]?.id || 'overview'
  );
  const accent = resolveProjectAccent(project);

  // Reset scroll, active section, and lightbox when switching projects
  useEffect(() => {
    setLightbox(null);
    setIsMobileSidebarOpen(false);
    setActiveSectionId(sections[0]?.id || 'overview');
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [project.id, sections]);

  // IntersectionObserver for automatic sticky section underline tracking
  useEffect(() => {
    const rootEl = scrollContainerRef.current;
    if (!rootEl || sections.length === 0) return;

    const observedElements = sections
      .map((s) => rootEl.querySelector(`#${CSS.escape(s.id)}`))
      .filter((el): el is Element => Boolean(el));

    if (observedElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target?.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      {
        root: rootEl,
        rootMargin: '-20% 0px -65% 0px',
        threshold: [0, 0.1, 0.5],
      }
    );

    observedElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [project.id, sections]);

  // Keyboard navigation for lightbox and Previous/Next project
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
            prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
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

      if (isMobileSidebarOpen && e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        setIsMobileSidebarOpen(false);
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

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [lightbox, isMobileSidebarOpen, nextProject.id, prevProject.id, onSelectProject]);

  const scrollToSection = (sectionId: string) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    setActiveSectionId(sectionId);
    const el = container.querySelector(`#${CSS.escape(sectionId)}`);
    el?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const openSingleLightbox = (shot: ProjectScreenshot) => {
    const gallery = project.caseStudy?.screenshots || [];
    const matchingIndex = gallery.findIndex((item) => item.src === shot.src);
    if (matchingIndex >= 0) {
      setLightbox({ items: gallery, index: matchingIndex });
      return;
    }
    setLightbox({ items: [shot], index: 0 });
  };

  const openGalleryLightbox = (index: number) => {
    const shots = project.caseStudy?.screenshots || [];
    if (shots.length === 0) return;
    setLightbox({ items: shots, index });
  };

  const activeLightboxItem = lightbox ? lightbox.items[lightbox.index] : null;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      className="flex flex-col h-full w-full min-w-0 bg-[#F8F8F7] dark:bg-[#121212] text-[#171717] dark:text-[#F5F5F5] select-text"
      aria-label={`${project.name} Case Study`}
    >
      {/* Breadcrumb & Project Switcher Sub-Toolbar */}
      <div className="flex items-center justify-between gap-3 h-11 px-4 sm:px-6 border-b border-black/[0.08] dark:border-white/[0.08] bg-[#FFFFFF] dark:bg-[#181818] select-none shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setIsMobileSidebarOpen(true)}
            aria-label="Open projects navigation drawer"
            className="md:hidden inline-flex items-center justify-center rounded-md border border-black/10 dark:border-white/10 p-1.5 text-[#525252] dark:text-[#A3A3A3] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] cursor-pointer"
          >
            <PanelLeft className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onBack}
            className="md:hidden inline-flex items-center gap-1.5 rounded-md border border-black/10 dark:border-white/10 px-2.5 py-1 text-xs font-medium text-[#525252] dark:text-[#D4D4D4] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Projects</span>
          </button>

          <div className="hidden md:flex items-center gap-2 min-w-0 text-xs text-[#737373] dark:text-[#8E8E8E]">
            <button
              type="button"
              onClick={onBack}
              className="hover:text-[#171717] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
            >
              Projects
            </button>
            <span>/</span>
            <span className="truncate font-medium text-[#171717] dark:text-[#F5F5F5]">
              {project.name}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="hidden sm:inline-block mr-1.5 text-[11px] font-mono text-[#737373] dark:text-[#8E8E8E]">
            {currentIndex + 1} / {allProjects.length}
          </span>
          <button
            type="button"
            onClick={() => onSelectProject(prevProject.id)}
            title={`Previous Project: ${prevProject.name}`}
            aria-label={`Previous Project: ${prevProject.name}`}
            className="inline-flex items-center gap-1 rounded-md border border-black/10 dark:border-white/10 bg-[#F8F8F7] dark:bg-[#141414] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] px-2.5 py-1 text-xs font-medium text-[#171717] dark:text-[#E5E5E5] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Previous</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectProject(nextProject.id)}
            title={`Next Project: ${nextProject.name}`}
            aria-label={`Next Project: ${nextProject.name}`}
            className="inline-flex items-center gap-1 rounded-md border border-black/10 dark:border-white/10 bg-[#F8F8F7] dark:bg-[#141414] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] px-2.5 py-1 text-xs font-medium text-[#171717] dark:text-[#E5E5E5] transition-colors cursor-pointer"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Main Two-Pane Body: Persistent Finder Sidebar + Full-Width Scrollable Document */}
      <div className="flex flex-1 min-h-0 overflow-hidden relative">
        <CaseStudySidebar
          projects={allProjects}
          activeProject={project}
          onSelectProject={onSelectProject}
          onBack={onBack}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        <div
          ref={scrollContainerRef}
          className="flex-1 min-w-0 overflow-y-auto overflow-x-hidden [scrollbar-width:thin] [scrollbar-color:rgba(120,120,120,0.3)_transparent]"
        >
          {/* Full-Width Editorial Hero */}
          <CaseStudyHero project={project} onNavigateSection={scrollToSection} />

          {/* Sticky Horizontal Section Navigation Bar */}
          {sections.length > 0 && (
            <nav
              aria-label="Case study sections"
              className="sticky top-0 z-20 border-b border-black/[0.08] dark:border-white/[0.08] bg-[#F8F8F7]/95 dark:bg-[#121212]/95 backdrop-blur-md select-none"
            >
              <div
                className={`mx-auto max-w-[1120px] px-6 sm:px-10 lg:px-14 flex items-center ${
                  sections.length > 10 ? 'gap-3 lg:gap-3.5' : 'gap-4 lg:gap-[18px]'
                } overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
              >
                {sections.map((sec) => {
                  const isActive = activeSectionId === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => scrollToSection(sec.id)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`relative whitespace-nowrap py-3.5 ${
                        sections.length > 10 ? 'text-xs' : 'text-xs sm:text-[13px]'
                      } font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'text-[#171717] dark:text-[#F5F5F5]'
                          : 'text-[#737373] dark:text-[#8E8E8E] hover:text-[#171717] dark:hover:text-[#D4D4D4]'
                      }`}
                    >
                      <span>{sec.label}</span>
                      {isActive && (
                        <span
                          className={`absolute inset-x-0 bottom-0 h-[2px] ${accent.underlineBg}`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </nav>
          )}

          {/* Editorial Storytelling Content */}
          <CaseStudySections
            project={project}
            prevProject={prevProject}
            nextProject={nextProject}
            onSelectProject={onSelectProject}
            onBack={onBack}
            onExpandGalleryImage={openGalleryLightbox}
            onExpandScreenshot={openSingleLightbox}
          />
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
          <div className="relative flex max-h-full w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-black/15 dark:border-white/15 bg-white dark:bg-[#181818] shadow-2xl">
            <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 px-4 py-2.5 text-xs text-[#171717] dark:text-[#E5E5E5]">
              <span className="truncate font-medium">
                {activeLightboxItem.caption || activeLightboxItem.alt}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                {lightbox.items.length > 1 && (
                  <span className="font-mono text-[11px] text-[#525252] dark:text-[#A3A3A3]">
                    {lightbox.index + 1} / {lightbox.items.length}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Close expanded preview"
                  className="rounded p-1 text-[#525252] dark:text-[#A3A3A3] hover:bg-black/5 dark:hover:bg-white/10 hover:text-[#171717] dark:hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex items-center justify-center bg-[#F4F4F2] dark:bg-[#121212] p-2 sm:p-4 max-h-[82vh]">
              <img
                src={activeLightboxItem.src}
                alt={activeLightboxItem.alt}
                className="max-h-[75vh] w-auto max-w-full rounded object-contain"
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
                    className="absolute left-3 rounded-full bg-black/75 p-2 text-white hover:bg-black border border-white/15 cursor-pointer"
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
                    className="absolute right-3 rounded-full bg-black/75 p-2 text-white hover:bg-black border border-white/15 cursor-pointer"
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
