export type SkillCategory =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'tools'
  | 'cs'
  | 'datascience';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  categoryLabel: string;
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
