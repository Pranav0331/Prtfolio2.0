export type JourneyIconType =
  | 'academic'
  | 'code'
  | 'project'
  | 'hackathon'
  | 'trophy'
  | 'briefcase';

export interface JourneyMilestone {
  id: string;
  title: string;
  description: string;
  year?: string;
  tag: string;
  iconName: JourneyIconType;
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'engineering-2024',
    title: 'Started Engineering',
    description: 'Began engineering studies at ABES Engineering College in Electrical and Computer Engineering (ELCE).',
    year: '2024',
    tag: 'Academic',
    iconName: 'academic',
  },
  {
    id: 'programming-dev',
    title: 'Began Learning Programming and Development',
    description: 'Mastered programming fundamentals, data structures and algorithms, and web technologies.',
    tag: 'Learning',
    iconName: 'code',
  },
  {
    id: 'fullstack-builds',
    title: 'Started Building Full-Stack Projects',
    description: 'Engineered comprehensive web applications with modern frontend frameworks and backend services.',
    tag: 'Projects',
    iconName: 'project',
  },
  {
    id: 'hackathons',
    title: 'Participated in Hackathons',
    description: 'Collaborated under intense time constraints and secured Runner-up in the Cognitive Chaos Hackathon.',
    tag: 'Competition',
    iconName: 'hackathon',
  },
  {
    id: 'sih-selection',
    title: 'Selected for Smart India Hackathon',
    description: 'Achieved college-level selection for the prestigious Smart India Hackathon (SIH).',
    tag: 'Achievement',
    iconName: 'trophy',
  },
  {
    id: 'software-internship',
    title: 'Software Engineering Internship',
    description: 'Applied software engineering principles to real-world development workflows, codebases, and systems.',
    tag: 'Industry',
    iconName: 'briefcase',
  },
];

export default JOURNEY_MILESTONES;

