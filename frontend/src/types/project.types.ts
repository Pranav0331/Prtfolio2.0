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

export type ProjectAccentColor = 'blue' | 'emerald' | 'violet' | 'amber';

export interface ProjectScreenshot {
  id: string;
  src: string;
  alt: string;
  caption?: string;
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
  subtitle?: string;
  role?: string;
  duration?: string;
  overview?: string;
  problemStatement?: string;
  objectives?: string[];
  proposedSolution?: string;
  architecture?: ProjectArchitecture;
  developmentProcess?: ProjectDevelopmentPhase[];
  challenges?: ProjectChallengeItem[];
  results?: ProjectResults;
  screenshots?: ProjectScreenshot[];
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

