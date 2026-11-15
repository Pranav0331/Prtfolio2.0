import type { ExperienceItem } from '../types/experience.types';

/**
 * Centralized Experience Data
 *
 * Configurable entries for Pranav Mathur's professional career timeline.
 * Company, dates, responsibilities, and status are fully configurable.
 *
 * When `isConfigured` is false or responsibilities are empty, a clean,
 * elegant owner-setup prompt is displayed alongside the verified role metadata.
 */
export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'swe-internship',
    role: 'Software Engineering Intern',
    company: '[Company Name — Configurable]',
    initialsFallback: 'SE',
    employmentType: 'Internship',
    duration: '3 months',
    startDate: '2025',
    endDate: 'Present',
    status: 'Ongoing',
    location: 'India',
    isRemote: true,
    description:
      'Configurable software engineering internship entry focusing on modern full-stack development, API integrations, and collaborative agile engineering.',
    responsibilities: [], // Configurable field — edit in src/data/experience.ts
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'RESTful APIs',
      'MongoDB',
      'Git',
    ],
    isConfigured: false, // Set to true once verified company name and project details are added
    highlights: [
      '3-Month Engineering Internship',
      'Full Stack Web Development',
      'Production Codebase Practices',
    ],
  },
];

