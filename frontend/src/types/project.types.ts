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

