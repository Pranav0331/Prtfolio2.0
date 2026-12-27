export type AchievementIconType = 'codechef' | 'hackathon' | 'sih';
export type SocialIconType =
  | 'github'
  | 'linkedin'
  | 'leetcode'
  | 'hackerrank'
  | 'codechef'
  | 'portfolio';

export interface AchievementStat {
  id: string;
  value: string;
  label: string;
  badge?: string;
  iconName: AchievementIconType;
}

export interface SocialLink {
  id: string;
  name: string;
  url: string;
  iconName: SocialIconType;
  disabled?: boolean;
  tooltip: string;
}

export interface ProfileEducation {
  institution: string;
  branch: string;
  degree?: string;
}

export interface ProfileIntro {
  greeting: string;
  headline: string;
  description: string;
}

export interface ProfileAvatar {
  src: string;
  alt: string;
  fallbackInitials: string;
}

export interface ProfileData {
  name: string;
  designation: string;
  education: ProfileEducation;
  intro: ProfileIntro;
  avatar: ProfileAvatar;
  achievements: AchievementStat[];
  socialLinks: SocialLink[];
  cta: {
    label: string;
    actionTooltip: string;
  };
}

export interface ProfileWidgetProps {
  data?: ProfileData;
  onConnect?: () => void;
  onOpenExperience?: () => void;
  className?: string;
}

