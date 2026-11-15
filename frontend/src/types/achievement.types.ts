export type AchievementCategory =
  | 'Hackathons'
  | 'Competitive Programming'
  | 'Certifications'
  | 'Developer Community';

export interface AchievementItem {
  id: string;
  title: string;
  category: AchievementCategory;
  eventOrPlatform: string;
  description: string;
  recognition?: string;
  badge?: string;
  date?: string;
  certificateImage?: string;
  verificationUrl?: string;
  iconType?: 'trophy' | 'award' | 'star' | 'medal' | 'code' | 'users';
  highlightTag?: string;
}

export interface AchievementCategoryFilter {
  id: AchievementCategory | 'all';
  label: string;
  count: number;
}

