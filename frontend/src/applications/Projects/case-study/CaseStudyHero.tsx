import React from 'react';
import { ExternalLink, FileText, FolderGit2 } from 'lucide-react';
import type { Project } from '../../../types/project.types';
import {
  getStatusDotClass,
  renderProjectGlyph,
  resolveProjectAccent,
} from './caseStudyTheme';

interface CaseStudyHeroProps {
  project: Project;
  onNavigateSection?: (sectionId: string) => void;
}

export const CaseStudyHero: React.FC<CaseStudyHeroProps> = ({
  project,
  onNavigateSection,
}) => {
  const accent = resolveProjectAccent(project);
  const cs = project.caseStudy;
  const headline = cs?.headline || project.name;
  const supportingCopy = cs?.headline
    ? project.description
    : cs?.subtitle || project.description;
  const coreStack =
    cs?.coreStackSummary || project.technologies.slice(0, 4).join(' · ');

  return (
    <section
      id="hero"
      className={`border-b border-black/[0.08] dark:border-white/[0.08] ${accent.heroTint}`}
    >
      <div className="mx-auto max-w-[1120px] px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20">
        <div className="space-y-6">
          {/* Project Identity & Category Eyebrow */}
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] ${accent.eyebrowText}`}
            >
              {renderProjectGlyph(project.iconName, 'h-3.5 w-3.5')}
              <span>
                {project.name} · {project.category}
              </span>
            </span>

            {project.status && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] dark:border-white/[0.12] bg-white/80 dark:bg-[#181818] px-2.5 py-0.5 text-[11px] font-medium text-[#171717] dark:text-[#E5E5E5]">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${getStatusDotClass(project.status)}`}
                />
                <span>{project.status}</span>
              </span>
            )}
          </div>

          {/* Large Editorial Headline & Concise Positioning Statement */}
          <div className="space-y-4 max-w-4xl">
            <h1 className="text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#171717] dark:text-[#F5F5F5]">
              {headline}
            </h1>
            <p className="text-[16px] sm:text-[18px] lg:text-[19px] leading-[1.6] text-[#525252] dark:text-[#A3A3A3] max-w-3xl">
              {supportingCopy}
            </p>
          </div>

          {/* Minimal Action Buttons */}
          {(project.links.liveDemo || project.links.github || cs?.researchPaper) && (
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {project.links.liveDemo && (
                <a
                  href={project.links.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${accent.buttonBg}`}
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}

              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-black/15 dark:border-white/15 bg-white dark:bg-[#181818] hover:bg-black/[0.03] dark:hover:bg-white/[0.06] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#171717] dark:text-[#F5F5F5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  <FolderGit2 className="h-4 w-4" />
                  <span>GitHub Source</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#737373] dark:text-[#8E8E8E]" />
                </a>
              )}

              {cs?.researchPaper && onNavigateSection && (
                <button
                  type="button"
                  onClick={() => onNavigateSection('research')}
                  className="inline-flex items-center gap-2 rounded-md border border-black/15 dark:border-white/15 bg-white dark:bg-[#181818] hover:bg-black/[0.03] dark:hover:bg-white/[0.06] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#171717] dark:text-[#F5F5F5] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                >
                  <FileText className={`h-4 w-4 ${accent.eyebrowText}`} />
                  <span>Research Paper</span>
                </button>
              )}
            </div>
          )}

          {/* Horizontal Metadata Row */}
          <dl className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-wrap gap-x-10 gap-y-4 pt-7 mt-8 border-t border-black/[0.08] dark:border-white/[0.08] text-xs sm:text-[13px]">
            <div>
              <dt className="text-[11px] uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
                Category
              </dt>
              <dd className="mt-1 font-medium text-[#171717] dark:text-[#F5F5F5]">
                {project.category}
              </dd>
            </div>

            {project.status && (
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
                  Status
                </dt>
                <dd className="mt-1 font-medium text-[#171717] dark:text-[#F5F5F5]">
                  {project.status}
                </dd>
              </div>
            )}

            {cs?.platform && (
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
                  Platform
                </dt>
                <dd className="mt-1 font-medium text-[#171717] dark:text-[#F5F5F5]">
                  {cs.platform}
                </dd>
              </div>
            )}

            {coreStack && (
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
                  Core Technologies
                </dt>
                <dd className="mt-1 font-medium text-[#171717] dark:text-[#F5F5F5]">
                  {coreStack}
                </dd>
              </div>
            )}

            {project.date && (
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
                  Year
                </dt>
                <dd className="mt-1 font-medium text-[#171717] dark:text-[#F5F5F5]">
                  {project.date}
                </dd>
              </div>
            )}

            {cs?.role && (
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
                  Role
                </dt>
                <dd className="mt-1 font-medium text-[#171717] dark:text-[#F5F5F5]">
                  {cs.role}
                </dd>
              </div>
            )}

            {(project.links.github || project.links.liveDemo) && (
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
                  Links
                </dt>
                <dd className="mt-1 flex items-center gap-3 font-medium">
                  {project.links.liveDemo && (
                    <a
                      href={project.links.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1 hover:underline ${accent.eyebrowText}`}
                    >
                      <span>Demo</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#171717] dark:text-[#E5E5E5] hover:underline"
                    >
                      <span>GitHub</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default CaseStudyHero;
