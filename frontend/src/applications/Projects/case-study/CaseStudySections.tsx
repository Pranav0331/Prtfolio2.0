import React from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, FolderGit2 } from 'lucide-react';
import type { Project, ProjectScreenshot } from '../../../types/project.types';
import { CaseStudyGallery } from './CaseStudyGallery';
import { CaseStudyImageFrame } from './CaseStudyImageFrame';
import { TaskFlowArchitectureDiagram } from './TaskFlowArchitectureDiagram';
import { resolveProjectAccent } from './caseStudyTheme';

export interface CaseStudyTocSection {
  id: string;
  label: string;
}

/**
 * Computes navigation tabs strictly from verified populated project fields.
 */
export function getAvailableCaseStudySections(project: Project): CaseStudyTocSection[] {
  const cs = project.caseStudy;
  const sections: CaseStudyTocSection[] = [];

  if (cs?.overview || project.detailedDescription) {
    sections.push({ id: 'overview', label: 'Overview' });
  }
  if (
    cs?.problemStatement ||
    project.problemSolved ||
    (cs?.objectives && cs.objectives.length > 0)
  ) {
    sections.push({ id: 'problem', label: 'Problem' });
  }
  if (cs?.proposedSolution) {
    sections.push({ id: 'solution', label: 'Solution' });
  }
  if (
    (cs?.featureShowcase && cs.featureShowcase.length > 0) ||
    (project.keyFeatures && project.keyFeatures.length > 0)
  ) {
    sections.push({ id: 'features', label: 'Features' });
  }
  if (
    cs?.architecture &&
    (cs.architecture.summary ||
      cs.architecture.diagramVariant ||
      (cs.architecture.components && cs.architecture.components.length > 0) ||
      cs.architecture.diagramUrl)
  ) {
    sections.push({ id: 'architecture', label: 'Architecture' });
  }
  if (
    (cs?.categorizedTechStack && cs.categorizedTechStack.length > 0) ||
    project.technologies.length > 0
  ) {
    sections.push({ id: 'tech-stack', label: 'Technology Stack' });
  }
  if (cs?.engineeringHighlights && cs.engineeringHighlights.length > 0) {
    sections.push({ id: 'engineering', label: 'Engineering' });
  }
  if (cs?.screenshots && cs.screenshots.length > 0) {
    sections.push({ id: 'gallery', label: 'Gallery' });
  }
  if (cs?.developmentProcess && cs.developmentProcess.length > 0) {
    sections.push({ id: 'process', label: 'Process' });
  }
  if (cs?.challenges && cs.challenges.length > 0) {
    sections.push({ id: 'challenges', label: 'Challenges' });
  }
  if (
    cs?.results &&
    (cs.results.summary ||
      (cs.results.metrics && cs.results.metrics.length > 0) ||
      (cs.results.learnings && cs.results.learnings.length > 0))
  ) {
    sections.push({ id: 'results', label: 'Learnings' });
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
  onExpandScreenshot?: (screenshot: ProjectScreenshot) => void;
}

export const CaseStudySections: React.FC<CaseStudySectionsProps> = ({
  project,
  prevProject,
  nextProject,
  onSelectProject,
  onBack,
  onExpandGalleryImage,
  onExpandScreenshot,
}) => {
  const accent = resolveProjectAccent(project);
  const cs = project.caseStudy;
  const headings = cs?.sectionHeadings;

  const overviewText = cs?.overview || project.detailedDescription;
  const problemText = cs?.problemStatement || project.problemSolved;
  const objectives = cs?.objectives;
  const proposedSolution = cs?.proposedSolution;
  const featureShowcase = cs?.featureShowcase;
  const categorizedTechStack = cs?.categorizedTechStack;
  const architecture = cs?.architecture;
  const engineeringHighlights = cs?.engineeringHighlights;
  const developmentProcess = cs?.developmentProcess;
  const challenges = cs?.challenges;
  const results = cs?.results;
  const screenshots = cs?.screenshots;

  const showFallbackHeroImage = !featureShowcase?.length && Boolean(project.imageUrl);

  return (
    <div className="mx-auto max-w-[1120px] px-6 sm:px-10 lg:px-14 pb-24 sm:pb-28 min-w-0">
      {/* 1. Overview */}
      {overviewText && (
        <section id="overview" className="scroll-mt-16 py-14 sm:py-20 space-y-6">
          <div className="max-w-3xl space-y-4">
            <div
              className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${accent.eyebrowText}`}
            >
              Overview
            </div>
            <h2 className="text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#171717] dark:text-[#F5F5F5]">
              {headings?.overview || 'Understanding the workspace.'}
            </h2>
            <p className="text-[16px] sm:text-[17px] leading-[1.72] text-[#525252] dark:text-[#B3B3B3]">
              {overviewText}
            </p>
          </div>

          {project.contribution && (
            <div className="max-w-3xl pt-2 border-l-2 border-black/15 dark:border-white/20 pl-5 space-y-1.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
                Engineering Contribution
              </div>
              <p className="text-[15px] sm:text-[16px] leading-[1.68] text-[#171717] dark:text-[#D4D4D4]">
                {project.contribution}
              </p>
            </div>
          )}

          {showFallbackHeroImage && (
            <div className="pt-4">
              <CaseStudyImageFrame
                project={project}
                src={project.imageUrl}
                thumbSrc={project.thumbnailUrl}
                alt={`${project.name} application preview`}
                caption={`${project.name} — Application Preview`}
                hostLabel={`${project.id}`}
                eager={false}
                onExpand={onExpandScreenshot}
              />
            </div>
          )}
        </section>
      )}

      {/* 2. Problem & Objectives */}
      {(problemText || (objectives && objectives.length > 0)) && (
        <section
          id="problem"
          className="scroll-mt-16 border-t border-black/[0.08] dark:border-white/[0.08] py-14 sm:py-20 space-y-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-4">
              <div
                className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${accent.eyebrowText}`}
              >
                Problem Statement
              </div>
              <h2 className="text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#171717] dark:text-[#F5F5F5]">
                {headings?.problem || 'Addressing workflow fragmentation.'}
              </h2>
              {problemText && (
                <p className="text-[16px] sm:text-[17px] leading-[1.72] text-[#525252] dark:text-[#B3B3B3]">
                  {problemText}
                </p>
              )}
            </div>

            {objectives && objectives.length > 0 && (
              <div className="lg:col-span-6 rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FFFFFF] dark:bg-[#181818] p-6 sm:p-8 space-y-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#737373] dark:text-[#8E8E8E]">
                  Core Objectives
                </div>
                <ul className="space-y-3.5">
                  {objectives.map((obj, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-[15px] sm:text-[16px] leading-[1.6] text-[#171717] dark:text-[#E5E5E5]"
                    >
                      <span
                        className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${accent.bulletDot}`}
                      />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 3. Proposed Solution */}
      {proposedSolution && (
        <section
          id="solution"
          className="scroll-mt-16 border-t border-black/[0.08] dark:border-white/[0.08] py-14 sm:py-20"
        >
          <div className="max-w-3xl space-y-4">
            <div
              className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${accent.eyebrowText}`}
            >
              Proposed Solution
            </div>
            <h2 className="text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#171717] dark:text-[#F5F5F5]">
              {headings?.solution || 'Connecting planning, execution, and reminders.'}
            </h2>
            <p className="text-[16px] sm:text-[17px] leading-[1.72] text-[#525252] dark:text-[#B3B3B3]">
              {proposedSolution}
            </p>
          </div>
        </section>
      )}

      {/* 4. Editorial Feature Storytelling or Key Features */}
      {featureShowcase && featureShowcase.length > 0 ? (
        <section
          id="features"
          className="scroll-mt-16 border-t border-black/[0.08] dark:border-white/[0.08] py-14 sm:py-20 space-y-16 sm:space-y-24"
        >
          <div className="max-w-3xl space-y-3">
            <div
              className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${accent.eyebrowText}`}
            >
              Features &amp; Walkthrough
            </div>
            <h2 className="text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#171717] dark:text-[#F5F5F5]">
              {headings?.features || 'Inside the product modules.'}
            </h2>
          </div>

          <div className="space-y-16 sm:space-y-24">
            {featureShowcase.map((feature, idx) => {
              const hasShot = Boolean(feature.screenshot);

              if (feature.fullWidth && hasShot && feature.screenshot) {
                return (
                  <article key={feature.id} className="space-y-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
                      <div className="lg:col-span-7 space-y-3">
                        <div
                          className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${accent.eyebrowText}`}
                        >
                          {feature.eyebrow}
                        </div>
                        <h3 className="text-[clamp(1.35rem,2.1vw,1.85rem)] font-semibold tracking-[-0.015em] leading-[1.2] text-[#171717] dark:text-[#F5F5F5]">
                          {feature.title}
                        </h3>
                        <p className="text-[16px] leading-[1.7] text-[#525252] dark:text-[#B3B3B3]">
                          {feature.description}
                        </p>
                      </div>

                      {feature.highlights.length > 0 && (
                        <ul className="lg:col-span-5 space-y-2 border-t lg:border-t-0 lg:border-l border-black/[0.08] dark:border-white/[0.08] pt-4 lg:pt-0 lg:pl-8">
                          {feature.highlights.map((item, hIdx) => (
                            <li
                              key={hIdx}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#525252] dark:text-[#B3B3B3]"
                            >
                              <span
                                className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent.bulletDot}`}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <CaseStudyImageFrame
                      project={project}
                      src={feature.screenshot.src}
                      thumbSrc={feature.screenshot.thumbSrc}
                      alt={feature.screenshot.alt}
                      caption={feature.screenshot.caption}
                      width={feature.screenshot.width || 1600}
                      height={feature.screenshot.height || 836}
                      sizes="(max-width: 768px) 100vw, 1080px"
                      eager={idx === 0}
                      onExpand={onExpandScreenshot}
                    />
                  </article>
                );
              }

              const imageFirstOnDesktop = idx % 2 === 1;

              return (
                <article
                  key={feature.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                  <div
                    className={`space-y-4 min-w-0 ${
                      hasShot
                        ? imageFirstOnDesktop
                          ? 'lg:col-span-5 lg:order-2'
                          : 'lg:col-span-5 lg:order-1'
                        : 'lg:col-span-12 max-w-3xl'
                    }`}
                  >
                    <div
                      className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${accent.eyebrowText}`}
                    >
                      {feature.eyebrow}
                    </div>
                    <h3 className="text-[clamp(1.35rem,2vw,1.75rem)] font-semibold tracking-[-0.015em] leading-[1.22] text-[#171717] dark:text-[#F5F5F5]">
                      {feature.title}
                    </h3>
                    <p className="text-[16px] leading-[1.7] text-[#525252] dark:text-[#B3B3B3]">
                      {feature.description}
                    </p>
                    {feature.highlights.length > 0 && (
                      <ul className="space-y-2 pt-2">
                        {feature.highlights.map((item, hIdx) => (
                          <li
                            key={hIdx}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#525252] dark:text-[#B3B3B3]"
                          >
                            <span
                              className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent.bulletDot}`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {hasShot && feature.screenshot && (
                    <div
                      className={`min-w-0 ${
                        imageFirstOnDesktop
                          ? 'lg:col-span-7 lg:order-1'
                          : 'lg:col-span-7 lg:order-2'
                      }`}
                    >
                      <CaseStudyImageFrame
                        project={project}
                        src={feature.screenshot.src}
                        thumbSrc={feature.screenshot.thumbSrc}
                        alt={feature.screenshot.alt}
                        caption={feature.screenshot.caption}
                        width={feature.screenshot.width || 1600}
                        height={feature.screenshot.height || 836}
                        sizes="(max-width: 1024px) 100vw, 620px"
                        eager={false}
                        onExpand={onExpandScreenshot}
                      />
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      ) : (
        project.keyFeatures &&
        project.keyFeatures.length > 0 && (
          <section
            id="features"
            className="scroll-mt-16 border-t border-black/[0.08] dark:border-white/[0.08] py-14 sm:py-20 space-y-6"
          >
            <div className="max-w-3xl space-y-3">
              <div
                className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${accent.eyebrowText}`}
              >
                Capabilities
              </div>
              <h2 className="text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#171717] dark:text-[#F5F5F5]">
                {headings?.features || 'Key features.'}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5 pt-2">
              {project.keyFeatures.map((feat, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 border-t border-black/[0.08] dark:border-white/[0.08] pt-4"
                >
                  <span className="font-mono text-xs text-[#737373] dark:text-[#8E8E8E] pt-0.5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#171717] dark:text-[#D4D4D4]">
                    {feat}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )
      )}

      {/* 5. System Architecture */}
      {architecture &&
        (architecture.summary ||
          architecture.diagramVariant ||
          (architecture.components && architecture.components.length > 0) ||
          architecture.diagramUrl) && (
          <section
            id="architecture"
            className="scroll-mt-16 border-t border-black/[0.08] dark:border-white/[0.08] py-14 sm:py-20 space-y-8"
          >
            <div className="max-w-3xl space-y-4">
              <div
                className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${accent.eyebrowText}`}
              >
                System Architecture
              </div>
              <h2 className="text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#171717] dark:text-[#F5F5F5]">
                {headings?.architecture || 'Behind the interface: the system architecture.'}
              </h2>
              {architecture.summary && (
                <p className="text-[16px] sm:text-[17px] leading-[1.72] text-[#525252] dark:text-[#B3B3B3]">
                  {architecture.summary}
                </p>
              )}
            </div>

            {architecture.diagramVariant === 'taskflow' && <TaskFlowArchitectureDiagram />}

            {architecture.components && architecture.components.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6 pt-2">
                {architecture.components.map((comp) => (
                  <div
                    key={comp.name}
                    className="border-t border-black/[0.08] dark:border-white/[0.08] pt-4 space-y-1.5"
                  >
                    <h3 className="text-base font-semibold text-[#171717] dark:text-[#F5F5F5]">
                      {comp.name}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                      {comp.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

      {/* 6. Technology Stack */}
      {((categorizedTechStack && categorizedTechStack.length > 0) ||
        project.technologies.length > 0) && (
        <section
          id="tech-stack"
          className="scroll-mt-16 border-t border-black/[0.08] dark:border-white/[0.08] py-14 sm:py-20 space-y-8"
        >
          <div className="max-w-3xl space-y-3">
            <div
              className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${accent.eyebrowText}`}
            >
              Technology Stack
            </div>
            <h2 className="text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#171717] dark:text-[#F5F5F5]">
              {headings?.techStack || 'Tools, runtimes, and infrastructure.'}
            </h2>
          </div>

          {categorizedTechStack && categorizedTechStack.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {categorizedTechStack.map((group) => (
                <div
                  key={group.category}
                  className="border-t border-black/[0.08] dark:border-white/[0.08] pt-4 space-y-3"
                >
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
                    {group.category}
                  </div>
                  <ul className="space-y-1.5 text-[15px] font-medium text-[#171717] dark:text-[#E5E5E5]">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-black/10 dark:border-white/10 bg-[#FFFFFF] dark:bg-[#181818] px-3.5 py-1.5 text-sm font-medium text-[#171717] dark:text-[#E5E5E5]"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </section>
      )}

      {/* 7. Engineering Highlights */}
      {engineeringHighlights && engineeringHighlights.length > 0 && (
        <section
          id="engineering"
          className="scroll-mt-16 border-t border-black/[0.08] dark:border-white/[0.08] py-14 sm:py-20 space-y-8"
        >
          <div className="max-w-3xl space-y-3">
            <div
              className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${accent.eyebrowText}`}
            >
              Engineering Highlights
            </div>
            <h2 className="text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#171717] dark:text-[#F5F5F5]">
              {headings?.engineering || 'Verified implementation decisions.'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            {engineeringHighlights.map((item, idx) => (
              <div
                key={item.title}
                className="border-t border-black/[0.08] dark:border-white/[0.08] pt-4 space-y-2"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#737373] dark:text-[#8E8E8E]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-base font-semibold text-[#171717] dark:text-[#F5F5F5]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-[15px] leading-[1.68] text-[#525252] dark:text-[#A3A3A3]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. Screenshot Gallery */}
      {screenshots && screenshots.length > 0 && (
        <section
          id="gallery"
          className="scroll-mt-16 border-t border-black/[0.08] dark:border-white/[0.08] py-14 sm:py-20 space-y-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <div
                className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${accent.eyebrowText}`}
              >
                Visual Archive
              </div>
              <h2 className="text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#171717] dark:text-[#F5F5F5]">
                {headings?.gallery || 'Application screens.'}
              </h2>
            </div>
            <span className="text-xs text-[#737373] dark:text-[#8E8E8E]">
              Click any screen to inspect full resolution
            </span>
          </div>

          <CaseStudyGallery
            screenshots={screenshots}
            projectName={project.name}
            onExpandImage={onExpandGalleryImage}
          />
        </section>
      )}

      {/* 9. Development Process (Optional) */}
      {developmentProcess && developmentProcess.length > 0 && (
        <section
          id="process"
          className="scroll-mt-16 border-t border-black/[0.08] dark:border-white/[0.08] py-14 sm:py-20 space-y-8"
        >
          <div className="max-w-3xl space-y-3">
            <div
              className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${accent.eyebrowText}`}
            >
              Development Process
            </div>
            <h2 className="text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#171717] dark:text-[#F5F5F5]">
              {headings?.results || 'How it came together.'}
            </h2>
          </div>

          <div className="space-y-6 max-w-3xl">
            {developmentProcess.map((item, idx) => (
              <div
                key={idx}
                className="border-t border-black/[0.08] dark:border-white/[0.08] pt-4 space-y-1.5"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
                  Phase {idx + 1} — {item.phase}
                </div>
                <p className="text-[16px] leading-relaxed text-[#525252] dark:text-[#B3B3B3]">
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
          className="scroll-mt-16 border-t border-black/[0.08] dark:border-white/[0.08] py-14 sm:py-20 space-y-8"
        >
          <div className="max-w-3xl space-y-3">
            <div
              className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${accent.eyebrowText}`}
            >
              Challenges &amp; Solutions
            </div>
            <h2 className="text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#171717] dark:text-[#F5F5F5]">
              Technical hurdles resolved.
            </h2>
          </div>

          <div className="space-y-6">
            {challenges.map((entry, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-black/[0.08] dark:border-white/[0.08] pt-6"
              >
                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
                    Challenge
                  </span>
                  <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#171717] dark:text-[#E5E5E5]">
                    {entry.challenge}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
                    Solution
                  </span>
                  <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#525252] dark:text-[#B3B3B3]">
                    {entry.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 11. Results & Learnings */}
      {results &&
        (results.summary ||
          (results.metrics && results.metrics.length > 0) ||
          (results.learnings && results.learnings.length > 0)) && (
          <section
            id="results"
            className="scroll-mt-16 border-t border-black/[0.08] dark:border-white/[0.08] py-14 sm:py-20 space-y-6"
          >
            <div className="max-w-3xl space-y-4">
              <div
                className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${accent.eyebrowText}`}
              >
                Results &amp; Learnings
              </div>
              <h2 className="text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#171717] dark:text-[#F5F5F5]">
                {headings?.results || 'Key engineering takeaways.'}
              </h2>
              {results.summary && (
                <p className="text-[16px] sm:text-[17px] leading-[1.72] text-[#525252] dark:text-[#B3B3B3]">
                  {results.summary}
                </p>
              )}
            </div>

            {results.metrics && results.metrics.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-2 max-w-3xl">
                {results.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="border-t border-black/[0.08] dark:border-white/[0.08] pt-3"
                  >
                    <div className="text-xl font-semibold text-[#171717] dark:text-[#F5F5F5]">
                      {m.value}
                    </div>
                    <div className="text-xs text-[#737373] dark:text-[#8E8E8E]">{m.label}</div>
                  </div>
                ))}
              </div>
            )}

            {results.learnings && results.learnings.length > 0 && (
              <ul className="space-y-3 max-w-3xl pt-2">
                {results.learnings.map((l, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-[15px] sm:text-[16px] leading-relaxed text-[#525252] dark:text-[#B3B3B3]"
                  >
                    <span
                      className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${accent.bulletDot}`}
                    />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

      {/* 12. Footer Navigation */}
      <footer className="border-t border-black/[0.08] dark:border-white/[0.08] pt-12 space-y-8">
        {(project.links.liveDemo || project.links.github) && (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FFFFFF] dark:bg-[#181818] p-6">
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-[#171717] dark:text-[#F5F5F5]">
                Explore {project.name}
              </h3>
              <p className="text-sm text-[#525252] dark:text-[#A3A3A3]">
                Inspect the live application and repository source code.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {project.links.liveDemo && (
                <a
                  href={project.links.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs sm:text-sm font-medium ${accent.buttonBg}`}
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
                  className="inline-flex items-center gap-2 rounded-md border border-black/15 dark:border-white/15 bg-transparent hover:bg-black/[0.04] dark:hover:bg-white/[0.06] px-4 py-2 text-xs sm:text-sm font-medium text-[#171717] dark:text-[#F5F5F5]"
                >
                  <FolderGit2 className="h-4 w-4" />
                  <span>View Source</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#737373]" />
                </a>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject.id)}
            className="group flex flex-col items-start gap-1 rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FFFFFF] dark:bg-[#181818] hover:border-black/20 dark:hover:border-white/20 p-5 text-left transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#737373] dark:text-[#8E8E8E]">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
              <span>Previous Project</span>
            </span>
            <span className="text-base font-semibold text-[#171717] dark:text-[#F5F5F5] line-clamp-1">
              {prevProject.name}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject.id)}
            className="group flex flex-col items-end gap-1 rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FFFFFF] dark:bg-[#181818] hover:border-black/20 dark:hover:border-white/20 p-5 text-right transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#737373] dark:text-[#8E8E8E]">
              <span>Next Project</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="text-base font-semibold text-[#171717] dark:text-[#F5F5F5] line-clamp-1">
              {nextProject.name}
            </span>
          </button>
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-md border border-black/10 dark:border-white/10 bg-[#FFFFFF] dark:bg-[#181818] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] px-4 py-2 text-xs font-medium text-[#525252] dark:text-[#D4D4D4] transition-colors cursor-pointer"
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
