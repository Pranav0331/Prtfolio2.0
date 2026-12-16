import React from 'react';
import { ArrowLeft, X } from 'lucide-react';
import type { Project } from '../../../types/project.types';
import { renderProjectGlyph, resolveProjectAccent } from './caseStudyTheme';

interface CaseStudySidebarProps {
  projects: Project[];
  activeProject: Project;
  onSelectProject: (projectId: string) => void;
  onBack: () => void;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const CaseStudySidebar: React.FC<CaseStudySidebarProps> = ({
  projects,
  activeProject,
  onSelectProject,
  onBack,
  isMobileOpen = false,
  onCloseMobile,
}) => {
  const sidebarBody = (
    <div className="flex h-full flex-col justify-between px-3 py-4 pb-24 sm:pb-28 select-none overflow-y-auto">
      <div className="space-y-6">
        {/* Back to Finder Explorer */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              onCloseMobile?.();
              onBack();
            }}
            className="inline-flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-xs font-medium text-[#525252] dark:text-[#A3A3A3] hover:bg-black/[0.05] dark:hover:bg-white/[0.06] hover:text-[#171717] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Back to All Projects</span>
          </button>

          {isMobileOpen && onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close projects sidebar"
              className="md:hidden rounded-md p-1.5 text-[#525252] dark:text-[#A3A3A3] hover:bg-black/[0.06] dark:hover:bg-white/[0.08] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Selected Projects Directory */}
        <div className="space-y-1.5">
          <div className="px-2.5 text-[10px] font-semibold uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
            Selected Projects
          </div>

          <nav aria-label="Selected Projects Navigation" className="space-y-0.5">
            {projects.map((proj) => {
              const isActive = proj.id === activeProject.id;
              const accent = resolveProjectAccent(proj);

              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => {
                    onSelectProject(proj.id);
                    onCloseMobile?.();
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                    isActive
                      ? `font-medium ${accent.sidebarActive}`
                      : 'text-[#525252] dark:text-[#A3A3A3] hover:bg-black/[0.04] dark:hover:bg-white/[0.05] hover:text-[#171717] dark:hover:text-[#F5F5F5]'
                  }`}
                >
                  <span
                    className={`shrink-0 ${
                      isActive
                        ? accent.eyebrowText
                        : 'text-[#737373] dark:text-[#808080]'
                    }`}
                  >
                    {renderProjectGlyph(proj.iconName, 'h-3.5 w-3.5')}
                  </span>
                  <span className="flex-1 truncate leading-snug">{proj.name}</span>
                  {isActive && (
                    <span
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${accent.bulletDot}`}
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Subtle Category Footer Note */}
      <div className="px-2.5 pt-6 border-t border-black/[0.06] dark:border-white/[0.06] text-[11px] text-[#737373] dark:text-[#808080]">
        <div>{projects.length} Portfolio Case Studies</div>
      </div>
    </div>
  );

  return (
    <>
      {/* Persistent Desktop Finder Sidebar (196-208px) */}
      <aside
        aria-label="Case Study Project Directory"
        className="hidden md:block w-[196px] lg:w-[208px] shrink-0 border-r border-black/[0.08] dark:border-white/[0.08] bg-[#F2F2F0] dark:bg-[#181818] h-full overflow-hidden"
      >
        {sidebarBody}
      </aside>

      {/* Collapsible Drawer on Tablet / Mobile */}
      {isMobileOpen && (
        <div
          className="md:hidden fixed inset-0 top-[38px] z-40 flex bg-black/45"
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseMobile?.();
          }}
        >
          <aside
            aria-label="Mobile Project Directory"
            className="w-[236px] max-w-[82vw] h-full border-r border-black/[0.08] dark:border-white/[0.08] bg-[#F2F2F0] dark:bg-[#181818] shadow-xl"
          >
            {sidebarBody}
          </aside>
        </div>
      )}
    </>
  );
};

export default CaseStudySidebar;
