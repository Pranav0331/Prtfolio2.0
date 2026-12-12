import type {
  AchievementItem,
  AchievementCategory,
  AchievementCategoryFilter,
} from '../types/achievement.types';

export const ACHIEVEMENT_CATEGORIES: { id: AchievementCategory; label: string }[] = [
  { id: 'Hackathons', label: 'Hackathons' },
  { id: 'Competitive Programming', label: 'Competitive Programming' },
  { id: 'Certifications', label: 'Certifications' },
  { id: 'Developer Community', label: 'Developer Community' },
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: 'codechef-3-star',
    title: 'CodeChef 3-Star',
    category: 'Competitive Programming',
    eventOrPlatform: 'CodeChef',
    description: 'Achieved 3-star rating on CodeChef.',
    recognition: '3-Star Coder',
    badge: '3★ Rated',
    iconType: 'star',
    highlightTag: 'Problem Solving',
    verificationUrl: 'https://www.codechef.com/users/pranavmathur31',
  },
  {
    id: 'cognitive-chaos-runner-up',
    title: 'Hackathon Runner-up',
    category: 'Hackathons',
    eventOrPlatform: 'Cognitive Chaos Hackathon',
    description: 'Secured second place.',
    recognition: 'Supported by Microsoft Azure Developer Community',
    badge: '2nd Place',
    iconType: 'trophy',
    highlightTag: 'Microsoft Azure Dev Community',
  },
  {
    id: 'sih-college-selection',
    title: 'Smart India Hackathon Selection',
    category: 'Hackathons',
    eventOrPlatform: 'Smart India Hackathon',
    description: 'Selected for the college-level stage.',
    recognition: 'College-Level Selection',
    badge: 'Selected',
    iconType: 'award',
    highlightTag: 'College Internal Stage',
  },
  {
    id: 'hackerrank-python-5-star',
    title: 'HackerRank Python 5-Star',
    category: 'Certifications',
    eventOrPlatform: 'HackerRank',
    description: 'Earned 5-Star Gold Badge proficiency in Python.',
    recognition: '5-Star Gold Badge',
    badge: '5★ Gold',
    iconType: 'medal',
    highlightTag: 'Python Language Proficiency',
    verificationUrl: 'https://www.hackerrank.com/profile/pranavmathur36',
  },
  {
    id: 'hackerrank-java-5-star',
    title: 'HackerRank Java 5-Star',
    category: 'Certifications',
    eventOrPlatform: 'HackerRank',
    description: 'Earned 5-Star Gold Badge proficiency in Java.',
    recognition: '5-Star Gold Badge',
    badge: '5★ Gold',
    iconType: 'medal',
    highlightTag: 'Java Language Proficiency',
    verificationUrl: 'https://www.hackerrank.com/profile/pranavmathur36',
  },
  {
    id: 'devfest-noida-2026',
    title: 'DevFest Noida 2026',
    category: 'Developer Community',
    eventOrPlatform: 'Google Developer Groups Noida',
    description: 'Participation in DevFest Noida 2026.',
    recognition: 'Developer Community Participant',
    badge: 'Participant',
    iconType: 'users',
    highlightTag: 'DevFest Noida',
  },
];

export const getAchievementCategoryFilters = (): AchievementCategoryFilter[] => {
  return [
    {
      id: 'all',
      label: 'All',
      count: ACHIEVEMENTS_DATA.length,
    },
    ...ACHIEVEMENT_CATEGORIES.map((cat) => ({
      id: cat.id,
      label: cat.label,
      count: ACHIEVEMENTS_DATA.filter((item) => item.category === cat.id).length,
    })),
  ];
};

