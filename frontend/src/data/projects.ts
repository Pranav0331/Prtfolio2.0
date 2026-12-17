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
    id: 'portfolio-pro',
    name: 'Portfolio Pro',
    category: 'FinTech / Quantitative Finance / Full Stack Development',
    categorySlug: 'full-stack',
    description:
      'A multi-market financial analytics and simulated paper trading platform unifying Indian & global market visualization, leveraged virtual order execution, portfolio valuation, quantitative risk models, and algorithmic strategy evaluation.',
    detailedDescription:
      'Portfolio Pro brings Indian NSE/BSE equities and indices together with US stocks, forex pairs, and cryptocurrencies inside a decoupled Angular 22 and Spring Boot 3.4 workstation. All trading runs in an isolated paper-trading simulation engine with virtual cash balances and per-user concurrency locks, connected to parametric risk telemetry (1-Day 95% VaR, Beta, Maximum Drawdown, HHI) and rule-based technical signal evaluation.',
    problemSolved:
      'Retail financial tools often fragment regional and global market feeds across separate portals, omit institutional risk quantification such as Parametric VaR or concentration scoring, and expose learners to capital loss or concurrency bugs when practicing margin trading and rule-based automation.',
    keyFeatures: [
      'Dual-provider routing between Upstox API v2/v3 (NSE/BSE, Protobuf decoder) and Twelve Data (US Stocks, Forex, Crypto)',
      'TradingView Lightweight Charts (v5.2.1) with drawing tools and 34+ technical indicators (RSI, MACD, EMA, SMA, Bollinger Bands)',
      'Simulated Exness-style leveraged paper trading engine (1x–100x Intraday/Scalping, Spot Swing/Long Term, SL/TP, per-user mutex)',
      'Quantitative Risk Management calculating Parametric 1-Day 95% VaR, Annualized Volatility, Benchmark Beta, Max Drawdown, and HHI',
      'Rule-based Algorithmic Trading Studio evaluating EMA/RSI/MACD/BB confluence against historical candles with automated paper logs',
      'Categorized multi-asset Watchlists, Price Alerts, Flyway-migrated MySQL schema (V1–V10), JWT + Google OAuth 2.0, and Admin Governance',
    ],
    technologies: [
      'Angular 22.2',
      'TypeScript',
      'Lightweight Charts',
      'Spring Boot 3.4',
      'Java 21',
      'Spring Security',
      'MySQL 8',
      'Flyway',
      'Upstox API',
      'Twelve Data API',
    ],
    contribution:
      'Designed and implemented the dual-provider Spring Boot REST/WebSocket backend, Upstox Protobuf decoder, per-user locked paper trading engine, RiskManagementService risk models, AlgoTradingService rule evaluator, Flyway V1–V10 relational schema, Angular Signals SPA, and companion architectural research paper.',
    imageUrl: '/assets/projects/portfolio-pro/preview.webp',
    thumbnailUrl: '/assets/projects/portfolio-pro/preview-thumb.webp',
    fallbackGradient: 'from-slate-900 via-teal-900 to-emerald-800',
    iconName: 'activity',
    links: {
      github: 'https://github.com/Pranav0331/Portfolio_StockMarket',
      liveDemo: 'https://portfolio-stock-market.vercel.app/',
    },
    featured: true,
    status: 'Live',
    caseStudy: {
      accentColor: 'fintech',
      headline: 'Beyond tracking. Engineering financial intelligence.',
      subtitle:
        'A multi-market financial analytics and simulated trading workstation built with Angular 22, Spring Boot 3.4, and MySQL.',
      platform: 'Web Application (Vercel + Railway)',
      coreStackSummary: 'Angular 22 · Spring Boot 3.4 · MySQL · Upstox & Twelve Data',
      showHeroTechBadges: false,
      showGallerySection: false,
      sectionHeadings: {
        overview: 'Unifying multi-market data, paper execution, and risk telemetry.',
        problem: 'Why retail tracking workflows break down across separate tools.',
        solution: 'Hybrid provider routing, atomic paper accounting, and deterministic risk.',
        risk: 'Parametric Value at Risk, Beta, Drawdown & HHI.',
        architecture: 'Dual-provider Spring Boot gateway & reactive Angular canvas.',
        techStack: 'Verified runtimes, libraries, and external market APIs.',
        research: 'Unpublished research manuscript & model verification.',
        results: 'Engineering takeaways and next-phase roadmap.',
      },
      overview:
        'Portfolio Pro (repository: Portfolio_StockMarket) connects regional NSE/BSE equities and benchmark indices with US equities, foreign exchange pairs, and cryptocurrencies inside a single web workstation. Built around an Angular 22 Signals client and a Spring Boot 3.4 REST/WebSocket backend persisted in MySQL, every trade operates strictly inside a simulated virtual-cash environment—combining interactive TradingView canvas charting, margin accounting, portfolio allocation, quantitative risk analysis, and indicator-driven strategy evaluation.',
      overviewScreenshot: {
        id: 'portfolio-pro-preview',
        src: '/assets/projects/portfolio-pro/preview.webp',
        thumbSrc: '/assets/projects/portfolio-pro/preview-thumb.webp',
        alt: 'Portfolio Pro Main Telemetry Dashboard',
        caption:
          'Main Telemetry Dashboard — Net portfolio valuation, daily quote return, available simulated cash balance, active holdings, and recent paper executions.',
        width: 1600,
        height: 837,
      },
      problemStatement:
        'Retail investors and financial engineering learners typically juggle disconnected broker portals for regional exchanges versus global assets, rely on flat P&L tables that hide systematic market beta or portfolio concentration risk, and risk real capital—or fragile concurrency bugs—when experimenting with margin leverage and multi-indicator rules.',
      objectives: [
        'Route Indian NSE/BSE instruments (Upstox) and global Equities/Forex/Crypto symbols (Twelve Data) behind one symbol-agnostic API and 60s TTL cache.',
        'Render multi-timeframe OHLC candlesticks and overlay indicators on hardware-accelerated HTML5 2D canvas without Zone.js change-detection stalls.',
        'Enforce per-user synchronization mutexes and transactional ACID persistence across simulated Spot and 1x–100x Leveraged paper executions.',
        'Compute 1-Day Parametric 95% VaR, Annualized Volatility, Benchmark Beta, Maximum Drawdown, and HHI concentration directly from user holdings.',
      ],
      proposedSolution:
        'The backend isolates upstream provider complexity inside MarketDataService and UpstoxService—caching quotes and candles for 60 seconds in ConcurrentHashMap while Angular services apply RxJS shareReplay(1) request deduplication. TradingService synchronizes per-user balance, position, order, and ledger writes in MySQL, feeding live holdings to RiskManagementService and AlgoTradingService.',
      featureShowcase: [
        {
          id: 'market-intelligence',
          sectionId: 'market-intelligence',
          navLabel: 'Market Intelligence',
          eyebrow: 'Market Intelligence & Technical Analysis',
          title: 'Dual-market charting across NSE/BSE indices and global equities.',
          description:
            'MarketDataService inspects incoming symbols and transparently routes Indian instruments (NIFTY 50, SENSEX, RELIANCE, TCS) to Upstox API v2/v3 while directing global tickers (AAPL, GOOGL, EUR/USD, BTC/USD) to Twelve Data. Quotes and candles use a 60-second backend cache alongside RxJS deduplication to stay within upstream rate limits, with explicit DATA_UNAVAILABLE telemetry when Upstox OAuth tokens expire at 03:30 AM IST or Twelve Data WS streaming is unavailable.',
          highlights: [
            'TradingView Lightweight Charts (v5.2.1) with Candlestick, Line, Area views across 1m to ALL timeframes',
            'Interactive chart drawing toolbar (trendlines, horizontal/vertical rays, rectangles, annotations, measurements)',
            '34+ computed overlays & oscillators including RSI(14), MACD(12, 26, 9), EMA, SMA, Bollinger Bands, Supertrend, Ichimoku, and VWAP',
            'Explicit status separation between REST cached quotes, Upstox Protobuf V3 WebSocket frames, and provider unavailable states',
          ],
          screenshot: {
            id: 'portfolio-pro-indian-market',
            src: '/assets/projects/portfolio-pro/indian-market.webp',
            thumbSrc: '/assets/projects/portfolio-pro/indian-market-thumb.webp',
            alt: 'Portfolio Pro Indian Market Terminal for NIFTY 50',
            caption:
              'Indian Market Terminal — NIFTY 50 live chart powered by Upstox REST/V3 integration with categorized Indices and NSE/BSE Watchlist.',
            width: 1600,
            height: 836,
          },
          secondaryScreenshot: {
            id: 'portfolio-pro-technical-analysis',
            src: '/assets/projects/portfolio-pro/technical-analysis.webp',
            thumbSrc: '/assets/projects/portfolio-pro/technical-analysis-thumb.webp',
            alt: 'Portfolio Pro Technical Analysis Workspace on RELIANCE',
            caption:
              'Technical Analysis View — RELIANCE NSE displaying synchronized EMA (20/50), SMA (20/50), MACD (12, 26, 9), and RSI (14) sub-chart.',
            width: 1600,
            height: 834,
          },
        },
        {
          id: 'trading-engine',
          sectionId: 'trading',
          navLabel: 'Trading',
          eyebrow: 'Virtual Paper Trading Engine',
          title: 'Simulated leveraged execution with per-user concurrency safety.',
          description:
            'Every order executes strictly against simulated virtual capital (starting default: $10,000, with top-up and balance reset controls). Real broker execution is purposefully disabled. TradingService validates required margin against real fetched market prices, supports Spot (Swing / Long Term at 1x) alongside Leveraged Margin (Scalping / Intraday from 1x up to 100x), and enforces Stop-Loss and Take-Profit boundaries on both LONG and SHORT positions.',
          highlights: [
            'Exness-style order ticket with Bid/Ask spread preview, Market & Pending Limit modes, and configurable lot sizing',
            'Per-user mutex locking (synchronized(getUserLock(userId))) inside @Transactional boundaries preventing margin race conditions',
            'Live floating P&L, Margin Used, Free Margin, Margin Level %, and one-click Partial or Full position closure',
            'Immutable Trade Ledger & Cashflow history recording executed fills, realized P&L, and simulated funding events',
          ],
          screenshot: {
            id: 'portfolio-pro-paper-trading',
            src: '/assets/projects/portfolio-pro/paper-trading.webp',
            thumbSrc: '/assets/projects/portfolio-pro/paper-trading-thumb.webp',
            alt: 'Portfolio Pro Simulated Leveraged Paper Trading Terminal',
            caption:
              'Simulated Paper Trading Terminal — AAPL chart paired with multi-leverage ticket (1:1 to 1:100), SL/TP bounds, and open position ledger.',
            width: 1600,
            height: 833,
          },
          secondaryScreenshot: {
            id: 'portfolio-pro-transactions',
            src: '/assets/projects/portfolio-pro/transactions.webp',
            thumbSrc: '/assets/projects/portfolio-pro/transactions-thumb.webp',
            alt: 'Portfolio Pro Paper Trading Account Ledger',
            caption:
              'Paper Trading Account Ledger — Audited cashflow overview tracking deposits, free balance, realized trades, and unrealized equity.',
            width: 1600,
            height: 834,
          },
        },
        {
          id: 'portfolio-analytics',
          sectionId: 'portfolio-analytics',
          navLabel: 'Portfolio Analytics',
          eyebrow: 'Portfolio Management & Exposure',
          title: 'Continuous valuation, allocation weights, and P&L breakdown.',
          description:
            'PortfolioService aggregates spot holdings alongside free virtual cash to calculate Total Portfolio Value, equity-to-cash exposure weights, cost basis per symbol, and per-holding unrealized returns using live or 60s-cached market quotes.',
          highlights: [
            'Unified cash + active equity asset allocation bar displaying weight percentages across heterogeneous assets',
            'Real-time mark-to-market position valuation reconciling weighted average buy price against current quote',
            'Direct drill-down actions jumping from any holding straight into the paper execution terminal',
          ],
          screenshot: {
            id: 'portfolio-pro-portfolio',
            src: '/assets/projects/portfolio-pro/portfolio.webp',
            thumbSrc: '/assets/projects/portfolio-pro/portfolio-thumb.webp',
            alt: 'Portfolio Pro Portfolio Overview and Asset Allocation',
            caption:
              'Portfolio Overview — Cash vs asset allocation weights, total invested capital, unrealized P&L, and holdings breakdown.',
            width: 1600,
            height: 836,
          },
        },
        {
          id: 'algorithmic-trading',
          sectionId: 'algorithmic-trading',
          navLabel: 'Algorithmic Trading',
          eyebrow: 'Rule-Based Strategy Studio',
          title: 'Multi-indicator signal confluence with simulated risk bounds.',
          description:
            'AlgoTradingService evaluates configurable strategies across 80 historical candlesticks—combining Fast/Slow EMA crossovers, RSI overbought/oversold thresholds, MACD histogram polarity, and Bollinger Band tests into a diagnostic BUY, SELL, or WAIT confluence score (up to 95%) before optionally dispatching simulated paper orders under strict stop-loss, take-profit, and max-position caps.',
          highlights: [
            'Configurable multi-condition filters: EMA Cross, RSI(14), MACD Histogram, and Bollinger Bands (StdDev)',
            'Ad-hoc dry-run evaluation endpoint (POST /api/algo/evaluate) before persisting strategies',
            'Safety guardrails: explicit Paper Trading Only lock, repeated-signal suppression, and max concurrent position limits',
            'Limitation note: evaluates rules on current/historical candle windows and live Win Rate / Profit Factor stats rather than multi-year chronological backtesting',
          ],
          screenshot: {
            id: 'portfolio-pro-algo-strategy',
            src: '/assets/projects/portfolio-pro/algo-strategy.webp',
            thumbSrc: '/assets/projects/portfolio-pro/algo-strategy-thumb.webp',
            alt: 'Portfolio Pro AI Algo Trading Studio',
            caption:
              'Algo Trading Studio — Indicator confluence builder, diagnostic confidence output (BUY 85%), and Paper Trading Only execution controls.',
            width: 1600,
            height: 834,
          },
        },
      ],
      quantitativeRisk: {
        eyebrow: 'Quantitative Risk Management',
        headline: 'From raw holdings to parametric VaR, Beta, MDD & HHI.',
        summary:
          'RiskManagementService aligns 100-day historical daily candle series across every active holding to build a weighted portfolio equity index, deriving Value at Risk, volatility, benchmark sensitivity, drawdown severity, and concentration exposure directly inside the Java backend.',
        disclaimer:
          'Risk telemetry notice: Implemented parametric VaR and benchmark Beta models assume normally distributed daily returns and historical variance stability across virtual paper holdings. Outputs represent analytical metrics for simulation education—not predictive guarantees or financial advice.',
        metrics: [
          {
            id: 'var-95',
            name: 'Parametric Value at Risk (1-Day, 95%)',
            expression: 'VaR₉₅% = V_equity × (Z₀.₉₅ × σ_daily)',
            variables: 'Z₀.₉₅ = 1.644853 · σ_daily = σ_ann / (√252 × 100)',
            explanation:
              'Estimates maximum expected 1-day downside loss at a 95% single-tailed confidence interval from observed sample standard deviation of portfolio daily returns.',
            implementationStatus: 'Implemented in Backend',
          },
          {
            id: 'beta',
            name: 'Systematic Benchmark Beta (βₚ)',
            prefix: 'βₚ =',
            numerator: 'Cov(R_p, R_b)',
            denominator: 'Var(R_b)',
            variables: 'Benchmark R_b = NIFTY 50 (NSE/BSE/INR) or SPY (Global), min 5 aligned days',
            explanation:
              'Measures portfolio sensitivity relative to the selected regional equity benchmark using covariance over benchmark variance.',
            implementationStatus: 'Implemented in Backend',
          },
          {
            id: 'mdd',
            name: 'Maximum Drawdown (MDD) & Rolling Vol',
            prefix: 'MDD =',
            numerator: 'Peak_t − V_t',
            denominator: 'Peak_t',
            variables: 'Evaluated peak-to-trough × 100% across weighted index + 15-day rolling σ_ann',
            explanation:
              'Tracks the largest historical percentage drop from peak valuation across active holdings alongside a 15-day rolling volatility time series.',
            implementationStatus: 'Implemented in Backend',
          },
          {
            id: 'hhi',
            name: 'Herfindahl-Hirschman Index (HHI) & N_eff',
            expression: 'HHI = ∑(w_%,i)²  ·  N_eff = 1 / ∑(w_i)²',
            variables: '<1500 Well Diversified · 1500–2500 Moderate · >2500 Highly Concentrated',
            explanation:
              'Quantifies single-asset and top-3 concentration exposure alongside the effective number of independent bets in the portfolio.',
            implementationStatus: 'Implemented in Backend',
          },
        ],
        screenshot: {
          id: 'portfolio-pro-risk-analytics',
          src: '/assets/projects/portfolio-pro/risk-analytics.webp',
          thumbSrc: '/assets/projects/portfolio-pro/risk-analytics-thumb.webp',
          alt: 'Portfolio Pro Quantitative Risk Management Dashboard',
          caption:
            'Risk Management Dashboard — Live calculations for 1-Day 95% VaR, Annualized Volatility, Maximum Drawdown, HHI concentration score, and NIFTY 50 Beta.',
          width: 1600,
          height: 836,
        },
      },
      additionalCapabilities: [
        {
          title: 'Global Market Feed & Resilience Handling',
          summary:
            'Integrates Twelve Data quotes, fundamentals, and candles for US stocks, Forex, and Crypto with clear timeout/unavailable UI recovery banners.',
          screenshot: {
            id: 'portfolio-pro-global-market',
            src: '/assets/projects/portfolio-pro/global-market.webp',
            thumbSrc: '/assets/projects/portfolio-pro/global-market-thumb.webp',
            alt: 'Portfolio Pro Global Market Terminal',
            width: 1600,
            height: 839,
          },
        },
        {
          title: 'Categorized Watchlists & Price Alerts',
          summary:
            'Persistent watchlist reordering across Indices, Stocks, Forex, and Crypto paired with conditional target-price alerts evaluated against real quotes.',
          screenshot: {
            id: 'portfolio-pro-watchlist-alerts',
            src: '/assets/projects/portfolio-pro/watchlist-alerts.webp',
            thumbSrc: '/assets/projects/portfolio-pro/watchlist-alerts-thumb.webp',
            alt: 'Portfolio Pro Categorized Market Watchlist',
            width: 1600,
            height: 833,
          },
        },
        {
          title: 'Admin Governance & RBAC Audit Console',
          summary:
            'Protected by @PreAuthorize("hasRole(\'ADMIN\')") with JWT & Google OAuth 2.0 authentication, user account governance, and system-wide order audits.',
          screenshot: {
            id: 'portfolio-pro-admin-dashboard',
            src: '/assets/projects/portfolio-pro/admin-dashboard.webp',
            thumbSrc: '/assets/projects/portfolio-pro/admin-dashboard-thumb.webp',
            alt: 'Portfolio Pro Role-Based Admin Governance Console',
            width: 1600,
            height: 830,
          },
        },
      ],
      architecture: {
        summary:
          'A decoupled client-server architecture separating reactive TradingView canvas rendering in Angular from Spring Boot domain services, per-user execution synchronization, dual external market providers, and Flyway-versioned MySQL persistence.',
        diagramVariant: 'portfolio-pro',
        components: [
          {
            name: 'Dual-Provider Routing & TTL Cache',
            description:
              'MarketDataService inspects instrument patterns to dispatch NSE/BSE requests to Upstox API v2/v3 and global symbols to Twelve Data, buffering responses for 60 seconds in ConcurrentHashMap.',
          },
          {
            name: 'Concurrency-Safe Execution Pipeline',
            description:
              'TradingService acquires a per-user lock inside @Transactional service methods so parallel buy, sell, or algorithmic order triggers cannot double-spend virtual margin balances.',
          },
          {
            name: 'Stateless JWT & Federated Google OAuth 2.0',
            description:
              'Spring Security 6 combines BCrypt credential auth, JJWT (0.12.6) bearer tokens, cookie-tracked Google OAuth2 redirects, and X-Forwarded-* proxy awareness.',
          },
          {
            name: 'Flyway Schema Migrations (V1–V10)',
            description:
              'Incremental SQL migrations manage users, stocks, positions, orders, holdings, transactions, algo_strategies, algo_trade_logs, watchlist, alerts, and upstox_sessions with Hibernate validate mode.',
          },
        ],
      },
      categorizedTechStack: [
        {
          category: 'Frontend (Angular)',
          items: [
            'Angular 22.2 (Signals)',
            'TypeScript ~6.0.2',
            'RxJS ~7.8.0 (shareReplay)',
            'TradingView Lightweight Charts 5.2.1',
            'Custom CSS3 Design System',
            'Vitest 5.0.0 & jsdom',
          ],
        },
        {
          category: 'Backend (Spring Boot)',
          items: [
            'Java 21 LTS & Spring Boot 3.4.3',
            'Spring Security 6 & OAuth2 Client',
            'JJWT 0.12.6 (HMAC JWT)',
            'Spring WebSocket (/ws/market-feed)',
            'Google Protobuf Java 3.25.5',
            'Jakarta Bean Validation',
          ],
        },
        {
          category: 'Database & Schema',
          items: [
            'MySQL 8.0+ (Production)',
            'Spring Data JPA / Hibernate',
            'Flyway Core & MySQL (V1–V10)',
            'HikariCP Connection Pooling',
            'H2 In-Memory DB (Test Suite)',
          ],
        },
        {
          category: 'APIs & Deployment',
          items: [
            'Upstox API v2 & WebSocket V3',
            'Twelve Data REST API',
            'Google Identity OAuth 2.0',
            'Vercel (Angular SPA)',
            'Railway (Spring Boot Docker/JAR)',
          ],
        },
      ],
      researchPaper: {
        title:
          'PortfolioPro: A Real-Time Web-Based Equity Portfolio Analytics and Market Tracking Architecture',
        authors: ['Pranav Mathur'],
        affiliation:
          'Department of Electrical and Computer Engineering, ABES Engineering College, Ghaziabad, India',
        status: 'Unpublished Research Paper',
        pdfUrl: '/assets/projects/portfolio-pro/research/PortfolioPro_Research_Paper.pdf',
        downloadFileName: 'PortfolioPro_Research_Paper.pdf',
        pdfSizeLabel: '1.29 MB',
        pageCount: 5,
        abstract:
          'Presents the full-stack architecture of PortfolioPro across Angular 22 and Spring Boot 3.4, introducing a Dual-Provider Hybrid Routing Engine (Upstox v2/v3 Protobuf binary feeds + Twelve Data), RxJS deduplication with 60s TTL caching, fine-grained Angular Signals for HTML5 Canvas updates, per-user concurrency-locked margin accounting in MySQL, quantitative risk modeling (VaR 95%, Beta, MDD, HHI), and rule-based technical strategy evaluation.',
        problemOverview:
          'Most academic and open-source stock trackers rely on single-provider REST polling that exhausts API quotas and introduces multi-second UI lag, suffer DOM diffing frame drops during live ticks, and omit institutional risk models or concurrency-safe margin accounting.',
        objectives: [
          'Unify heterogeneous regional (NSE/BSE) and global market protocols behind a single REST and WebSocket gateway.',
          'Reduce upstream API pressure and HTTP 429 failures via multi-tier 60s TTL caching and RxJS shareReplay(1) deduplication.',
          'Deliver hardware-accelerated HTML5 2D Canvas charting updated via dependency-tracked Angular Signals.',
          'Embed deterministic portfolio risk equations and mutex-guarded simulated order accounting directly on the server.',
        ],
        methodology: [
          'Dual-Provider Hybrid Routing: MarketDataService resolves Indian tickers against curated NSE/BSE mappings into Upstox v2/v3 (decoding Protobuf binary ticks via UpstoxProtobufDecoder) and routes US equities, Forex, and Crypto to Twelve Data.',
          'Multi-Tier Caching & Heartbeat Recovery: Client RxJS shareReplay(1) pairs with a backend ConcurrentHashMap 60s TTL cache, plus 20s WebSocket ping heartbeats with capped exponential backoff (2s–30s).',
          'Concurrency-Safe Paper Execution: TradingService acquires synchronized(getUserLock(userId)) inside @Transactional boundaries to isolate margin balance, position, order, and ledger writes.',
          'Risk & Signal Evaluation: RiskManagementService computes daily portfolio index returns, parametric 95% VaR, covariance-to-variance Beta, drawdown series, and HHI; AlgoTradingService evaluates EMA, Wilder RSI, MACD, and Bollinger Bands.',
        ],
        equations: [
          {
            label: 'Eq. (1–2) Valuation & Unrealized P&L',
            expression: 'V_portfolio = C_balance + ∑(Q_i × P_current,i)  ·  UPnL_i = Q_i(P_curr,i − P_avg,i)',
            variables: 'C_balance: free virtual cash · Q_i: holding units',
            context:
              'Reconciles mark-to-market equity valuation with virtual cash reserves across open spots and realized closes.',
          },
          {
            label: 'Eq. (3) Annualized Vol & Parametric VaR 95%',
            expression: 'σ_ann = σ_daily · √252 × 100  ·  VaR₉₅% = Z₀.₉₅ · σ_daily · V_equity',
            variables: 'Z₀.₉₅ ≈ 1.6449 (1.644853 in RiskManagementService)',
            context:
              'Normal-quantile single-day downside bound derived from aligned 100-day historical portfolio index returns.',
          },
          {
            label: 'Eq. (4) Systematic Beta & Concentration (HHI)',
            prefix: 'βₚ =',
            numerator: 'Cov(R_p, R_b)',
            denominator: 'Var(R_b)',
            variables: 'HHI = ∑(w_%,i)²  ·  N_eff = 1 / ∑(w_i)²',
            context:
              'Measures benchmark co-movement against NIFTY 50 or SPY alongside inverse-Herfindahl effective asset count.',
          },
        ],
        findings: [
          'Documented Paper Table II & Fig. 6 architecture comparison reports: deduplicating 10 concurrent calls down to 1 via RxJS shareReplay(1), reducing warm quote latency from 480 ms (uncached fetch) to 18 ms (60s TTL cache), and trimming tick payloads from 1.4 KB JSON to 0.18 KB binary Protobuf.',
          'Codebase inspection confirms per-user mutex locking prevents concurrent virtual margin race conditions across simultaneous order and algo execution paths.',
          'Runtime risk calculation reliably falls back to weighted holding volatility or marks benchmark Beta unavailable when fewer than 5 aligned daily observations exist.',
        ],
        limitations: [
          'Upstox SEBI token expiry (~03:30 AM IST daily) requires manual OAuth re-authentication; Twelve Data WebSocket streaming is unsupported under the free tier, falling back to REST quotes and explicit DATA_UNAVAILABLE frames.',
          'Paper Future Scope (not yet implemented): deep learning volatility forecasting (LSTM and Temporal Fusion Transformers), automated Markowitz mean-variance rebalancing, and live multi-broker order routing.',
        ],
        implementationMapping: [
          {
            concept: 'Hybrid NSE/Global Routing & 60s TTL Cache',
            status: 'Implemented in Codebase',
            details:
              'MarketDataService.java implements ConcurrentHashMap 60s TTL caching and delegates NSE/BSE symbols to UpstoxService; Angular services apply RxJS deduplication.',
          },
          {
            concept: 'Protobuf V3 Binary Market Stream Decoder',
            status: 'Implemented in Codebase',
            details:
              'UpstoxProtobufDecoder + UpstoxWebSocketFeeder (com.google.protobuf:protobuf-java:3.25.5) deserialize live V3 feeds when Upstox OAuth is active; Twelve Data WS is REST-backed on the current plan.',
          },
          {
            concept: 'Per-User Mutex + @Transactional Margin Ledger',
            status: 'Implemented in Codebase',
            details:
              'TradingService.java enforces synchronized(getUserLock(userId)) over MySQL ACID writes for positions (1x–100x leverage), orders, holdings, and transactions.',
          },
          {
            concept: 'Parametric VaR 95%, Beta, MDD & HHI Engine',
            status: 'Implemented in Codebase',
            details:
              'RiskManagementService.java computes every formula shown above directly from live portfolio holdings and up to 100 daily historical candles.',
          },
          {
            concept: 'LSTM / TFT Forecasting & Markowitz Rebalancing',
            status: 'Future / Theoretical Scope',
            details:
              'Proposed in Section V of the unpublished manuscript as next-phase enhancements; current release focuses on deterministic technical indicators and rule evaluation.',
          },
        ],
      },
      screenshots: [
        {
          id: 'portfolio-pro-preview',
          src: '/assets/projects/portfolio-pro/preview.webp',
          thumbSrc: '/assets/projects/portfolio-pro/preview-thumb.webp',
          alt: 'Portfolio Pro Telemetry Dashboard',
          caption: 'Main Telemetry Dashboard — Valuation, daily return, available virtual cash, holdings, and recent executions.',
          width: 1600,
          height: 837,
        },
        {
          id: 'portfolio-pro-indian-market',
          src: '/assets/projects/portfolio-pro/indian-market.webp',
          thumbSrc: '/assets/projects/portfolio-pro/indian-market-thumb.webp',
          alt: 'Indian Market Terminal NIFTY 50',
          caption: 'Indian Market Terminal — NIFTY 50 TradingView chart and multi-category watchlist via Upstox integration.',
          width: 1600,
          height: 836,
        },
        {
          id: 'portfolio-pro-technical-analysis',
          src: '/assets/projects/portfolio-pro/technical-analysis.webp',
          thumbSrc: '/assets/projects/portfolio-pro/technical-analysis-thumb.webp',
          alt: 'Technical Analysis Suite RELIANCE',
          caption: 'Technical Analysis — RELIANCE NSE with synchronized EMA (20/50), SMA (20/50), MACD, and RSI (14) panes.',
          width: 1600,
          height: 834,
        },
        {
          id: 'portfolio-pro-global-market',
          src: '/assets/projects/portfolio-pro/global-market.webp',
          thumbSrc: '/assets/projects/portfolio-pro/global-market-thumb.webp',
          alt: 'Global Market Terminal GOOGL',
          caption: 'Global Market Terminal — GOOGL US equity candlestick & volume histogram backed by Twelve Data.',
          width: 1600,
          height: 839,
        },
        {
          id: 'portfolio-pro-paper-trading',
          src: '/assets/projects/portfolio-pro/paper-trading.webp',
          thumbSrc: '/assets/projects/portfolio-pro/paper-trading-thumb.webp',
          alt: 'Simulated Leveraged Paper Trading Terminal',
          caption: 'Leveraged Paper Trading Terminal — 1x–100x simulated margin ticket, SL/TP bounds, and open position management.',
          width: 1600,
          height: 833,
        },
        {
          id: 'portfolio-pro-portfolio',
          src: '/assets/projects/portfolio-pro/portfolio.webp',
          thumbSrc: '/assets/projects/portfolio-pro/portfolio-thumb.webp',
          alt: 'Portfolio Overview and Allocation',
          caption: 'Portfolio Analytics — Cash/equity exposure weights, total invested capital, and unrealized P&L breakdown.',
          width: 1600,
          height: 836,
        },
        {
          id: 'portfolio-pro-risk-analytics',
          src: '/assets/projects/portfolio-pro/risk-analytics.webp',
          thumbSrc: '/assets/projects/portfolio-pro/risk-analytics-thumb.webp',
          alt: 'Quantitative Risk Management Dashboard',
          caption: 'Quantitative Risk Dashboard — Parametric 1-Day 95% VaR, Annualized Volatility, Max Drawdown, HHI, and Beta.',
          width: 1600,
          height: 836,
        },
        {
          id: 'portfolio-pro-algo-strategy',
          src: '/assets/projects/portfolio-pro/algo-strategy.webp',
          thumbSrc: '/assets/projects/portfolio-pro/algo-strategy-thumb.webp',
          alt: 'AI Algo Trading Studio',
          caption: 'Algo Trading Studio — Multi-indicator rule builder, BUY/SELL/WAIT confidence score, and simulated execution controls.',
          width: 1600,
          height: 834,
        },
        {
          id: 'portfolio-pro-transactions',
          src: '/assets/projects/portfolio-pro/transactions.webp',
          thumbSrc: '/assets/projects/portfolio-pro/transactions-thumb.webp',
          alt: 'Paper Trading Account Ledger',
          caption: 'Paper Trading Account Ledger — Cash deposits, balance resets, realized profit/loss, and chronological ledger.',
          width: 1600,
          height: 834,
        },
        {
          id: 'portfolio-pro-watchlist-alerts',
          src: '/assets/projects/portfolio-pro/watchlist-alerts.webp',
          thumbSrc: '/assets/projects/portfolio-pro/watchlist-alerts-thumb.webp',
          alt: 'Categorized Watchlist and Owned Asset Tracking',
          caption: 'Market Watchlist — Categorized Equities and Cryptocurrencies with owned position P&L indicators.',
          width: 1600,
          height: 833,
        },
        {
          id: 'portfolio-pro-admin-dashboard',
          src: '/assets/projects/portfolio-pro/admin-dashboard.webp',
          thumbSrc: '/assets/projects/portfolio-pro/admin-dashboard-thumb.webp',
          alt: 'Admin Governance Dashboard',
          caption: 'Admin Console — Role-based user governance, auth providers (GOOGLE / LOCAL), and platform trade oversight.',
          width: 1600,
          height: 830,
        },
      ],
      results: {
        summary:
          'Portfolio Pro demonstrates end-to-end financial systems engineering across two distinct ecosystems—pairing Angular 22 Signals and TradingView HTML5 Canvas charts with a Spring Boot 3.4 & MySQL backend that enforces concurrency-safe virtual trading, dual-provider caching, and quantitative portfolio risk analysis.',
        learnings: [
          'Combining symbol-prefix/index routing with 60s server ConcurrentHashMap caching and client RxJS shareReplay(1) prevents upstream rate-limit exhaustion while keeping explicit DATA_UNAVAILABLE visibility.',
          'Synchronizing execution mutations per user inside ACID database transactions ensures leveraged position opens, partial closes, and ledger accounting remain deterministic under rapid triggers.',
          'Grounding quantitative risk telemetry (VaR 95%, Beta, MDD, HHI) in aligned historical candles cleanly separates verifiable simulation math from predictive claims or future ML research directions.',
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

