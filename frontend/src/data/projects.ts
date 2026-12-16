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
    category: 'Full Stack Development / Productivity SaaS',
    categorySlug: 'full-stack',
    description:
      'A full-stack productivity application that brings task management, calendar scheduling, personal notes, dashboard analytics, and automated reminders into one responsive workspace.',
    detailedDescription:
      'TaskFlow consolidates daily task tracking, subtask breakdown, monthly calendar planning, color-coded notes, and automated deadline reminders into one responsive web application. Instead of scattering checklists, due-date schedules, and unstructured scratchpad notes across separate apps, TaskFlow unifies them under a user-scoped Express REST API backed by MongoDB Atlas and a React 18 SPA with client-side caching and browser Web Push notifications.',
    problemSolved:
      'Productivity workflows often suffer when task lists, deadline calendars, personal scratchpad notes, and reminder alerts live in separate tools. Separating these systems makes it harder to track upcoming deadlines, review priority work, and keep supporting notes close to active deliverables.',
    keyFeatures: [
      'Intelligent Dashboard with MongoDB $facet stats, daily agenda, mini calendar, and Quick Notes',
      'Task & Subtask CRUD with automatic parent status rollups, 300ms debounced search, and multi-field sorting',
      'Monthly Calendar & Schedule view mapping both task and subtask deadlines with quick day creation',
      'Notes & Scratchpad with 5 color themes, pinning, full-content modal viewer, and Ctrl/Cmd+K search',
      'Email OTP verification via Brevo HTTPS API, Google OAuth 2.0, JWT sessions, and password reset tokens',
      'In-app alerts, multi-device Web Push (/sw.js + VAPID), and 15-minute Node Cron deadline reminders',
    ],
    technologies: [
      'React 18',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Mongoose',
      'Web Push',
      'Brevo API',
    ],
    imageUrl: '/assets/projects/taskflow/preview.webp',
    thumbnailUrl: '/assets/projects/taskflow/preview-thumb.webp',
    fallbackGradient: 'from-emerald-600 via-teal-600 to-cyan-600',
    iconName: 'code',
    links: {
      github: 'https://github.com/Pranav0331/TaskManager',
      liveDemo: 'https://task-manager-tau-blond-25.vercel.app/',
    },
    featured: true,
    status: 'Live',
    caseStudy: {
      headline: 'One workspace. Everyday productivity.',
      subtitle: 'Your productivity. One workspace.',
      platform: 'Web SPA · Express REST API',
      coreStackSummary: 'React 18 · Express · MongoDB',
      accentColor: 'emerald',
      sectionHeadings: {
        overview: 'Productivity without the fragmentation.',
        problem: 'Bringing everyday planning into one workspace.',
        solution: 'A dashboard that connects the entire workflow.',
        features: 'From task creation to deadline reminders.',
        architecture: 'Behind the interface: the system architecture.',
        techStack: 'Tools across frontend, backend, data, and push delivery.',
        engineering: 'Verified engineering decisions across the stack.',
        gallery: 'Full workspace screens.',
        results: 'Engineering capabilities demonstrated in practice.',
      },
      overview:
        'TaskFlow is a unified full-stack productivity workspace engineered to connect daily execution, calendar planning, scratchpad notes, and deadline notifications inside one cohesive interface. Every view — from the overview dashboard to the task table, monthly scheduler, notes board, and notification settings — reads from a single authenticated backend while maintaining fast navigation through client-side caching and Service Worker integration.',
      problemStatement:
        'Productivity information is frequently split across separate task trackers, calendar tools, and note-taking utilities. When schedules, priorities, and reference notes become disconnected from one another, tracking approaching deadlines, spotting overdue items, and retaining context around active work introduces unnecessary friction.',
      objectives: [
        'Centralize task execution, subtask checklists, calendar deadlines, and personal notes in one workspace',
        'Provide an immediate daily overview showing completion progress, overdue tasks, and priority agenda items',
        'Support secure account verification and sign-in with email OTP and Google OAuth 2.0',
        'Automate deadline awareness through in-app notifications, scheduled reminders, and multi-device Web Push',
      ],
      proposedSolution:
        'TaskFlow addresses these needs through a React 18 SPA paired with a modular Express REST API and MongoDB Atlas database. A timezone-aware aggregation endpoint feeds dashboard summary cards and agenda panels, tasks embed structured subtasks with automatic parent completion rollups, a monthly calendar indexes all task and subtask deadlines together, and a 15-minute Node Cron scheduler dispatches VAPID Web Push alerts alongside Brevo transactional emails for authentication flows.',
      featureShowcase: [
        {
          id: 'dashboard',
          fullWidth: true,
          eyebrow: 'Intelligent Dashboard',
          title: 'Timezone-Aware Analytics, Agenda & Mini Calendar',
          description:
            'The authenticated dashboard brings together four metric cards (Total Tasks, Completed with completion percentage, Pending with in-progress count, and Overdue Tasks), an interactive Today’s Tasks agenda that responds dynamically to mini-calendar day selections, a 3-card Quick Notes strip, and Upcoming Deadlines.',
          highlights: [
            'Powered by a single MongoDB $facet aggregation endpoint (GET /api/tasks/stats) with client tzOffset',
            'Interactive mini calendar filters the daily agenda without leaving /dashboard',
            'Quick Notes strip opens full-content modals or jumps directly into editing',
          ],
          screenshot: {
            id: 'tf-dashboard-shot',
            src: '/assets/projects/taskflow/preview.webp',
            thumbSrc: '/assets/projects/taskflow/preview-thumb.webp',
            alt: 'TaskFlow intelligent dashboard with task metrics, agenda, mini calendar, and quick notes',
            caption: 'Dashboard — Real-time metrics, daily task agenda, December calendar, and Quick Notes',
            width: 1600,
            height: 836,
          },
        },
        {
          id: 'tasks',
          eyebrow: 'Task & Subtask Management',
          title: 'Hierarchical Subtasks, Filtering, Debounced Search & Overdue State',
          description:
            'Users create, edit, inspect (/tasks/:id), and organize parent tasks alongside embedded subtasks with individual statuses, priorities, and due dates. Completing every subtask automatically transitions the parent task to Completed, while reopening a subtask returns it to In Progress.',
          highlights: [
            '300ms debounced keyword search (useDebounce) across titles and descriptions',
            'Status grouping (In Progress -> Pending -> Completed) and sorting by dueDate, priority, title, or createdAt',
            'Expandable desktop table rows and responsive mobile cards with explicit overdue date styling',
          ],
          screenshot: {
            id: 'tf-tasks-shot',
            src: '/assets/projects/taskflow/tasks.webp',
            thumbSrc: '/assets/projects/taskflow/tasks-thumb.webp',
            alt: 'TaskFlow tasks table with search input, status/priority filters, and overdue highlighting',
            caption: 'Tasks Explorer — Debounced search, status/priority filters, sorting, and overdue markers',
            width: 1600,
            height: 833,
          },
        },
        {
          id: 'calendar',
          eyebrow: 'Interactive Calendar',
          title: 'Monthly Deadline Grid & Day-Level Task Creation',
          description:
            'The Calendar & Schedule view maps both parent task deadlines and nested subtask due dates onto a clean monthly grid. Selecting any date opens a day inspector listing scheduled items and allows creating a new task pre-filled for that day.',
          highlights: [
            'Unified indexing of both parent tasks and subtask due dates across month boundaries',
            'Per-day task count badges with inline priority pills and Today quick jump',
            'Right-hand Day Inspector linked directly to quick scheduling and full task table navigation',
          ],
          screenshot: {
            id: 'tf-calendar-shot',
            src: '/assets/projects/taskflow/calendar.webp',
            thumbSrc: '/assets/projects/taskflow/calendar-thumb.webp',
            alt: 'TaskFlow monthly calendar view with daily task count badges and selected day inspector panel',
            caption: 'Calendar & Schedule — Monthly deadline distribution and day-level task inspector',
            width: 1600,
            height: 836,
          },
        },
        {
          id: 'notes',
          eyebrow: 'Notes & Scratchpad',
          title: 'Pinned Memos, Color Tags & Full-Content Reading Modals',
          description:
            'Personal notes sit alongside task execution in the same workspace. Users organize notes across five visual color themes (Indigo, Amber, Emerald, Rose, Sky), pin priority notes to the top, filter via search or color pills, and read or edit long content in spacious scrollable modals.',
          highlights: [
            'Dedicated Pinned Notes section sorted first via database pre-save sync hooks',
            'Ctrl/Cmd+K shortcut focuses the Notes search input and color filters immediately',
            'User-scoped localStorage cache fallback preserves fast rendering during repeat visits',
          ],
          screenshot: {
            id: 'tf-notes-shot',
            src: '/assets/projects/taskflow/notes.webp',
            thumbSrc: '/assets/projects/taskflow/notes-thumb.webp',
            alt: 'TaskFlow Notes & Scratchpad page with pinned notes section and color filter bar',
            caption: 'Notes & Scratchpad — Color categorization, pinned notes section, and keyboard-accessible search',
            width: 1600,
            height: 831,
          },
        },
        {
          id: 'auth',
          eyebrow: 'Authentication & Security',
          title: 'Email OTP Verification, Google OAuth 2.0 & JWT Session Guards',
          description:
            'Account onboarding verifies email ownership before creating permanent user records. Registration stores a pending 4-digit OTP hashed with bcryptjs (1-minute TTL, max 5 failed attempts) dispatched via Brevo, alongside Google Sign-In verified server-side with google-auth-library and SHA-256 hashed password reset links.',
          highlights: [
            'JWT Bearer middleware (protect) enforces user-scoped access across tasks, notes, and push subscriptions',
            'Express-validator sanitizes and validates registration, OTP, login, and reset payloads',
            'Axios interceptors attach JWT tokens automatically and clear cached session state on 401 responses',
          ],
          screenshot: {
            id: 'tf-auth-shot',
            src: '/assets/projects/taskflow/authentication.webp',
            thumbSrc: '/assets/projects/taskflow/authentication-thumb.webp',
            alt: 'TaskFlow split-screen authentication page with Google OAuth and email registration form',
            caption: 'Authentication — Google OAuth 2.0 integration paired with email OTP registration',
            width: 1600,
            height: 831,
          },
        },
        {
          id: 'notifications',
          eyebrow: 'Notifications & Reminders',
          title: 'Service Worker Web Push, VAPID Subscriptions & Scheduled Cron Checks',
          description:
            'TaskFlow pairs an interactive in-app notification panel with background browser Web Push delivery through /sw.js. In Settings, users subscribe devices with VAPID keys, trigger test alerts, manage registered browsers, and customize 7 per-category notification triggers.',
          highlights: [
            'Node Cron job runs every 15 minutes to scan upcoming (24h window) and overdue tasks and subtasks',
            'Deduplicates alert timestamps (reminderSentAt / overdueSentAt) and prunes expired 404/410 push endpoints',
            'Granular per-category preferences stored per user in MongoDB',
          ],
          screenshot: {
            id: 'tf-settings-shot',
            src: '/assets/projects/taskflow/settings.webp',
            thumbSrc: '/assets/projects/taskflow/settings-thumb.webp',
            alt: 'TaskFlow notification settings showing Web Push device management and 7 notification trigger toggles',
            caption: 'Settings — Multi-device Web Push subscriptions, test delivery, and trigger toggles',
            width: 1600,
            height: 830,
          },
        },
        {
          id: 'ux',
          fullWidth: true,
          eyebrow: 'User Experience & Theming',
          title: 'Adaptive Light/Dark Mode, Global Search & Responsive Layout',
          description:
            'Built for sustained daily use with route-based React.lazy code splitting, inline FOUC-prevention theme initialization, View Transitions circular ripple toggling (respecting prefers-reduced-motion), global Cmd/Ctrl+K search across tasks, notes, and deadlines, plus a responsive sidebar/drawer layout.',
          highlights: [
            'Light and dark themes persisted in localStorage with pre-render initialization in index.html',
            'Global command modal queries across tasks, notes, and calendar deadlines from the top bar',
            'Viewport-safe 100dvh modals, toast notifications, and skeleton loaders prevent layout jumps',
          ],
          screenshot: {
            id: 'tf-dark-shot',
            src: '/assets/projects/taskflow/dark-mode.webp',
            thumbSrc: '/assets/projects/taskflow/dark-mode-thumb.webp',
            alt: 'TaskFlow dashboard rendered in dark mode with high-contrast cards and mini calendar',
            caption: 'Dark Mode & Public UX — High-contrast dark theme across dashboard cards, agenda, and calendar',
            width: 1600,
            height: 831,
          },
        },
      ],
      architecture: {
        diagramVariant: 'taskflow',
        summary:
          'TaskFlow separates its React 18 SPA client from an Express REST API and MongoDB Atlas database, while keeping transactional email (Brevo), cron reminder scanning, and VAPID Web Push as focused supporting integrations.',
        components: [
          {
            name: 'React 18 SPA & Service Layer',
            description:
              'Lazy-loaded routes, AuthContext/ThemeContext providers, Service Worker (/sw.js), and Axios services with request deduplication, 60s TTL caching, and sessionStorage persistence.',
          },
          {
            name: 'Express API & Security Middleware',
            description:
              'Modular route groups (/api/auth, /api/tasks, /api/notes, /api/notifications) guarded by JWT Bearer verification, express-validator rules, CORS policy, and centralized error handling.',
          },
          {
            name: 'MongoDB Atlas & Mongoose Schemas',
            description:
              'Five indexed collections (User, Task with embedded subtaskSchema, Note with pin/color metadata, TTL Otp, and PushSubscription) enforcing per-user resource isolation.',
          },
          {
            name: 'Email, Cron & Web Push Integrations',
            description:
              'Brevo HTTPS Transactional API for OTP and password recovery emails, node-cron 15-minute deadline scanning, and web-push multi-device VAPID delivery.',
          },
        ],
      },
      categorizedTechStack: [
        {
          category: 'Frontend',
          items: [
            'React 18',
            'Vite',
            'Tailwind CSS',
            'React Router DOM',
            'Framer Motion',
            'Axios',
            'Lucide React',
            'React Hot Toast',
            'Google OAuth',
          ],
        },
        {
          category: 'Backend',
          items: [
            'Node.js (ESM)',
            'Express.js',
            'REST API',
            'Express Validator',
            'JWT',
            'bcryptjs',
          ],
        },
        {
          category: 'Database',
          items: ['MongoDB Atlas', 'Mongoose'],
        },
        {
          category: 'Email & Notifications',
          items: [
            'Brevo Transactional API',
            'Web Push',
            'VAPID',
            'Service Workers',
            'Node Cron',
          ],
        },
      ],
      engineeringHighlights: [
        {
          title: 'Clear Frontend & Backend Separation',
          summary:
            'Decouples the Vercel-hosted React SPA from the Render-hosted Express API, allowing independent builds, environment configuration, and clean API contracts.',
        },
        {
          title: 'Modular Routes, Controllers & Validators',
          summary:
            'Organizes auth, task, note, and notification concerns into separate route files, express-validator schemas, and controller handlers backed by centralized error middleware.',
        },
        {
          title: 'Authenticated Per-User Resource Isolation',
          summary:
            'Every protected query scopes records strictly to req.user._id across tasks, subtasks, notes, and registered push subscriptions.',
        },
        {
          title: 'Centralized Axios API & Caching Layer',
          summary:
            'Consolidates JWT header injection, 401 session cleanup, in-flight request deduplication, 60-second TTL caching, and sessionStorage snapshots in one service layer.',
        },
        {
          title: 'Debounced Search & MongoDB $facet Analytics',
          summary:
            'Pairs a 300ms frontend useDebounce hook with a single timezone-offset $facet aggregation pipeline to serve dashboard statistics efficiently.',
        },
        {
          title: 'Automated Cron Scheduling & Subscription Hygiene',
          summary:
            'Tracks reminderSentAt and overdueSentAt timestamps on both tasks and subtasks to prevent duplicate alerts and automatically removes stale 404/410 push endpoints.',
        },
      ],
      screenshots: [
        {
          id: 'taskflow-preview',
          src: '/assets/projects/taskflow/preview.webp',
          thumbSrc: '/assets/projects/taskflow/preview-thumb.webp',
          alt: 'TaskFlow Dashboard Light View',
          caption: 'Dashboard Overview — Summary KPIs, Today’s Tasks agenda, mini calendar, and Quick Notes',
          width: 1600,
          height: 836,
        },
        {
          id: 'taskflow-landing',
          src: '/assets/projects/taskflow/landing.webp',
          thumbSrc: '/assets/projects/taskflow/landing-thumb.webp',
          alt: 'TaskFlow Public Landing Page',
          caption: 'Landing Page — Product introduction and interactive workspace preview',
          width: 1600,
          height: 835,
        },
        {
          id: 'taskflow-tasks',
          src: '/assets/projects/taskflow/tasks.webp',
          thumbSrc: '/assets/projects/taskflow/tasks-thumb.webp',
          alt: 'TaskFlow Tasks Management Table',
          caption: 'Tasks & Subtasks — Debounced search, multi-filter toolbar, and status/priority tracking',
          width: 1600,
          height: 833,
        },
        {
          id: 'taskflow-calendar',
          src: '/assets/projects/taskflow/calendar.webp',
          thumbSrc: '/assets/projects/taskflow/calendar-thumb.webp',
          alt: 'TaskFlow Monthly Calendar',
          caption: 'Calendar & Schedule — Monthly deadline overview with day-level task inspector',
          width: 1600,
          height: 836,
        },
        {
          id: 'taskflow-notes',
          src: '/assets/projects/taskflow/notes.webp',
          thumbSrc: '/assets/projects/taskflow/notes-thumb.webp',
          alt: 'TaskFlow Notes & Scratchpad',
          caption: 'Notes & Scratchpad — Pinned memos, color tags, and ⌘K search bar',
          width: 1600,
          height: 831,
        },
        {
          id: 'taskflow-authentication',
          src: '/assets/projects/taskflow/authentication.webp',
          thumbSrc: '/assets/projects/taskflow/authentication-thumb.webp',
          alt: 'TaskFlow Sign Up and OAuth Flow',
          caption: 'Authentication — Split-screen signup with Google OAuth 2.0 and email OTP flow',
          width: 1600,
          height: 831,
        },
        {
          id: 'taskflow-settings',
          src: '/assets/projects/taskflow/settings.webp',
          thumbSrc: '/assets/projects/taskflow/settings-thumb.webp',
          alt: 'TaskFlow Settings and Web Push Controls',
          caption: 'Settings — Multi-device VAPID Web Push management and notification triggers',
          width: 1600,
          height: 830,
        },
        {
          id: 'taskflow-dark-mode',
          src: '/assets/projects/taskflow/dark-mode.webp',
          thumbSrc: '/assets/projects/taskflow/dark-mode-thumb.webp',
          alt: 'TaskFlow Dashboard Dark Mode',
          caption: 'Dark Theme — Persistent dark-mode surface styling across dashboard and calendar',
          width: 1600,
          height: 831,
        },
      ],
      results: {
        summary:
          'TaskFlow demonstrates end-to-end full-stack engineering across frontend state architecture, RESTful API design, MongoDB data modeling, multi-provider authentication, and background reminder delivery — bringing tasks, subtasks, scheduling, notes, and browser push notifications together inside one responsive workspace.',
        learnings: [
          'Structuring client-side caching, request deduplication, and debounced filters alongside MongoDB $facet aggregations keeps dashboard interactions responsive.',
          'Combining JWT route guards with hashed short-TTL OTP records, Google OAuth token verification, and SHA-256 reset tokens establishes reliable account security.',
          'Pairing Service Worker push subscriptions (/sw.js) with Cron deadline checks and automatic stale-endpoint cleanup enables dependable cross-device reminders.',
        ],
      },
    },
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

