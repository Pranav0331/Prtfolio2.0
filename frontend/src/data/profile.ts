import type { ProfileData } from '../types/profile.types';

export const PROFILE_DATA: ProfileData = {
  name: 'Pranav Mathur',
  designation: 'Software Developer | Full Stack Developer',
  education: {
    institution: 'ABES Engineering College',
    branch: 'Electrical and Computer Engineering (ELCE)',
    degree: 'Engineering',
  },
  intro: {
    greeting: "Hey, I'm Pranav Mathur.",
    headline: 'Software developer passionate about building useful products, solving problems and exploring modern technologies.',
    description: 'Building modern web applications and exploring the intersection of software engineering, AI and innovative technology.',
  },
  avatar: {
    // Drop your photograph at frontend/public/assets/profile/pranav.jpg
    src: '/assets/profile/pranav.jpg',
    alt: 'Pranav Mathur',
    fallbackInitials: 'PM',
  },
  achievements: [
    {
      id: 'codechef',
      value: '3★ CodeChef',
      label: 'Competitive Programming',
      badge: 'CodeChef',
      iconName: 'codechef',
    },
    {
      id: 'hackathon',
      value: 'Hackathon Runner-up',
      label: 'Cognitive Chaos Hackathon',
      badge: 'Runner-up',
      iconName: 'hackathon',
    },
    {
      id: 'sih',
      value: 'SIH Selection',
      label: 'College-Level Selection',
      badge: 'SIH',
      iconName: 'sih',
    },
  ],
  socialLinks: [
    {
      id: 'github',
      name: 'GitHub',
      url: 'https://github.com/Pranav0331',
      iconName: 'github',
      tooltip: 'GitHub @Pranav0331',
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      // Update with your verified LinkedIn profile URL
      url: 'https://linkedin.com/in/pranav-mathur',
      iconName: 'linkedin',
      tooltip: 'LinkedIn Profile',
    },
    {
      id: 'leetcode',
      name: 'LeetCode',
      // Kept disabled until the verified profile link is configured
      url: '',
      iconName: 'leetcode',
      disabled: true,
      tooltip: 'LeetCode (Profile link to be configured)',
    },
    {
      id: 'portfolio',
      name: 'Portfolio',
      url: '#',
      iconName: 'portfolio',
      tooltip: 'Current Portfolio (v2.0)',
    },
  ],
  cta: {
    label: "Let's Connect",
    actionTooltip: 'Send a message or connect with Pranav',
  },
};

export default PROFILE_DATA;

