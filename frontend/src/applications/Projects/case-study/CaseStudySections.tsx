import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  FolderGit2,
} from 'lucide-react';
import type { Project } from '../../../types/project.types';
import { CaseStudyGallery } from './CaseStudyGallery';
import { resolveProjectAccent } from './caseStudyTheme';

export interface CaseStudyTocSection {
  id: string;
  label: string;
}

/**
 * Computes table-of-contents sections strictly from verified populated project fields.
 */
export function getAvailableCaseStudySections(project: Project): CaseStudyTocSection[] {
  const cs = project.caseStudy;
  const sections: CaseStudyTocSection[] = [];

  if (cs?.overview || project.detailedDescription) {
    sections.push({ id: 'overview', label: 'Project Overview' });
  }
  if (cs?.problemStatement || project.problemSolved || (cs?.objectives && cs.objectives.length > 0)) {
    sections.push({ id: 'problem', label: 'Problem Statement' });
  }
  if (cs?.proposedSolution) {
    sections.push({ id: 'solution', label: 'Proposed Solution' });
  }
  if (project.contribution) {
    sections.push({ id: 'contribution', label: 'Role & Contribution' });
  }
  if (project.keyFeatures && project.keyFeatures.length > 0) {
    sections.push({ id: 'features', label: 'Key Features' });
  }
  if (cs?.screenshots && cs.screenshots.length > 0) {
    sections.push({ id: 'gallery', label: 'Screenshot Gallery' });
  }
  if (
    cs?.architecture &&
    (cs.architecture.summary ||
      (cs.architecture.components && cs.architecture.components.length > 0) ||
      cs.architecture.diagramUrl)
  ) {
    sections.push({ id: 'architecture', label: 'System Architecture' });
  }
  if (project.technologies && project.technologies.length > 0) {
    sections.push({ id: 'tech-stack', label: 'Technology Stack' });
  }
  if (cs?.developmentProcess && cs.developmentProcess.length > 0) {
    sections.push({ id: 'process', label: 'Development Process' });
  }
  if (cs?.challenges && cs.challenges.length > 0) {
    sections.push({ id: 'challenges', label: 'Challenges & Solutions' });
  }
  if (
    cs?.results &&
    (cs.results.summary ||
      (cs.results.metrics && cs.results.metrics.length > 0) ||
      (cs.results.learnings && cs.results.learnings.length > 0))
  ) {
    sections.push({ id: 'results', label: 'Results & Learnings' });
  }

  return sections;
}

interface CaseStudySectionsProps {
  project: Project;
  prevProject: Project;
  nextProject: Project;
  onSelectProject: (projectId: string) => void;
  onBack: () => void;
  onExpandGalleryImage: (index: number) => void;
}

