export type ProjectCategorySlug =
  | 'all'
  | 'full-stack'
  | 'ai-ml'
  | 'automation'
  | 'other';

export type ProjectStatus = 'Completed' | 'In Development' | 'Live' | 'Prototype';

export interface ProjectLinks {
  github?: string;
  liveDemo?: string;
}

export type ProjectAccentColor =
  | 'blue'
  | 'indigo'
  | 'emerald'
  | 'violet'
  | 'amber'
  | 'fintech'
  | 'identity';

export interface ProjectScreenshot {
  id: string;
  src: string;
  thumbSrc?: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

export interface ProjectHierarchyNode {
  role: string;
  route: string;
  scope: string;
}

export interface ProjectFeatureShowcaseItem {
  id: string;
  sectionId?: string;
  navLabel?: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  workflowSteps?: string[];
  hierarchyNodes?: ProjectHierarchyNode[];
  disclaimer?: string;
  screenshot?: ProjectScreenshot;
  secondaryScreenshot?: ProjectScreenshot;
  extraScreenshots?: ProjectScreenshot[];
  fullWidth?: boolean;
}

export interface ProjectSolutionWorkflowStep {
  label: string;
  detail: string;
  status: 'Implemented' | 'Prototype Mock';
}

export interface ProjectFutureRoadmap {
  navLabel?: string;
  eyebrow?: string;
  title: string;
  statusLabel: string;
  summary: string;
  plannedCapabilities: string[];
}

export interface ProjectRiskMetricFormula {
  id: string;
  name: string;
  formulaHtml?: string;
  numerator?: string;
  denominator?: string;
  prefix?: string;
  expression?: string;
  variables?: string;
  explanation: string;
  implementationStatus: 'Implemented in Backend' | 'Research Paper Scope';
}

export interface ProjectQuantitativeRisk {
  eyebrow?: string;
  headline?: string;
  summary: string;
  disclaimer: string;
  metrics: ProjectRiskMetricFormula[];
  screenshot?: ProjectScreenshot;
}

export interface ProjectResearchEquation {
  label: string;
  prefix?: string;
  numerator?: string;
  denominator?: string;
  expression?: string;
  variables?: string;
  context: string;
}

export interface ProjectResearchComparisonRow {
  concept: string;
  status: 'Implemented in Codebase' | 'Future / Theoretical Scope';
  details: string;
}

export interface ProjectResearchPaper {
  title: string;
  authors: string[];
  affiliation?: string;
  status: 'Unpublished Research Paper';
  pdfUrl: string;
  downloadFileName: string;
  pdfSizeLabel?: string;
  pageCount?: number;
  abstract: string;
  problemOverview: string;
  objectives: string[];
  methodology: string[];
  equations?: ProjectResearchEquation[];
  findings: string[];
  limitations: string[];
  futureDirections?: string[];
  implementationMapping: ProjectResearchComparisonRow[];
}

export interface ProjectCapabilityItem {
  title: string;
  summary: string;
  screenshot?: ProjectScreenshot;
}

export interface ProjectSectionHeadings {
  overview?: string;
  problem?: string;
  solution?: string;
  features?: string;
  architecture?: string;
  techStack?: string;
  engineering?: string;
  risk?: string;
  research?: string;
  roadmap?: string;
  gallery?: string;
  results?: string;
}

export interface ProjectTechCategory {
  category: string;
  items: string[];
}

export interface ProjectEngineeringHighlight {
  title: string;
  summary: string;
}

export interface ProjectArchitectureComponent {
  name: string;
  description: string;
}

export interface ProjectArchitecture {
  summary?: string;
  components?: ProjectArchitectureComponent[];
  diagramUrl?: string;
  diagramCaption?: string;
  diagramVariant?: 'taskflow' | 'portfolio-pro' | 'verifi' | 'aiflow' | 'econsult';
}

export interface ProjectDevelopmentPhase {
  phase: string;
  summary: string;
  deliverables?: string[];
}

export interface ProjectChallengeItem {
  challenge: string;
  solution: string;
}

export interface ProjectResultMetric {
  label: string;
  value: string;
}

export interface ProjectResults {
  summary?: string;
  metrics?: ProjectResultMetric[];
  learnings?: string[];
}

export interface ProjectCaseStudy {
  headline?: string;
  subtitle?: string;
  platform?: string;
  coreStackSummary?: string;
  role?: string;
  duration?: string;
  overview?: string;
  problemStatement?: string;
  problemScreenshot?: ProjectScreenshot;
  objectives?: string[];
  proposedSolution?: string;
  solutionWorkflowSteps?: ProjectSolutionWorkflowStep[];
  sectionHeadings?: ProjectSectionHeadings;
  showHeroTechBadges?: boolean;
  overviewScreenshot?: ProjectScreenshot;
  featureShowcase?: ProjectFeatureShowcaseItem[];
  quantitativeRisk?: ProjectQuantitativeRisk;
  additionalCapabilities?: ProjectCapabilityItem[];
  categorizedTechStack?: ProjectTechCategory[];
  architecture?: ProjectArchitecture;
  engineeringHighlights?: ProjectEngineeringHighlight[];
  researchPaper?: ProjectResearchPaper;
  futureRoadmap?: ProjectFutureRoadmap;
  developmentProcess?: ProjectDevelopmentPhase[];
  challenges?: ProjectChallengeItem[];
  results?: ProjectResults;
  screenshots?: ProjectScreenshot[];
  showGallerySection?: boolean;
  accentColor?: ProjectAccentColor;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  categorySlug: ProjectCategorySlug;
  description: string;
  detailedDescription?: string;
  problemSolved?: string;
  keyFeatures?: string[];
  technologies: string[];
  contribution?: string;
  imageUrl?: string;
  thumbnailUrl?: string;
  fallbackGradient?: string;
  iconName?: 'code' | 'cpu' | 'sparkles' | 'activity' | 'layers';
  links: ProjectLinks;
  featured?: boolean;
  date?: string;
  status?: ProjectStatus;
  caseStudy?: ProjectCaseStudy;
}

export type ViewMode = 'grid' | 'list';
export type SortOption = 'featured' | 'name-asc' | 'name-desc';

export interface ProjectsWidgetProps {
  onViewAllProjects: () => void;
  onSelectProject?: (projectId: string) => void;
  className?: string;
}

export interface ProjectsExplorerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProjectId?: string | null;
  onSelectProject?: (projectId: string | null) => void;
  className?: string;
  embedded?: boolean;
}

export interface ProjectDetailsProps {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

