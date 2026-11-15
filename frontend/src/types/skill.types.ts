export type SkillCategory =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'tools'
  | 'cs'
  | 'datascience';

export type SkillStatus =
  | 'Comfortable'
  | 'Working Knowledge'
  | 'Currently Learning';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  categoryLabel: string;
  status: SkillStatus;
  description: string;
  iconName: string;
  highlights?: string[];
  gradient?: string;
}

export interface SkillCategoryFilter {
  id: SkillCategory | 'all';
  label: string;
  shortLabel: string;
  count: number;
}