export const CaseStudySections: React.FC<CaseStudySectionsProps> = ({
  project,
  prevProject,
  nextProject,
  onSelectProject,
  onBack,
  onExpandGalleryImage,
}) => {
  const accent = resolveProjectAccent(project);
  const cs = project.caseStudy;

  const overviewText = cs?.overview || project.detailedDescription;
  const problemText = cs?.problemStatement || project.problemSolved;
  const objectives = cs?.objectives;
  const proposedSolution = cs?.proposedSolution;
  const architecture = cs?.architecture;
  const developmentProcess = cs?.developmentProcess;
  const challenges = cs?.challenges;
  const results = cs?.results;
  const screenshots = cs?.screenshots;

  return (
    <div className="space-y-10 sm:space-y-12 min-w-0">
      {/* 1. Project Overview */}
      {overviewText && (
        <section id="overview" className="scroll-mt-20 space-y-3">
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Project Overview
          </h2>
          <p className="text-sm sm:text-[15px] leading-7 text-slate-700 dark:text-slate-300">
            {overviewText}
          </p>
        </section>
      )}

      {/* 2. Problem Statement & Objectives */}
      {(problemText || (objectives && objectives.length > 0)) && (
        <section
          id="problem"
          className="scroll-mt-20 border-t border-slate-200 dark:border-white/10 pt-8 sm:pt-10 space-y-5"
        >
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Problem Statement{objectives && objectives.length > 0 ? ' & Objectives' : ''}
          </h2>

          {problemText && (
            <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111722] p-5 sm:p-6">
              <p className="text-sm sm:text-[15px] leading-7 text-slate-700 dark:text-slate-300">
                {problemText}
              </p>
            </div>
          )}

          {objectives && objectives.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Core Objectives
              </h3>
              <ul className="space-y-2">
                {objectives.map((obj, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                  >
                    <span
                      className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent.bulletDot}`}
                    />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* 3. Proposed Solution (Optional) */}
      {proposedSolution && (
        <section
          id="solution"
          className="scroll-mt-20 border-t border-slate-200 dark:border-white/10 pt-8 sm:pt-10 space-y-3"
        >
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Proposed Solution
          </h2>
          <p className="text-sm sm:text-[15px] leading-7 text-slate-700 dark:text-slate-300">
            {proposedSolution}
          </p>
        </section>
      )}

      {/* 4. Engineering Role & Contribution */}
      {project.contribution && (
        <section
          id="contribution"
          className="scroll-mt-20 border-t border-slate-200 dark:border-white/10 pt-8 sm:pt-10 space-y-3"
        >
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Engineering Role &amp; Contribution
          </h2>
          <div
            className={`rounded-xl border ${accent.subtleBorder} ${accent.softSurface} p-5 sm:p-6`}
          >
            <p className="text-sm sm:text-[15px] leading-7 text-slate-800 dark:text-slate-200">
              {project.contribution}
            </p>
          </div>
        </section>
      )}

      {/* 5. Key Features */}
      {project.keyFeatures && project.keyFeatures.length > 0 && (
        <section
          id="features"
          className="scroll-mt-20 border-t border-slate-200 dark:border-white/10 pt-8 sm:pt-10 space-y-4"
        >
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Key Features
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {project.keyFeatures.map((feat, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111722] p-4"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {feat}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. Project Screenshot Gallery (Optional) */}
      {screenshots && screenshots.length > 0 && (
        <section
          id="gallery"
          className="scroll-mt-20 border-t border-slate-200 dark:border-white/10 pt-8 sm:pt-10 space-y-4"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              Screenshot Gallery
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Click any preview to expand
            </span>
          </div>
          <CaseStudyGallery
            screenshots={screenshots}
            projectName={project.name}
            onExpandImage={onExpandGalleryImage}
          />
        </section>
      )}

      {/* 7. System Architecture (Optional) */}
      {architecture &&
        (architecture.summary ||
          (architecture.components && architecture.components.length > 0) ||
          architecture.diagramUrl) && (
          <section
            id="architecture"
            className="scroll-mt-20 border-t border-slate-200 dark:border-white/10 pt-8 sm:pt-10 space-y-5"
          >
            <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              System Architecture
            </h2>
            {architecture.summary && (
              <p className="text-sm sm:text-[15px] leading-7 text-slate-700 dark:text-slate-300">
                {architecture.summary}
              </p>
            )}
            {architecture.components && architecture.components.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {architecture.components.map((comp) => (
                  <div
                    key={comp.name}
                    className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111722] p-4 space-y-1"
                  >
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {comp.name}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {comp.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

      {/* 8. Technology Stack */}
      {project.technologies.length > 0 && (
        <section
          id="tech-stack"
          className="scroll-mt-20 border-t border-slate-200 dark:border-white/10 pt-8 sm:pt-10 space-y-4"
        >
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Technology Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111722] px-3.5 py-1.5 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* 9. Development Process (Optional) */}
      {developmentProcess && developmentProcess.length > 0 && (
        <section
          id="process"
          className="scroll-mt-20 border-t border-slate-200 dark:border-white/10 pt-8 sm:pt-10 space-y-4"
        >
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Development Process
          </h2>
          <div className="space-y-3">
            {developmentProcess.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111722] p-4 sm:p-5 space-y-1.5"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Phase {idx + 1} — {item.phase}
                </div>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 10. Challenges & Solutions (Optional) */}
      {challenges && challenges.length > 0 && (
        <section
          id="challenges"
          className="scroll-mt-20 border-t border-slate-200 dark:border-white/10 pt-8 sm:pt-10 space-y-4"
        >
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Challenges &amp; Solutions
          </h2>
          <div className="space-y-3.5">
            {challenges.map((entry, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111722] p-4 sm:p-5"
              >
                <div className="space-y-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Challenge
                  </span>
                  <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                    {entry.challenge}
                  </p>
                </div>
                <div className="space-y-1 md:border-l md:border-slate-200 md:dark:border-white/10 md:pl-4">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Solution
                  </span>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {entry.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 11. Results & Learnings (Optional) */}
      {results &&
        (results.summary ||
          (results.metrics && results.metrics.length > 0) ||
          (results.learnings && results.learnings.length > 0)) && (
          <section
            id="results"
            className="scroll-mt-20 border-t border-slate-200 dark:border-white/10 pt-8 sm:pt-10 space-y-4"
          >
            <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              Results &amp; Learnings
            </h2>
            {results.summary && (
              <p className="text-sm sm:text-[15px] leading-7 text-slate-700 dark:text-slate-300">
                {results.summary}
              </p>
            )}
            {results.metrics && results.metrics.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {results.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111722] p-4"
                  >
                    <div className="text-lg font-bold text-slate-900 dark:text-slate-100">
                      {m.value}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{m.label}</div>
                  </div>
                ))}
              </div>
            )}
            {results.learnings && results.learnings.length > 0 && (
              <ul className="space-y-2">
                {results.learnings.map((l, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                  >
                    <span
                      className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent.bulletDot}`}
                    />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

      {/* 12. External Links & Project Navigation Footer */}
      <footer className="border-t border-slate-200 dark:border-white/10 pt-8 sm:pt-10 space-y-6">
        {(project.links.liveDemo || project.links.github) && (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111722] p-5">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Explore {project.name}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Inspect deployed resources and verified project links.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {project.links.liveDemo && (
                <a
                  href={project.links.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium ${accent.buttonBg}`}
                >
                  <span>Visit Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-white/[0.04] hover:bg-slate-50 dark:hover:bg-white/[0.08] px-3.5 py-2 text-xs font-medium text-slate-800 dark:text-slate-200"
                >
                  <FolderGit2 className="h-3.5 w-3.5" />
                  <span>View Source</span>
                  <ExternalLink className="h-3 w-3 text-slate-400" />
                </a>
              )}
            </div>
          </div>
        )}

        {/* Previous / Back to Projects / Next Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject.id)}
            className="group flex flex-col items-start gap-1 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111722] hover:border-slate-300 dark:hover:border-white/20 p-4 text-left transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
              <span>Previous Project</span>
            </span>
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 line-clamp-1">
              {prevProject.name}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject.id)}
            className="group flex flex-col items-end gap-1 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111722] hover:border-slate-300 dark:hover:border-white/20 p-4 text-right transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              <span>Next Project</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 line-clamp-1">
              {nextProject.name}
            </span>
          </button>
        </div>

        <div className="flex justify-center pt-1 pb-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111722] hover:bg-slate-50 dark:hover:bg-white/[0.06] px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Projects</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default CaseStudySections;
