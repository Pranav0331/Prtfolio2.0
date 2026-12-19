import React from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, ExternalLink, FolderGit2 } from 'lucide-react';
import type {
  Project,
  ProjectFeatureShowcaseItem,
  ProjectScreenshot,
} from '../../../types/project.types';
import { AIFlowArchitectureDiagram } from './AIFlowArchitectureDiagram';
import { CaseStudyFutureRoadmapSection } from './CaseStudyFutureRoadmapSection';
import { CaseStudyGallery } from './CaseStudyGallery';
import { CaseStudyImageFrame } from './CaseStudyImageFrame';
import { CaseStudyQuantitativeRiskSection } from './CaseStudyQuantitativeRiskSection';
import { CaseStudyResearchSection } from './CaseStudyResearchSection';
import { EConsultArchitectureDiagram } from './EConsultArchitectureDiagram';
import { PortfolioProArchitectureDiagram } from './PortfolioProArchitectureDiagram';
import { TaskFlowArchitectureDiagram } from './TaskFlowArchitectureDiagram';
import { VerifiArchitectureDiagram } from './VerifiArchitectureDiagram';
import { resolveProjectAccent, type EditorialAccentTokens } from './caseStudyTheme';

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

  const hasModularFeatures = Boolean(cs?.featureShowcase?.some((f) => Boolean(f.sectionId)));
  if (hasModularFeatures && cs?.featureShowcase) {
    let insertedRisk = false;
    for (const feat of cs.featureShowcase) {
      if (feat.sectionId === 'algorithmic-trading' && cs.quantitativeRisk && !insertedRisk) {
        sections.push({ id: 'risk-management', label: 'Risk Management' });
        insertedRisk = true;
      }
      if (feat.sectionId) {
        sections.push({
          id: feat.sectionId,
          label: feat.navLabel || feat.eyebrow,
        });
      }
    }
    if (cs.quantitativeRisk && !insertedRisk) {
      sections.push({ id: 'risk-management', label: 'Risk Management' });
    }
  } else {
    if (
      (cs?.featureShowcase && cs.featureShowcase.length > 0) ||
      (project.keyFeatures && project.keyFeatures.length > 0)
    ) {
      sections.push({ id: 'features', label: 'Features' });
    }
    if (cs?.quantitativeRisk) {
      sections.push({ id: 'risk-management', label: 'Risk Management' });
    }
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
  if (cs?.screenshots && cs.screenshots.length > 0 && cs.showGallerySection !== false) {
    sections.push({ id: 'gallery', label: 'Gallery' });
  }
  if (cs?.researchPaper) {
    sections.push({ id: 'research', label: 'Research' });
  }
  if (cs?.futureRoadmap) {
    sections.push({
      id: 'future-roadmap',
      label: cs.futureRoadmap.navLabel || 'Future Roadmap',
    });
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

interface FeatureShowcaseEntryProps {
  project: Project;
  feature: ProjectFeatureShowcaseItem;
  index: number;
  accent: EditorialAccentTokens;
  isTopLevelSection?: boolean;
  onExpandScreenshot?: (screenshot: ProjectScreenshot) => void;
}

const FeatureShowcaseEntry: React.FC<FeatureShowcaseEntryProps> = ({
  project,
  feature,
  index,
  accent,
  isTopLevelSection = false,
  onExpandScreenshot,
}) => {
  const hasShot = Boolean(feature.screenshot);
  const headingClass = isTopLevelSection
    ? 'text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#171717] dark:text-[#F5F5F5]'
    : 'text-[clamp(1.35rem,2.1vw,1.85rem)] font-semibold tracking-[-0.015em] leading-[1.2] text-[#171717] dark:text-[#F5F5F5]';
  const WrapperTag = isTopLevelSection ? 'section' : 'article';
  const wrapperClass = isTopLevelSection
    ? 'scroll-mt-16 border-t border-black/[0.08] dark:border-white/[0.08] py-14 sm:py-20 space-y-10'
    : 'space-y-8';

  if (feature.fullWidth && hasShot && feature.screenshot) {
    return (
      <WrapperTag id={isTopLevelSection ? feature.sectionId : undefined} className={wrapperClass}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-7 space-y-3">
            <div
              className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${accent.eyebrowText}`}
            >
              {feature.eyebrow}
            </div>
            <h2 className={headingClass}>{feature.title}</h2>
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
          eager={index === 0}
          onExpand={onExpandScreenshot}
        />

        {feature.secondaryScreenshot && (
          <CaseStudyImageFrame
            project={project}
            src={feature.secondaryScreenshot.src}
            thumbSrc={feature.secondaryScreenshot.thumbSrc}
            alt={feature.secondaryScreenshot.alt}
            caption={feature.secondaryScreenshot.caption}
            width={feature.secondaryScreenshot.width || 1600}
            height={feature.secondaryScreenshot.height || 836}
            sizes="(max-width: 768px) 100vw, 1080px"
            eager={false}
            onExpand={onExpandScreenshot}
          />
        )}
      </WrapperTag>
    );
  }

  const imageFirstOnDesktop = index % 2 === 1;

  return (
    <WrapperTag
      id={isTopLevelSection ? feature.sectionId : undefined}
      className={
        isTopLevelSection
          ? 'scroll-mt-16 border-t border-black/[0.08] dark:border-white/[0.08] py-14 sm:py-20 space-y-10'
          : ''
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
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
          <h2 className={headingClass}>{feature.title}</h2>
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
      </div>

      {feature.workflowSteps && feature.workflowSteps.length > 0 && (
        <div
          aria-label={`${feature.navLabel || feature.title} workflow`}
          className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FFFFFF] dark:bg-[#181818] p-4 sm:p-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
            {feature.workflowSteps.map((step, sIdx) => (
              <React.Fragment key={step}>
                <div className="flex-1 rounded-md border border-black/[0.07] dark:border-white/[0.08] bg-[#F8F8F7] dark:bg-[#121212] px-3.5 py-2.5 text-center">
                  <span className="block font-mono text-[10px] text-[#737373] dark:text-[#8E8E8E]">
                    Step {String(sIdx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#171717] dark:text-[#F5F5F5]">
                    {step}
                  </span>
                </div>
                {sIdx < feature.workflowSteps!.length - 1 && (
                  <ArrowRight className="hidden sm:block h-4 w-4 shrink-0 text-[#737373] dark:text-[#8E8E8E]" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {feature.hierarchyNodes && feature.hierarchyNodes.length > 0 && (
        <div
          aria-label="Organizational role hierarchy"
          className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FFFFFF] dark:bg-[#181818] p-5 space-y-3"
        >
          <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#737373] dark:text-[#8E8E8E]">
            Implemented Role Hierarchy &amp; Route Scopes
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {feature.hierarchyNodes.map((node, nIdx) => (
              <div
                key={node.role}
                className="rounded-md border border-black/[0.07] dark:border-white/[0.08] bg-[#F8F8F7] dark:bg-[#121212] p-3.5 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#171717] dark:text-[#F5F5F5]">
                    {String(nIdx + 1).padStart(2, '0')} · {node.role}
                  </span>
                  <code className="font-mono text-[10px] text-[#737373] dark:text-[#8E8E8E]">
                    {node.route}
                  </code>
                </div>
                <p className="text-xs leading-relaxed text-[#525252] dark:text-[#B3B3B3]">
                  {node.scope}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {feature.secondaryScreenshot && (
        <CaseStudyImageFrame
          project={project}
          src={feature.secondaryScreenshot.src}
          thumbSrc={feature.secondaryScreenshot.thumbSrc}
          alt={feature.secondaryScreenshot.alt}
          caption={feature.secondaryScreenshot.caption}
          width={feature.secondaryScreenshot.width || 1600}
          height={feature.secondaryScreenshot.height || 836}
          sizes="(max-width: 768px) 100vw, 1080px"
          eager={false}
          onExpand={onExpandScreenshot}
        />
      )}

      {feature.extraScreenshots && feature.extraScreenshots.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {feature.extraScreenshots.map((extraShot) => (
            <CaseStudyImageFrame
              key={extraShot.id}
              project={project}
              src={extraShot.src}
              thumbSrc={extraShot.thumbSrc}
              alt={extraShot.alt}
              caption={extraShot.caption}
              width={extraShot.width || 1600}
              height={extraShot.height || 836}
              sizes="(max-width: 768px) 100vw, 520px"
              eager={false}
              onExpand={onExpandScreenshot}
            />
          ))}
        </div>
      )}

      {feature.disclaimer && (
        <div className="flex items-start gap-3 rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FFFFFF] dark:bg-[#181818] px-4 py-3.5 text-xs leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
          <AlertCircle className={`h-4 w-4 shrink-0 mt-0.5 ${accent.eyebrowText}`} />
          <p>{feature.disclaimer}</p>
        </div>
      )}
    </WrapperTag>
  );
};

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
  const hasModularFeatures = Boolean(featureShowcase?.some((f) => Boolean(f.sectionId)));
  const quantitativeRisk = cs?.quantitativeRisk;
  const additionalCapabilities = cs?.additionalCapabilities;
  const categorizedTechStack = cs?.categorizedTechStack;
  const architecture = cs?.architecture;
  const engineeringHighlights = cs?.engineeringHighlights;
  const researchPaper = cs?.researchPaper;
  const futureRoadmap = cs?.futureRoadmap;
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

          {cs?.overviewScreenshot ? (
            <div className="pt-4">
              <CaseStudyImageFrame
                project={project}
                src={cs.overviewScreenshot.src}
                thumbSrc={cs.overviewScreenshot.thumbSrc}
                alt={cs.overviewScreenshot.alt}
                caption={cs.overviewScreenshot.caption}
                width={cs.overviewScreenshot.width || 1600}
                height={cs.overviewScreenshot.height || 836}
                sizes="(max-width: 768px) 100vw, 1080px"
                eager={false}
                onExpand={onExpandScreenshot}
              />
            </div>
          ) : (
            showFallbackHeroImage && (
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
            )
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

          {cs?.problemScreenshot && (
            <div className="pt-2">
              <CaseStudyImageFrame
                project={project}
                src={cs.problemScreenshot.src}
                thumbSrc={cs.problemScreenshot.thumbSrc}
                alt={cs.problemScreenshot.alt}
                caption={cs.problemScreenshot.caption}
                width={cs.problemScreenshot.width || 1600}
                height={cs.problemScreenshot.height || 1251}
                sizes="(max-width: 768px) 100vw, 1080px"
                eager={false}
                onExpand={onExpandScreenshot}
              />
            </div>
          )}
        </section>
      )}

      {/* 3. Proposed Solution */}
      {proposedSolution && (
        <section
          id="solution"
          className="scroll-mt-16 border-t border-black/[0.08] dark:border-white/[0.08] py-14 sm:py-20 space-y-8"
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

          {cs?.solutionWorkflowSteps && cs.solutionWorkflowSteps.length > 0 && (
            <div
              aria-label="Prototype solution workflow"
              className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FFFFFF] dark:bg-[#181818] p-5 sm:p-6 space-y-3"
            >
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#737373] dark:text-[#8E8E8E]">
                Prototype Pipeline — Implemented Client Logic vs. Mock Demonstration Stages
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {cs.solutionWorkflowSteps.map((step, sIdx) => (
                  <div
                    key={step.label}
                    className="rounded-md border border-black/[0.07] dark:border-white/[0.08] bg-[#F8F8F7] dark:bg-[#121212] p-3.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#171717] dark:text-[#F5F5F5]">
                        {String(sIdx + 1).padStart(2, '0')} · {step.label}
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium border ${
                          step.status === 'Implemented'
                            ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                            : 'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300'
                        }`}
                      >
                        {step.status}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#525252] dark:text-[#B3B3B3]">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* 4. Modular Top-Level Feature Sections (e.g. Portfolio Pro) or Standard Editorial Feature Walkthrough */}
      {featureShowcase && featureShowcase.length > 0 ? (
        hasModularFeatures ? (
          <>
            {(() => {
              let insertedRisk = false;
              return featureShowcase.map((feature, idx) => {
                const shouldInsertRiskBefore =
                  feature.sectionId === 'algorithmic-trading' &&
                  quantitativeRisk &&
                  !insertedRisk;
                if (shouldInsertRiskBefore) insertedRisk = true;

                return (
                  <React.Fragment key={feature.id}>
                    {shouldInsertRiskBefore && quantitativeRisk && (
                      <CaseStudyQuantitativeRiskSection
                        project={project}
                        risk={quantitativeRisk}
                        accent={accent}
                        headline={headings?.risk}
                        onExpandScreenshot={onExpandScreenshot}
                      />
                    )}
                    <FeatureShowcaseEntry
                      project={project}
                      feature={feature}
                      index={idx}
                      accent={accent}
                      isTopLevelSection={true}
                      onExpandScreenshot={onExpandScreenshot}
                    />
                  </React.Fragment>
                );
              });
            })()}
          </>
        ) : (
          <>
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
                {featureShowcase.map((feature, idx) => (
                  <FeatureShowcaseEntry
                    key={feature.id}
                    project={project}
                    feature={feature}
                    index={idx}
                    accent={accent}
                    isTopLevelSection={false}
                    onExpandScreenshot={onExpandScreenshot}
                  />
                ))}
              </div>
            </section>
            {quantitativeRisk && (
              <CaseStudyQuantitativeRiskSection
                project={project}
                risk={quantitativeRisk}
                accent={accent}
                headline={headings?.risk}
                onExpandScreenshot={onExpandScreenshot}
              />
            )}
          </>
        )
      ) : (
        <>
          {project.keyFeatures && project.keyFeatures.length > 0 && (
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
          )}

          {quantitativeRisk && (
            <CaseStudyQuantitativeRiskSection
              project={project}
              risk={quantitativeRisk}
              accent={accent}
              headline={headings?.risk}
              onExpandScreenshot={onExpandScreenshot}
            />
          )}
        </>
      )}

      {/* Optional Supporting Capabilities Showcase (e.g. Watchlists, Alerts, Admin Console) */}
      {additionalCapabilities && additionalCapabilities.length > 0 && (
        <section className="border-t border-black/[0.08] dark:border-white/[0.08] py-14 sm:py-20 space-y-10">
          <div className="max-w-3xl space-y-3">
            <div
              className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${accent.eyebrowText}`}
            >
              Supporting Capabilities
            </div>
            <h2 className="text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#171717] dark:text-[#F5F5F5]">
              Watchlists, alerts, auth &amp; governance.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
            {additionalCapabilities.map((cap) => (
              <div key={cap.title} className="space-y-4 min-w-0">
                {cap.screenshot && (
                  <CaseStudyImageFrame
                    project={project}
                    src={cap.screenshot.src}
                    thumbSrc={cap.screenshot.thumbSrc}
                    alt={cap.screenshot.alt}
                    width={cap.screenshot.width || 1600}
                    height={cap.screenshot.height || 836}
                    sizes="(max-width: 768px) 100vw, 520px"
                    eager={false}
                    onExpand={onExpandScreenshot}
                  />
                )}
                <div className="space-y-1.5">
                  <h3 className="text-base font-semibold text-[#171717] dark:text-[#F5F5F5]">
                    {cap.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#525252] dark:text-[#B3B3B3]">
                    {cap.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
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
            {architecture.diagramVariant === 'portfolio-pro' && <PortfolioProArchitectureDiagram />}
            {architecture.diagramVariant === 'verifi' && <VerifiArchitectureDiagram />}
            {architecture.diagramVariant === 'aiflow' && <AIFlowArchitectureDiagram />}
            {architecture.diagramVariant === 'econsult' && <EConsultArchitectureDiagram />}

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
      {screenshots && screenshots.length > 0 && cs?.showGallerySection !== false && (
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

      {/* 8b. Unpublished Research Paper Section */}
      {researchPaper && (
        <CaseStudyResearchSection
          paper={researchPaper}
          accent={accent}
          headline={headings?.research}
        />
      )}

      {/* 8c. Planned Future Roadmap Section */}
      {futureRoadmap && (
        <CaseStudyFutureRoadmapSection roadmap={futureRoadmap} accent={accent} />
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
