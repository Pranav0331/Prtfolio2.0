import type { Project } from '../types/project.types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'sentiment-analysis',
    name: 'Sentiment Analysis of eConsultation Comments',
    category: 'Artificial Intelligence / NLP',
    categorySlug: 'ai-ml',
    description:
      'AI-powered platform for analyzing public consultation comments, sentiment classification, word clouds and summaries.',
    detailedDescription:
      'Advanced natural language processing platform developed for analyzing high-volume public consultation feedback. Features sentiment classification, polarity scoring, dynamic word clouds, and automated executive summaries for policy stakeholders.',
    problemSolved:
      'Eliminates the manual bottleneck of analyzing thousands of citizen policy comments by automatically classifying public sentiment and surfacing recurring themes.',
    keyFeatures: [
      'Automated sentiment classification & polarity scoring',
      'Dynamic interactive word cloud visualization',
      'Topic extraction and executive comment summaries',
      'Clean interactive analytics dashboard built with React',
    ],
    technologies: ['Python', 'NLP', 'Machine Learning', 'React'],
    contribution:
      'Engineered the NLP sentiment classification pipeline, integrated analytics dashboards, and deployed the full interactive frontend.',
    imageUrl: '/assets/projects/sentiment-analysis/preview.png',
    fallbackGradient: 'from-blue-600 via-indigo-600 to-cyan-500',
    iconName: 'sparkles',
    links: {
      // Verified Live Demo URL
      liveDemo: 'https://sentiment-analysis--sih.vercel.app/',
      // Configure your repository URL when ready:
      // github: 'https://github.com/Pranav0331/sentiment-analysis',
    },
    featured: true,
    status: 'Live',
    date: '2024',
  },
  {
    id: 'taskflow',
    name: 'TaskFlow',
    category: 'Full Stack Development',
    categorySlug: 'full-stack',
    description:
      'Task management application with user authentication, task organization and email verification.',
    detailedDescription:
      'A full-stack productivity and task organization platform. Engineered with a secure Node.js & Express RESTful API, MongoDB data schemas, and a responsive React client featuring user authentication and email verification workflows.',
    problemSolved:
      'Provides a clutter-free, secure environment for individual developers and teams to track task progression, manage priorities, and verify account security.',
    keyFeatures: [
      'User authentication with secure password hashing & session management',
      'Task organization with priority tagging and progress statuses',
      'Automated email verification integration',
      'Strictly typed frontend and backend architectures',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
    contribution:
      'Designed the full database schema, developed REST endpoints with Express, and built the responsive TypeScript frontend.',
    imageUrl: '/assets/projects/taskflow/preview.png',
    fallbackGradient: 'from-emerald-600 via-teal-600 to-cyan-600',
    iconName: 'code',
    links: {
      // Configure your repository and live demo URLs when ready:
      // github: 'https://github.com/Pranav0331/TaskFlow',
      // liveDemo: 'https://taskflow-demo.vercel.app',
    },
    featured: true,
    status: 'Completed',
    date: '2024',
  },
  {
    id: 'aiflow',
    name: 'AIFlow Enterprise OS',
    category: 'AI / Enterprise Platform',
    categorySlug: 'ai-ml',
    description:
      'Multi-tenant enterprise workflow platform with role-based access and workflow management.',
    detailedDescription:
      'A multi-tenant enterprise workflow management platform designed to coordinate complex team processes with role-based access control (RBAC), real-time reactive state synchronization, and automated AI assistance.',
    problemSolved:
      'Solves organization-wide workflow fragmentation by consolidating enterprise access rules and automated task execution into a single unified interface.',
    keyFeatures: [
      'Multi-tenant architecture with isolated workspaces',
      'Granular role-based access control (RBAC) permissions',
      'Real-time reactive state synchronization using Convex',
      'Context-aware workflow automation and AI integrations',
    ],
    technologies: ['React', 'TypeScript', 'Convex', 'AI integrations'],
    contribution:
      'Built multi-tenant access barriers, configured real-time reactive Convex data subscriptions, and created the dashboard UI.',
    imageUrl: '/assets/projects/aiflow/preview.png',
    fallbackGradient: 'from-purple-600 via-indigo-700 to-blue-800',
    iconName: 'layers',
    links: {
      // Configure your repository and live demo URLs when ready:
      // github: 'https://github.com/Pranav0331/AIFlow',
      // liveDemo: 'https://aiflow.example.com',
    },
    featured: true,
    status: 'In Development',
    date: '2024',
  },
  {
    id: 'aftershock',
    name: 'Aftershock',
    category: 'AI Automation / DevOps',
    categorySlug: 'automation',
    description:
      'AI-assisted incident investigation workflow for analyzing logs, investigating incidents and supporting root-cause analysis.',
    detailedDescription:
      'An automated DevOps and incident investigation workflow that ingests system logs, correlates telemetry, and leverages AI models to assist engineers in diagnosing root causes and drafting incident remediation timelines.',
    problemSolved:
      'Significantly reduces incident triage time by automating repetitive log inspection tasks and highlighting probable failure points during outages.',
    keyFeatures: [
      'Automated log ingestion & anomaly pattern detection',
      'AI-assisted root-cause analysis summaries and suggestions',
      'Extensible orchestration workflows powered by n8n',
      'Persistent incident metadata storage with Supabase',
    ],
    technologies: ['n8n', 'AI', 'Supabase', 'APIs'],
    contribution:
      'Designed n8n orchestration pipelines, integrated Supabase database storage, and structured AI evaluation prompts.',
    imageUrl: '/assets/projects/aftershock/preview.png',
    fallbackGradient: 'from-amber-600 via-rose-600 to-purple-700',
    iconName: 'activity',
    links: {
      // Configure your repository and live demo URLs when ready:
      // github: 'https://github.com/Pranav0331/Aftershock',
      // liveDemo: 'https://aftershock.example.com',
    },
    featured: true,
    status: 'Prototype',
    date: '2024',
  },
];

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Projects', count: PROJECTS_DATA.length },
  {
    id: 'full-stack',
    label: 'Full Stack',
    count: PROJECTS_DATA.filter((p) => p.categorySlug === 'full-stack').length,
  },
  {
    id: 'ai-ml',
    label: 'AI / ML',
    count: PROJECTS_DATA.filter((p) => p.categorySlug === 'ai-ml').length,
  },
  {
    id: 'automation',
    label: 'Automation',
    count: PROJECTS_DATA.filter((p) => p.categorySlug === 'automation').length,
  },
  {
    id: 'other',
    label: 'Other Projects',
    count: PROJECTS_DATA.filter((p) => p.categorySlug === 'other').length,
  },
] as const;

export default PROJECTS_DATA;

