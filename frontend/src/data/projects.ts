import type { Project } from '../types/project.types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'sentiment-analysis',
    name: 'eConsult AI',
    category: 'Artificial Intelligence / NLP / Data Visualization / GovTech',
    categorySlug: 'ai-ml',
    description:
      'Sentiment Analysis for eConsultation Feedback — an interactive Smart India Hackathon 2025 frontend prototype combining keyword-based sentiment classification, frequency word clouds, structured summary views, and client-side live feedback monitoring.',
    detailedDescription:
      'Developed as a Smart India Hackathon 2025 frontend prototype (Team: AI Governance Solutions · Problem Statement ID: SIH2025_AI_001), eConsult AI demonstrates how public consultation feedback can be organized, classified, and visualized in one browser workspace. All current runtime behavior—batch lexicon classification, stop-word frequency filtering, predefined summary mockups, sample CSV previews, and live debounced comment monitoring—executes client-side in React and TypeScript with Recharts and shadcn/ui, without a connected backend, database, or external ML/LLM service.',
    problemSolved:
      'Public eConsultation portals receive high volumes of unstructured citizen comments on draft legislation and civic initiatives. Reviewing lengthy feedback manually makes it difficult to gauge overall positive, negative, and neutral balance, spot recurring policy themes, or distill actionable takeaways consistently across large batches.',
    keyFeatures: [
      'Batch sentiment classification via positive/negative keyword matching with donut and bar charts',
      'Word Cloud Generator using normalization, 43 stop-word filtering, and ranked top-10 frequency terms',
      'AI Summary prototype UI displaying Executive Overview, Positive Highlights, Improvements, and Critical Issues',
      'Live Comments Analysis with 500ms debounced typing detection, -3 negative phrases, and cumulative trend lines',
    ],
    technologies: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'shadcn/ui',
      'Recharts',
      'Framer Motion',
    ],
    contribution:
      'Designed and built the responsive React + TypeScript prototype across six stateful views, client-side keyword/phrase scoring utilities, Recharts visualizations, and Vercel deployment.',
    imageUrl: '/assets/projects/sentiment-analysis/preview.webp',
    thumbnailUrl: '/assets/projects/sentiment-analysis/preview-thumb.webp',
    fallbackGradient: 'from-blue-600 via-indigo-600 to-cyan-500',
    iconName: 'sparkles',
    links: {
      liveDemo: 'https://sentiment-analysis--sih.vercel.app/',
      github: 'https://github.com/Pranav0331/Sentiment-Analysis',
    },
    featured: true,
    status: 'Prototype',
    date: '2025',
    caseStudy: {
      accentColor: 'indigo',
      headline: 'Turning public feedback into meaningful insights.',
      subtitle:
        'Sentiment Analysis for eConsultation Feedback · Smart India Hackathon 2025 Frontend Prototype',
      platform: 'Frontend Prototype (Browser / Vercel)',
      coreStackSummary: 'React 18 · TypeScript · Recharts · Tailwind CSS · shadcn/ui',
      overview:
        'eConsult AI is a browser-based interactive prototype exploring how public eConsultation feedback can be reviewed through four interconnected analytical modules: Sentiment Analysis, Word Cloud Generator, AI Summary, and Live Analysis. Built using React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui primitives, Recharts, and Framer Motion for Smart India Hackathon 2025, the application models an accessible decision-support interface while keeping every computation deterministic and client-side.',
      overviewScreenshot: {
        id: 'econsult-landing',
        src: '/assets/projects/sentiment-analysis/landing.webp',
        thumbSrc: '/assets/projects/sentiment-analysis/landing-thumb.webp',
        alt: 'eConsult AI landing page introducing Smart India Hackathon 2025 sentiment analysis modules',
        caption:
          'Home view — Smart India Hackathon 2025 hero and direct navigation cards across Sentiment Analysis, Word Cloud, AI Summary, and Live Analysis.',
        width: 1600,
        height: 834,
      },
      problemStatement:
        'Consultation portals gather free-form citizen text covering varied policy clauses, service complaints, and constructive suggestions. Manual triage across unstructured comments is slow and inconsistent—often failing to capture shifting sentiment trends, frequently repeated concerns, negative phrasing, or a structured executive overview across positive, negative, and neutral submissions.',
      problemScreenshot: {
        id: 'econsult-about',
        src: '/assets/projects/sentiment-analysis/about.webp',
        thumbSrc: '/assets/projects/sentiment-analysis/about-thumb.webp',
        alt: 'eConsult AI About page showing the Problem Statement, Proposed Solution, and 4-step workflow',
        caption:
          'About & Problem Context — Documenting public consultation challenges alongside the 4-stage analytical pipeline (Data Collection, AI Processing, Insights Generation, Decision Support).',
        width: 1600,
        height: 1251,
      },
      objectives: [
        'Organize unstructured citizen comments into Positive, Negative, and Neutral distributions',
        'Surface recurring consultation keywords through normalization, stop-word removal, and frequency ranking',
        'Demonstrate a structured executive summary layout separating strengths, improvements, and critical blockers',
        'Provide immediate visual feedback on typed input via debounced client-side classification and trend charts',
        'Communicate the Smart India Hackathon 2025 GovTech workflow clearly before connecting backend ML/NLP services',
      ],
      proposedSolution:
        'eConsult AI demonstrates how multi-angle feedback analysis fits inside a single unified workspace rather than isolated spreadsheets and text documents. The browser prototype implements genuine client-side lexicon scoring, punctuation-stripped frequency counting, 500ms debounced phrase matching, and interactive Recharts dashboards, while clearly isolating simulated demonstration steps—the sample CSV file loader and predefined AI summary mockup—until an external NLP backend is wired in.',
      solutionWorkflowSteps: [
        {
          label: 'Feedback Input',
          detail: 'Newline-delimited manual text, live typed input, and pre-populated sample consultation passages across pages.',
          status: 'Implemented',
        },
        {
          label: 'Text Processing',
          detail: 'Lowercasing, regex punctuation removal, whitespace splitting, length filtering (>2 chars), and 43 stop-word removal.',
          status: 'Implemented',
        },
        {
          label: 'Sentiment Rules',
          detail: 'Batch positive/negative word matching plus live -3 multi-word negative phrase prioritization with heuristic scores.',
          status: 'Implemented',
        },
        {
          label: 'Keyword Extraction',
          detail: 'Frequency map sorting up to 50 terms and sizing the top 10 keywords linearly from 12px to 48px.',
          status: 'Implemented',
        },
        {
          label: 'Summary View',
          detail: 'Displays predefined Executive Summary, Positive Highlights, Improvements, and Critical Issues cards after a 2s delay.',
          status: 'Prototype Mock',
        },
        {
          label: 'CSV Batch Loader',
          detail: 'Accepts a .csv selection (train.csv demo) and populates 5 sample citizen comments instead of parsing uploaded CSV rows.',
          status: 'Prototype Mock',
        },
      ],
      sectionHeadings: {
        overview: 'Turning raw eConsultation comments into structured views.',
        problem: 'Manual triage breaks down on unstructured civic feedback.',
        solution: 'From unstructured comments to understandable insights.',
        architecture: 'Frontend-only React SPA architecture.',
        techStack: 'Implemented browser & visualization stack.',
        engineering: 'Prototype design choices & NLP honesty.',
        results: 'Prototype scope reflections & takeaways.',
      },
      showGallerySection: false,
      featureShowcase: [
        {
          id: 'econsult-sentiment',
          sectionId: 'sentiment-analysis',
          navLabel: 'Sentiment Analysis',
          eyebrow: 'Primary Module & Batch Input',
          title: 'Keyword-based sentiment classification & CSV prototype workflow.',
          description:
            'In SentimentAnalysisPage.tsx, comments entered line-by-line are split into lowercase tokens and scored (+1 / -1) against curated positive (10-term) and negative (9-term) word lists after a simulated 1500ms delay. Confidence indicators are heuristic calculations—0.6 + |score| * 0.1 capped at 0.95, or 0.5 + Math.random() * 0.3 for neutral—rather than calibrated machine learning probabilities.',
          highlights: [
            'Supports both Manual Input (newline-delimited comments) and a Prototype CSV Upload Interface tab',
            'Rule-based scoring classifies each entry as Positive, Negative, or Neutral with color-coded icons and badges',
            'Known NLP limitations: literal token matching does not handle sarcasm, subtle negation, ambiguous phrasing, or regional languages',
            'Prototype CSV Upload (handleFileUpload): verifies .csv file selection and loads 5 representative sample comments for preview rather than parsing arbitrary CSV columns',
          ],
          workflowSteps: [
            'Manual / .csv Tab',
            'Lowercase Token Split',
            'Lexicon Match (+1 / -1)',
            'Heuristic Confidence',
            'Charts & Comment Cards',
          ],
          screenshot: {
            id: 'econsult-preview',
            src: '/assets/projects/sentiment-analysis/preview.webp',
            thumbSrc: '/assets/projects/sentiment-analysis/preview-thumb.webp',
            alt: 'eConsult AI Sentiment Analysis page showing CSV upload status, Donut chart, and Analysis Summary',
            caption:
              'Sentiment Analysis Workspace — Input panel paired with Live Sentiment Distribution (Recharts PieChart) and summary counters.',
            width: 1600,
            height: 1263,
          },
          extraScreenshots: [
            {
              id: 'econsult-csv-upload',
              src: '/assets/projects/sentiment-analysis/csv-upload.webp',
              thumbSrc: '/assets/projects/sentiment-analysis/csv-upload-thumb.webp',
              alt: 'Prototype CSV Upload Interface showing train.csv selected with 5 sample comments analyzed',
              caption:
                'Prototype CSV Upload Interface — Demonstrates the intended batch workflow; selecting a .csv populates 5 sample citizen comments.',
              width: 1600,
              height: 842,
            },
            {
              id: 'econsult-sentiment-results',
              src: '/assets/projects/sentiment-analysis/sentiment-results.webp',
              thumbSrc: '/assets/projects/sentiment-analysis/sentiment-results-thumb.webp',
              alt: 'Detailed Sentiment Breakdown bar chart, percentage progress bars, and Individual Results comment list',
              caption:
                'Sentiment Breakdown & Individual Results — Per-category counts, percentage progress bars, and itemized classification cards.',
              width: 1600,
              height: 831,
            },
          ],
          disclaimer:
            'Prototype Disclosure: Batch sentiment classification executes purely client-side via keyword lists with heuristic confidence values, and CSV selection injects 5 predefined sample comments without file-row parsing.',
        },
        {
          id: 'econsult-wordcloud',
          sectionId: 'word-cloud',
          navLabel: 'Word Cloud',
          eyebrow: 'Keyword Extraction & Frequency',
          title: 'Lexical tokenization, stop-word filtering & top-10 word cloud.',
          description:
            'WordCloudPage.tsx auto-generates an interactive keyword cloud on mount from 10 sample citizen-feedback sentences and updates whenever the user clicks Generate Word Cloud (simulated 1000ms processing state). Text is lowercased, stripped of punctuation via /[^\\w\\s]/g, tokenized on whitespace, and filtered against words <= 2 characters and a 43-term COMMON_WORDS stop-word set before ranking up to 50 terms.',
          highlights: [
            'Computes exact term counts across cleaned tokens rather than heuristic estimates',
            'Top 10 keywords appear in both a ranked sidebar with frequency badges and a responsive typography cloud',
            'Scales display size linearly from 12px to 48px proportional to count / maxCount with hover scale and frequency tooltips',
            'Designed strictly as frequency-based lexical analysis—does not claim semantic topic modeling or embeddings',
          ],
          screenshot: {
            id: 'econsult-word-cloud',
            src: '/assets/projects/sentiment-analysis/word-cloud.webp',
            thumbSrc: '/assets/projects/sentiment-analysis/word-cloud-thumb.webp',
            alt: 'eConsult AI Word Cloud Generator showing ranked Top Keywords sidebar and sized keyword visualization',
            caption:
              'Word Cloud Generator — Ranked Top Keywords sidebar paired with proportionally sized, multi-color keyword visualization.',
            width: 1600,
            height: 1092,
          },
        },
        {
          id: 'econsult-summary',
          sectionId: 'ai-summary',
          navLabel: 'AI Summary',
          eyebrow: 'AI Summary — Prototype Demonstration',
          title: 'Structured 4-panel feedback summary interface.',
          description:
            'AISummaryPage.tsx demonstrates how policy reviewers could digest dense consultation threads at a glance. Accepting multi-paragraph text with live character and word counters, the interface structures findings into four actionable blocks: Executive Summary (with sentiment badge, 82.0% heuristic confidence, and copy-to-clipboard action), Positive Highlights, Areas for Improvement, and Critical Issues.',
          highlights: [
            'Input workspace tracks live character and word counts alongside a Generate AI Summary trigger',
            'Separates constructive strengths from operational friction and high-severity blockers using semantic color coding',
            'Includes one-click clipboard copy handling via useToast notification state',
            'Prototype Status: Currently returns a predefined static mockSummary object after a 2000ms timeout—not dynamic OpenAI, Gemini, or Hugging Face LLM inference',
          ],
          screenshot: {
            id: 'econsult-ai-summary',
            src: '/assets/projects/sentiment-analysis/ai-summary.webp',
            thumbSrc: '/assets/projects/sentiment-analysis/ai-summary-thumb.webp',
            alt: 'AI Summary Generator upper interface displaying bulk input textarea, Executive Summary, and Positive Highlights',
            caption:
              'AI Summary — Prototype Demonstration (Part 1): Input textarea with Executive Summary card and numbered Positive Highlights.',
            width: 1600,
            height: 1333,
          },
          extraScreenshots: [
            {
              id: 'econsult-ai-summary-details',
              src: '/assets/projects/sentiment-analysis/ai-summary-details.webp',
              thumbSrc: '/assets/projects/sentiment-analysis/ai-summary-details-thumb.webp',
              alt: 'AI Summary Generator scrolled details displaying Areas for Improvement and Critical Issues cards',
              caption:
                'AI Summary — Prototype Demonstration (Part 2): Scrolled summary view highlighting Areas for Improvement and Critical Issues.',
              width: 1600,
              height: 1258,
            },
          ],
          disclaimer:
            'AI Summary — Prototype Demonstration: Summary copy is rendered from a fixed TypeScript mockSummary object to showcase layout and information hierarchy; no external LLM or NLP API is invoked.',
        },
        {
          id: 'econsult-live-analysis',
          sectionId: 'live-analysis',
          navLabel: 'Live Analysis',
          eyebrow: 'Debounced Client Monitoring',
          title: '500ms debounced typing feedback & multi-word negative phrase rules.',
          description:
            'LiveAnalysisPage.tsx preloads 10 representative citizen comments (mockCsvData) with staggered simulated timestamps and evaluates typed comments every 500ms using an expanded lexicon: 39 positive words, 64 negative words, and 42 multi-word negativePhrases ("not working", "very slow", "too long", etc.) checked via substring matching with a -3 weight prior to single-word summation.',
          highlights: [
            '500ms debounced useEffect classifies typed feedback before submission without blocking typing performance',
            'Negative phrase weighting (-3) prevents false-positive classifications on common negated expressions',
            'Submitting a comment prepends it to the visible 10-item feed and increments live Overall Sentiment counters',
            'Client-side simulation only—does not stream over WebSockets or ingest external government API feeds',
          ],
          screenshot: {
            id: 'econsult-live-input',
            src: '/assets/projects/sentiment-analysis/live-input.webp',
            thumbSrc: '/assets/projects/sentiment-analysis/live-input-thumb.webp',
            alt: 'Live Comments Analysis showing real-time Positive detection box, Submit Comment action, and Overall Sentiment BarChart',
            caption:
              'Live Input & Overall Counts — Instant debounced classification paired with interactive positive, negative, and neutral counters.',
            width: 1600,
            height: 1317,
          },
          secondaryScreenshot: {
            id: 'econsult-live-feed',
            src: '/assets/projects/sentiment-analysis/sentiment-input.webp',
            thumbSrc: '/assets/projects/sentiment-analysis/sentiment-input-thumb.webp',
            alt: 'Live Analysis scrolled view showing All Comments Analysis feed with timestamps and confidence scores',
            caption:
              'Live Analysis Feed (All Comments Analysis) — Displays timestamped sample comments alongside per-comment confidence percentages and sentiment badges.',
            width: 1600,
            height: 831,
          },
        },
        {
          id: 'econsult-visualization',
          sectionId: 'data-visualization',
          navLabel: 'Data Visualization',
          eyebrow: 'Recharts Analytical Suite',
          title: 'Multi-chart sentiment distribution & cumulative trend lines.',
          description:
            'Built with Recharts 3.2, analytical pages render responsive PieChart donuts with inner/outer radii and percentage slice labels, color-coded BarCharts comparing Positive, Negative, and Neutral volumes, and cumulative multi-series LineCharts across demonstration batches with hover tooltips.',
          highlights: [
            'PieChart Donut on SentimentAnalysisPage renders dynamic percentage labels and custom hover tooltips',
            'BarCharts compare category totals across both batch results and live comment tallies',
            'Cumulative LineChart plots positive, negative, and neutral progression sampled across the preloaded 10-comment batch',
            'All charts wrap in ResponsiveContainer for clean reflow across desktop, tablet, and mobile viewports',
          ],
          screenshot: {
            id: 'econsult-sentiment-trends',
            src: '/assets/projects/sentiment-analysis/sentiment-trends.webp',
            thumbSrc: '/assets/projects/sentiment-analysis/sentiment-trends-thumb.webp',
            alt: 'Sentiment Trend Analysis Recharts LineChart with interactive hover tooltip and bar chart comparison',
            caption:
              'Sentiment Trend Analysis — Recharts multi-series cumulative LineChart and tooltip readout computed from the initial 10-comment demonstration dataset.',
            width: 1600,
            height: 1057,
          },
        },
      ],
      architecture: {
        diagramVariant: 'econsult',
        summary:
          'eConsult AI runs entirely inside the browser as a stateful React 18 + TypeScript single-page application deployed on Vercel. Navigation between the six views uses React state (PageType) in App.tsx, connecting directly to client-side lexicon/frequency utilities and Recharts components without an external backend, database, or trained ML API.',
        components: [
          {
            name: 'Stateful SPA Router (App.tsx & Navigation.tsx)',
            description:
              'Manages view switching across home, sentiment, wordcloud, summary, live, and about via useState with a Framer Motion layoutId desktop tab bar and slide-over mobile drawer.',
          },
          {
            name: 'Client-Side Lexicon & Phrase Scorers',
            description:
              'SentimentAnalysisPage performs token-level keyword scoring, while LiveAnalysisPage adds 500ms debounced typing analysis and -3 multi-word negative phrase prioritization.',
          },
          {
            name: 'Token Normalization & Word Frequency Counter',
            description:
              'Lowercases text, strips punctuation regex matches, filters tokens <= 2 chars and 43 stop words, and ranks top terms for interactive typography scaling.',
          },
          {
            name: 'Recharts Visualization & Prototype Mock Layer',
            description:
              'Powers donut, bar, and cumulative trend charts for demonstration datasets, paired with mock handlers for CSV upload preview, static AI summaries, and contact form submission.',
          },
        ],
      },
      categorizedTechStack: [
        {
          category: 'Frontend',
          items: [
            'React 18.3',
            'TypeScript 5.5',
            'Vite 5.4',
            'React State (useState / useEffect)',
          ],
        },
        {
          category: 'User Interface',
          items: [
            'Tailwind CSS 3.4',
            'shadcn/ui (Radix UI)',
            'Framer Motion 12',
            'Lucide React Icons',
          ],
        },
        {
          category: 'Data Visualization',
          items: [
            'Recharts 3.2 (Pie, Bar, Line)',
            'Frequency Word Cloud',
            'Progress Breakdown Bars',
            'ResponsiveContainer Grid',
          ],
        },
        {
          category: 'Text Processing & Hosting',
          items: [
            'Keyword & Phrase Lexicon Rules',
            'Regex Tokenization & Stop Words',
            '500ms Debounced Live Input',
            'Vercel Static Deployment',
          ],
        },
      ],
      engineeringHighlights: [
        {
          title: 'Multi-Word Negative Phrase Prioritization',
          summary:
            'In LiveAnalysisPage.tsx, negated phrases like "not good", "not working", and "too slow" are matched with -3 weight prior to single-word summation so common positive words inside negated phrases do not flip classification polarity.',
        },
        {
          title: 'Debounced Live Classification Feedback',
          summary:
            'Using a 500ms cleanup timer on liveInput prevents unnecessary re-scoring on every keystroke while still feeling responsive as users type consultation comments.',
        },
        {
          title: 'Stop-Word Normalization Pipeline',
          summary:
            'Punctuation stripping followed by >2-character length filtering and a 43-word COMMON_WORDS lookup prevents articles and pronouns from crowding out meaningful policy keywords in WordCloudPage.',
        },
        {
          title: 'Clear Separation of UI Workflow vs. Backend ML',
          summary:
            'Structuring the four analysis views cleanly with isolated analyzer helper functions prepares each UI module to swap out mock timeouts and keyword lists for REST/ML endpoints without rewriting chart or card components.',
        },
      ],
      futureRoadmap: {
        navLabel: 'Future Scope',
        eyebrow: 'Future Scope',
        title: 'From Prototype to Intelligent Feedback Analysis.',
        statusLabel: 'Future Scope — Not Implemented',
        summary:
          'This Smart India Hackathon 2025 repository establishes the frontend UX and visualization workflow. Moving from a browser-only prototype to a production public-consultation platform would introduce server-side NLP, persistent storage, and validated model inference.',
        plannedCapabilities: [
          'Backend API service (REST endpoints) and persistent storage for uploaded consultation batches and historical analytics',
          'Genuine streaming CSV/Excel ingestion with column schema validation and row-level batch job queues',
          'Trained transformer-based NLP sentiment classification handling sarcasm, domain context, and complex negation',
          'Dynamic abstractive/LLM summarization grounded directly in user-submitted comment corpora',
          'Multilingual feedback analysis and evaluation benchmarks before deploying to real consultation portals',
        ],
      },
      results: {
        summary:
          'As a Smart India Hackathon 2025 prototype, eConsult AI validates how dense civic consultation comments can be surfaced cleanly through sentiment charts, keyword frequency clouds, structured summaries, and interactive live monitoring without overwhelming reviewers.',
        learnings: [
          'Even lightweight rule-based NLP benefits noticeably from multi-word negation phrases before single-token matching.',
          'Validating layout, chart legibility, and information hierarchy in a fast client-side prototype accelerates iteration prior to backend ML integration.',
          'Separating demonstrable mock stages (CSV preview, static summary) transparently keeps hackathon prototypes honest and maintainable.',
        ],
      },
      screenshots: [
        {
          id: 'econsult-landing',
          src: '/assets/projects/sentiment-analysis/landing.webp',
          thumbSrc: '/assets/projects/sentiment-analysis/landing-thumb.webp',
          alt: 'eConsult AI landing page introducing Smart India Hackathon 2025 sentiment analysis modules',
          caption: 'Home view and 4 analysis module shortcuts.',
          width: 1600,
          height: 834,
        },
        {
          id: 'econsult-about',
          src: '/assets/projects/sentiment-analysis/about.webp',
          thumbSrc: '/assets/projects/sentiment-analysis/about-thumb.webp',
          alt: 'eConsult AI About page showing the Problem Statement, Proposed Solution, and 4-step workflow',
          caption: 'About page — Problem Statement, Proposed Solution & 4-step flow.',
          width: 1600,
          height: 1251,
        },
        {
          id: 'econsult-preview',
          src: '/assets/projects/sentiment-analysis/preview.webp',
          thumbSrc: '/assets/projects/sentiment-analysis/preview-thumb.webp',
          alt: 'eConsult AI Sentiment Analysis page showing CSV upload status, Donut chart, and Analysis Summary',
          caption: 'Sentiment Analysis workspace & Live Sentiment Dashboard.',
          width: 1600,
          height: 1263,
        },
        {
          id: 'econsult-csv-upload',
          src: '/assets/projects/sentiment-analysis/csv-upload.webp',
          thumbSrc: '/assets/projects/sentiment-analysis/csv-upload-thumb.webp',
          alt: 'Prototype CSV Upload Interface showing train.csv selected with 5 sample comments analyzed',
          caption: 'Prototype CSV Upload Interface (5 sample comments demo).',
          width: 1600,
          height: 842,
        },
        {
          id: 'econsult-sentiment-results',
          src: '/assets/projects/sentiment-analysis/sentiment-results.webp',
          thumbSrc: '/assets/projects/sentiment-analysis/sentiment-results-thumb.webp',
          alt: 'Detailed Sentiment Breakdown bar chart, percentage progress bars, and Individual Results comment list',
          caption: 'Detailed Sentiment Breakdown & Individual Results cards.',
          width: 1600,
          height: 831,
        },
        {
          id: 'econsult-word-cloud',
          src: '/assets/projects/sentiment-analysis/word-cloud.webp',
          thumbSrc: '/assets/projects/sentiment-analysis/word-cloud-thumb.webp',
          alt: 'eConsult AI Word Cloud Generator showing ranked Top Keywords sidebar and sized keyword visualization',
          caption: 'Word Cloud Generator with top-10 ranked keyword counts.',
          width: 1600,
          height: 1092,
        },
        {
          id: 'econsult-ai-summary',
          src: '/assets/projects/sentiment-analysis/ai-summary.webp',
          thumbSrc: '/assets/projects/sentiment-analysis/ai-summary-thumb.webp',
          alt: 'AI Summary Generator upper interface displaying bulk input textarea, Executive Summary, and Positive Highlights',
          caption: 'AI Summary prototype (Executive Summary & Positive Highlights).',
          width: 1600,
          height: 1333,
        },
        {
          id: 'econsult-ai-summary-details',
          src: '/assets/projects/sentiment-analysis/ai-summary-details.webp',
          thumbSrc: '/assets/projects/sentiment-analysis/ai-summary-details-thumb.webp',
          alt: 'AI Summary Generator scrolled details displaying Areas for Improvement and Critical Issues cards',
          caption: 'AI Summary prototype details (Improvements & Critical Issues).',
          width: 1600,
          height: 1258,
        },
        {
          id: 'econsult-live-input',
          src: '/assets/projects/sentiment-analysis/live-input.webp',
          thumbSrc: '/assets/projects/sentiment-analysis/live-input-thumb.webp',
          alt: 'Live Comments Analysis showing real-time Positive detection box, Submit Comment action, and Overall Sentiment BarChart',
          caption: 'Live Analysis — 500ms debounced typing feedback & count BarChart.',
          width: 1600,
          height: 1317,
        },
        {
          id: 'econsult-live-feed',
          src: '/assets/projects/sentiment-analysis/sentiment-input.webp',
          thumbSrc: '/assets/projects/sentiment-analysis/sentiment-input-thumb.webp',
          alt: 'Live Analysis scrolled view showing All Comments Analysis feed with timestamps and confidence scores',
          caption: 'Live Analysis — All Comments Analysis feed with confidence badges.',
          width: 1600,
          height: 831,
        },
        {
          id: 'econsult-sentiment-trends',
          src: '/assets/projects/sentiment-analysis/sentiment-trends.webp',
          thumbSrc: '/assets/projects/sentiment-analysis/sentiment-trends-thumb.webp',
          alt: 'Sentiment Trend Analysis Recharts LineChart with interactive hover tooltip and bar chart comparison',
          caption: 'Sentiment Trend Analysis — Cumulative LineChart & hover tooltip.',
          width: 1600,
          height: 1057,
        },
      ],
    },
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
    id: 'verifi',
    name: 'Verifi',
    category: 'Decentralized Identity / Web3 / Full Stack Development',
    categorySlug: 'full-stack',
    description:
      'A decentralized digital identity and verifiable credentials platform combining browser-based cryptography, digital credential management, controlled credential sharing, and blockchain-backed integrity verification.',
    detailedDescription:
      'Verifi ("Your Identity. Your Credentials. Your Control.") connects browser-side W3C did:key generation and ECDSA P-256 digital signing with a reactive Next.js + Convex credential platform and Ethereum Sepolia hash anchoring. All issuance, QR sharing, internal verifier checks, and role governance operate within the Verifi application itself while keeping non-extractable private keys inside IndexedDB.',
    problemSolved:
      'Traditional digital identity workflows require users to repeatedly submit full identity documents, store fragmented credentials in centralized silos, disclose unnecessary personal details, and rely on manual checks that make tamper verification slow and error-prone.',
    keyFeatures: [
      'W3C did:key identifier provisioning in browser Web Crypto API (ECDSA P-256, non-extractable keys in IndexedDB)',
      'Structured demonstration W3C Verifiable Credential issuance signed client-side with JsonWebSignature2020 proofs',
      'Time-bound opaque 32-byte hex QR sharing tokens and internal Verifi verifier audit console',
      'Ethereum Sepolia Testnet hash anchoring via AnchorRegistry.sol storing only 32-byte SHA-256 credential digests',
      'Clerk session authentication, WebAuthn FIDO2 Passkeys, and four-role RBAC approval governance',
    ],
    technologies: [
      'Next.js 16.3',
      'React 19',
      'TypeScript',
      'Convex',
      'Clerk',
      'WebAuthn',
      'Web Crypto API',
      'Ethereum Sepolia',
      'Solidity',
      'Ethers.js',
    ],
    contribution:
      'Engineered the client-side Web Crypto ECDSA P-256 & IndexedDB key custody module, server-side Convex P-256 signature verifier, W3C JSON-LD credential lifecycle, time-bound QR verification flow, Clerk + WebAuthn authentication layer, and Ethereum Sepolia AnchorRegistry smart contract integration.',
    imageUrl: '/assets/projects/verifi/landing.webp',
    thumbnailUrl: '/assets/projects/verifi/landing-thumb.webp',
    fallbackGradient: 'from-slate-900 via-cyan-900 to-teal-800',
    iconName: 'cpu',
    links: {
      github: 'https://github.com/Pranav0331/verifi',
      liveDemo: 'https://verifi-gray.vercel.app/',
    },
    featured: true,
    status: 'Live',
    caseStudy: {
      accentColor: 'identity',
      headline: 'Reimagining digital identity through cryptographic trust.',
      subtitle: 'Your Identity. Your Credentials. Your Control.',
      platform: 'Web Application (Next.js + Convex + Ethereum Sepolia)',
      coreStackSummary: 'Next.js 16 · Convex · Clerk & WebAuthn · Web Crypto · Sepolia',
      showHeroTechBadges: false,
      showGallerySection: false,
      sectionHeadings: {
        overview: 'Unifying decentralized identifiers, verifiable credentials, and internal verification.',
        problem: 'Repeated document exposure & manual verification friction.',
        solution: 'Prove who you are. Without revealing everything.',
        architecture: 'Separating browser key custody, application state, and Sepolia hashes.',
        techStack: 'Verified frontend, Convex backend, cryptography, and blockchain stack.',
        engineering: 'Architectural decisions and security tradeoffs.',
        results: 'Engineering takeaways across Web Crypto, Convex & Web3.',
      },
      overview:
        'Verifi is a decentralized digital identity and W3C-structured verifiable credential management platform operating across four internal roles: Credential Holder (manages a browser-provisioned DID, stores received credentials, and generates temporary QR share links), Credential Issuer (signs structured demonstration credentials using ECDSA P-256 keys), Credential Verifier (validates signed payloads, expiration, revocation, and on-chain hashes inside Verifi), and Administrator (reviews issuer/verifier role requests and oversees platform governance). Browser-based cryptography and IndexedDB handle key ownership locally, Convex manages reactive application records and verification audits, and Ethereum Sepolia provides optional hash-only timestamp anchoring.',
      overviewScreenshot: {
        id: 'verifi-landing',
        src: '/assets/projects/verifi/landing.webp',
        thumbSrc: '/assets/projects/verifi/landing-thumb.webp',
        alt: 'Verifi Platform Landing Experience',
        caption:
          'Verifi Landing Experience — Entry overview introducing self-sovereign DIDs, signed credentials, and controlled sharing.',
        width: 1600,
        height: 836,
      },
      problemStatement:
        'Digital onboarding routinely forces holders to upload complete identity PDFs or scans across disconnected portals, exposing excessive personal data, multiplying breach impact, and requiring slow manual inspection because static files lack cryptographic issuer signatures or real-time revocation state.',
      objectives: [
        'Keep asymmetric ECDSA P-256 private signing keys inside the user’s browser via Web Crypto and IndexedDB instead of transmitting keys to a central server.',
        'Model creation, signing, wallet inspection, QR presentation, verification, expiration, and revocation around structured W3C Verifiable Credential JSON-LD documents.',
        'Verify cryptographic proofs deterministically inside both the browser and Convex runtime alongside database revocation status and Ethereum Sepolia hash anchors.',
      ],
      proposedSolution:
        'Prove who you are. Without revealing everything. Verifi pairs Web Crypto ECDSA P-256 signing and W3C did:key identifiers with time-bound opaque QR share tokens and SHA-256 hash anchoring on Ethereum Sepolia—allowing issuers, holders, verifiers, and administrators to coordinate credential trust cleanly inside one controlled platform.',
      featureShowcase: [
        {
          id: 'digital-identity',
          sectionId: 'digital-identity',
          navLabel: 'Digital Identity',
          eyebrow: 'Decentralized Identity & Browser Cryptography',
          title: 'W3C did:key provisioning backed by Web Crypto & IndexedDB.',
          description:
            'In lib/crypto/did-key.ts, each holder provisions an asymmetric ECDSA NIST P-256 (secp256r1) keypair directly inside the browser using window.crypto.subtle with extractable set to false. The 65-byte raw public key is compressed to 33 bytes, prefixed with the p256-pub multicodec varint ([0x80, 0x24]), and encoded with Base58-BTC to derive a standard did:key:z... identifier. The non-extractable CryptoKey stays locally in IndexedDB (verifi_identity_vault), while only the public DID string, compressed hex key, and key type are registered in Convex.',
          highlights: [
            'ECDSA P-256 key generation and SHA-256 digest signing performed natively via Web Crypto SubtleCrypto',
            'IndexedDB object store (verifi_identity_vault) retains private CryptoKey objects without plaintext export',
            'Server-side convex/lib/vcVerifier.ts decodes Base58-BTC multicodec DIDs and decompresses P-256 curve points via BigInt modular exponentiation',
          ],
          disclaimer:
            'Security boundary note: Browser IndexedDB CryptoKey custody keeps private keys off central servers on the device where generated, which differs from dedicated hardware-backed security elements (such as TPM or Secure Enclave hardware HSMs). Neither absolute security nor complete decentralization is claimed.',
          screenshot: {
            id: 'verifi-identity',
            src: '/assets/projects/verifi/identity.webp',
            thumbSrc: '/assets/projects/verifi/identity-thumb.webp',
            alt: 'Verifi Decentralized Identity did:key Management Screen',
            caption:
              'Identity Vault — Active W3C did:key:z... identifier, ECDSA-P256 compressed public key hex, and browser IndexedDB custody status.',
            width: 1600,
            height: 878,
          },
        },
        {
          id: 'credentials',
          sectionId: 'credentials',
          navLabel: 'Credentials',
          eyebrow: 'Digital Credential Lifecycle',
          title: 'Issuance, wallet management, inspection, expiration & revocation.',
          description:
            'Authorized issuers and admins construct W3C Verifiable Credential payloads across predefined schemas (EmploymentCredential, AcademicDegreeCredential, KycVerificationCredential, VerifiableIdCredential, MembershipCredential, or CustomCredential). lib/crypto/vc-signer.ts signs canonical JSON locally with a JsonWebSignature2020 proof using the issuer’s IndexedDB private key before Convex validates roles, checks duplicate urn:uuid IDs, and stores active records that holders can inspect or issuers can revoke with a timestamped reason.',
          highlights: [
            'Supports recipient DID lookup against verified Verifi accounts plus configurable expiration durations',
            'Holders inspect full JSON-LD payloads, attribute maps, and issuer metadata from Verifiable Credentials Vault',
            'Issuers and admins can revoke credentials with an audit reason, immediately flagging subsequent verification attempts as REVOKED',
          ],
          disclaimer:
            'Demonstration scope: Credentials displayed inside this showcase (e.g., EMP-9167, Bachelor of Science sample records) are demonstration credentials issued within the Verifi environment—not officially accredited government or academic records, and no formal standards certification is claimed.',
          screenshot: {
            id: 'verifi-credentials',
            src: '/assets/projects/verifi/credentials.webp',
            thumbSrc: '/assets/projects/verifi/credentials-thumb.webp',
            alt: 'Verifi Verifiable Credentials Vault Wallet',
            caption:
              'Verifiable Credentials Vault — Holder/issuer credential cards displaying status, expiration dates, Sepolia anchor links, and QR share controls.',
            width: 1600,
            height: 869,
          },
          secondaryScreenshot: {
            id: 'verifi-issue-credential',
            src: '/assets/projects/verifi/issue-credential.webp',
            thumbSrc: '/assets/projects/verifi/issue-credential-thumb.webp',
            alt: 'Verifi Credential Issuance Form Modal',
            caption:
              'Credential Issuance Studio — Schema selector, recipient did:key binding, structured claims editor, and optional Sepolia anchor toggle.',
            width: 1600,
            height: 872,
          },
        },
        {
          id: 'verification',
          sectionId: 'verification',
          navLabel: 'Verification',
          eyebrow: 'Credential Sharing & Internal Verification',
          title: 'Time-bound QR presentation and multi-layer proof audits.',
          description:
            'Holders share selected credentials inside Verifi by generating a short-lived 32-byte hex share token (15 minutes default, configurable up to 24 hours, stored in qrShareTokens without embedding claims inside the URL). Scanning or opening the verification route triggers resolveAndVerifyQrToken or the Verifier Console (/verifier), where Convex verifies JSON-LD structure, ECDSA P-256 signature validity, canonical SHA-256 integrity, expiration dates, active revocation state, and optional Sepolia anchoring.',
          highlights: [
            'Opaque 32-byte random hex QR tokens are single-credential scoped and revocable anytime by the holder',
            'Verifier Console allows auditing stored credentials or pasted W3C JSON-LD payloads and logs every check to verifications',
            'Displays structured pass/fail breakdown across signature validity, document integrity, revocation status, and expiration',
          ],
          workflowSteps: [
            'Issuer Signs & Issues',
            'Holder Stores & Generates QR',
            'Verifi Verifier Validates',
            'Audit Result Displayed',
          ],
          screenshot: {
            id: 'verifi-qr-sharing',
            src: '/assets/projects/verifi/qr-sharing.webp',
            thumbSrc: '/assets/projects/verifi/qr-sharing-thumb.webp',
            alt: 'Verifi Time-Bound QR Sharing Modal',
            caption:
              'QR Credential Presentation — Expiring 32-byte token QR modal preventing raw claim exposure inside share links.',
            width: 1600,
            height: 876,
          },
          secondaryScreenshot: {
            id: 'verifi-verification-result',
            src: '/assets/projects/verifi/verification-result.webp',
            thumbSrc: '/assets/projects/verifi/verification-result-thumb.webp',
            alt: 'Verifi Verification Result Summary Card',
            caption:
              'Verification Result — Multi-layer proof summary displaying ECDSA P-256 validity, SHA-256 digest match, attested claims, and Sepolia anchor confirmation.',
            width: 1600,
            height: 870,
          },
        },
        {
          id: 'blockchain',
          sectionId: 'blockchain',
          navLabel: 'Blockchain',
          eyebrow: 'Ethereum Sepolia Integrity Anchoring',
          title: 'On-chain 32-byte SHA-256 hash proofs without exposing PII.',
          description:
            'AnchorRegistry.sol (deployed on Ethereum Sepolia Testnet, chainId 11155111, contract 0xcd72...85c5) accepts a single bytes32 credentialHash computed via ethers.sha256 over the trimmed canonical rawVcJson string. The smart contract rejects zero hashes and duplicate anchors while emitting CredentialAnchored(credentialHash, msg.sender, block.timestamp). Convex tracks lifecycle states (PENDING, ANCHORED, FAILED) in blockchainAnchors while /api/blockchain/verify performs read-only on-chain existence checks.',
          highlights: [
            'Stores strictly 32-byte SHA-256 credential hashes and block timestamps on Sepolia Testnet—never PII or claims',
            'Deterministic off-chain JSON remains in Convex while immutable hash timestamps are verifiable on Etherscan',
            'Prevents duplicate hash anchoring via AnchorRegistry CredentialAlreadyAnchored custom errors',
          ],
          disclaimer:
            'Integrity vs. truth scope: Ethereum Sepolia is a test network used here for prototype verification. On-chain hash anchoring provides tamper-evident proof that an exact signed JSON payload existed at a given block timestamp, but it does not independently validate the real-world truthfulness of issuer claims.',
          screenshot: {
            id: 'verifi-blockchain',
            src: '/assets/projects/verifi/blockchain.webp',
            thumbSrc: '/assets/projects/verifi/blockchain-thumb.webp',
            alt: 'Ethereum Sepolia AnchorRegistry Transaction Details on Etherscan',
            caption:
              'Sepolia On-Chain Anchor — Etherscan confirmation showing anchorCredential transaction, block timestamp, and contract interaction on Sepolia Testnet.',
            width: 1600,
            height: 877,
          },
        },
        {
          id: 'authentication',
          sectionId: 'authentication',
          navLabel: 'Authentication',
          eyebrow: 'Authentication, Passkeys & RBAC',
          title: 'Clerk sessions, WebAuthn FIDO2 Passkeys, and four-role governance.',
          description:
            'Verifi layers Clerk authentication with FIDO2 / WebAuthn Passkeys via @simplewebauthn/browser and @simplewebauthn/server (generating 5-minute single-use registration/authentication challenges in Convex and enforcing signature counter increments). Authenticated users sync into Convex with four server-enforced roles: user (Holder), issuer, verifier, and admin. Onboarding users can request elevated issuer or verifier roles (roleRequests), which administrators approve or reject from the Admin Console.',
          highlights: [
            'Convex server guards (requireUser, requireRole) enforce holder, issuer, verifier, and admin authorization on every query and mutation',
            'WebAuthn passkey metadata persists credential IDs and replay counters in Convex without storing biometric data',
            'Role request workflow lets institutions apply with organization metadata and allows admins to approve/revoke authority roles',
          ],
          disclaimer:
            'Audit note: While RBAC, WebAuthn counter checks, and Clerk JWT verification are implemented in the codebase, Verifi is an engineering portfolio project and has not undergone independent third-party security auditing or formal production compliance certification.',
          screenshot: {
            id: 'verifi-admin',
            src: '/assets/projects/verifi/admin.webp',
            thumbSrc: '/assets/projects/verifi/admin-thumb.webp',
            alt: 'Verifi Admin Console and Role Governance Table',
            caption:
              'Admin Governance Console — Live Convex authority requests table, user/issuer/verifier role approvals, and platform oversight.',
            width: 1600,
            height: 836,
          },
          secondaryScreenshot: {
            id: 'verifi-preview',
            src: '/assets/projects/verifi/preview.webp',
            thumbSrc: '/assets/projects/verifi/preview-thumb.webp',
            alt: 'Verifi Authenticated Workspace Session and DID Status Overview',
            caption:
              'Workspace Overview — Synchronized Clerk & Convex session record displaying user role state and DID provisioning status.',
            width: 1600,
            height: 837,
          },
        },
      ],
      architecture: {
        summary:
          'Verifi separates client-side Web Crypto key custody and IndexedDB signing from reactive Next.js + Convex server state and Ethereum Sepolia hash anchoring. Verification workflows operate internally within Verifi without external website dependencies.',
        diagramVariant: 'verifi',
        components: [
          {
            name: 'Client Cryptography & DID Layer',
            description:
              'Generates non-extractable ECDSA P-256 keys via SubtleCrypto, stores CryptoKey handles in IndexedDB (verifi_identity_vault), constructs compressed p256-pub did:key URIs, and signs JSON-LD credentials locally.',
          },
          {
            name: 'Next.js Route Handlers & Auth',
            description:
              'Coordinates Clerk authentication, @simplewebauthn/server passkey challenges/assertions, and server-side Sepolia transaction relay via /api/blockchain/anchor and /api/blockchain/verify.',
          },
          {
            name: 'Convex Reactive Backend & Verifier',
            description:
              'Maintains indexed off-chain records (users, credentials, roleRequests, qrShareTokens, passkeys, blockchainAnchors, verifications) alongside server-runtime P-256 verification.',
          },
          {
            name: 'Ethereum Sepolia Smart Contract',
            description:
              'AnchorRegistry.sol writes 32-byte SHA-256 digests and block timestamps via Ethers.js v6—providing immutable integrity references while keeping personal claims off-chain.',
          },
        ],
      },
      categorizedTechStack: [
        {
          category: 'Frontend',
          items: [
            'Next.js 16.3.5 (App Router)',
            'React 19.2.8',
            'TypeScript 5',
            'Tailwind CSS v4',
            'qrcode 1.5.4',
          ],
        },
        {
          category: 'Backend & Database',
          items: [
            'Convex 1.46.0 (Reactive DB & Functions)',
            'Next.js Route Handlers',
            'Node.js Runtime',
          ],
        },
        {
          category: 'Auth & Cryptography',
          items: [
            'Clerk (@clerk/nextjs 7.9.4)',
            'WebAuthn (@simplewebauthn 14.x)',
            'Web Crypto API (ECDSA P-256 / SHA-256)',
            'IndexedDB & W3C did:key / VC',
          ],
        },
        {
          category: 'Blockchain',
          items: [
            'Ethereum Sepolia Testnet',
            'Solidity ^0.8.20 (solc 0.8.37)',
            'Hardhat 3.18.0',
            'Ethers.js 6.17.0',
          ],
        },
      ],
      engineeringHighlights: [
        {
          title: 'Client-Side Key Custody vs. Recoverability Tradeoff',
          summary:
            'Generating non-extractable ECDSA P-256 keys inside browser IndexedDB prevents central server key theft, trading multi-device key portability for strict local custody.',
        },
        {
          title: 'Dual-Runtime ECDSA P-256 Verification',
          summary:
            'Implementing Base58-BTC decoding and BigInt elliptic-curve point decompression inside convex/lib/vcVerifier.ts lets Convex verify signatures directly without trusting client claims.',
        },
        {
          title: 'Opaque QR Tokens Without Embedded Claims',
          summary:
            'Storing only 32-byte random hex references inside qrShareTokens avoids leaking holder claims inside scanned URLs while enabling instant holder revocation and expiry.',
        },
        {
          title: 'Off-Chain Payload / On-Chain Hash Separation',
          summary:
            'Anchoring only 32-byte SHA-256 hashes in AnchorRegistry.sol satisfies immutability on Sepolia while keeping mutable revocation state and personal attributes strictly in Convex.',
        },
      ],
      futureRoadmap: {
        eyebrow: 'Future Roadmap',
        title: 'Beyond Verifi: Connecting Digital Identity Across Applications.',
        statusLabel: 'Planned — Not Implemented',
        summary:
          'Third-party website integration and external relying-party workflows are not currently operational in Verifi. A future development phase is planned to extend internal credential verification so external websites and applications can request user-approved proofs cleanly.',
        plannedCapabilities: [
          'Third-party website integration and external relying-party onboarding',
          'External credential verification APIs for partner backends',
          'Developer SDK for requesting and validating verifiable proofs',
          'External verification sessions triggered by external applications',
          'User consent-based verification dialogs prior to releasing claims',
          'Cross-platform credential verification workflows beyond the Verifi dashboard',
          'Developer application registration, key rotation, and integration governance',
        ],
      },
      screenshots: [
        {
          id: 'verifi-landing',
          src: '/assets/projects/verifi/landing.webp',
          thumbSrc: '/assets/projects/verifi/landing-thumb.webp',
          alt: 'Verifi Landing Experience',
          caption: 'Landing Page — Platform introduction and self-sovereign identity positioning.',
          width: 1600,
          height: 836,
        },
        {
          id: 'verifi-preview',
          src: '/assets/projects/verifi/preview.webp',
          thumbSrc: '/assets/projects/verifi/preview-thumb.webp',
          alt: 'Verifi Workspace Overview',
          caption: 'Workspace Overview — Clerk session sync, Convex user record, and DID status.',
          width: 1600,
          height: 837,
        },
        {
          id: 'verifi-identity',
          src: '/assets/projects/verifi/identity.webp',
          thumbSrc: '/assets/projects/verifi/identity-thumb.webp',
          alt: 'Verifi Decentralized Identity Provisioning',
          caption: 'Digital Identity — Active W3C did:key:z... identifier and IndexedDB Web Crypto custody.',
          width: 1600,
          height: 878,
        },
        {
          id: 'verifi-credentials',
          src: '/assets/projects/verifi/credentials.webp',
          thumbSrc: '/assets/projects/verifi/credentials-thumb.webp',
          alt: 'Verifi Credentials Vault',
          caption: 'Credentials Vault — Signed JSON-LD credentials with Sepolia anchor links and QR share controls.',
          width: 1600,
          height: 869,
        },
        {
          id: 'verifi-issue-credential',
          src: '/assets/projects/verifi/issue-credential.webp',
          thumbSrc: '/assets/projects/verifi/issue-credential-thumb.webp',
          alt: 'Verifi Credential Issuance Form',
          caption: 'Credential Issuance — Schema selector, recipient DID lookup, and client-side signing.',
          width: 1600,
          height: 872,
        },
        {
          id: 'verifi-qr-sharing',
          src: '/assets/projects/verifi/qr-sharing.webp',
          thumbSrc: '/assets/projects/verifi/qr-sharing-thumb.webp',
          alt: 'Verifi QR Credential Sharing',
          caption: 'QR Sharing — Time-bound 32-byte hex share token with expiry timer.',
          width: 1600,
          height: 876,
        },
        {
          id: 'verifi-verification-result',
          src: '/assets/projects/verifi/verification-result.webp',
          thumbSrc: '/assets/projects/verifi/verification-result-thumb.webp',
          alt: 'Verifi Verification Result',
          caption: 'Verification Result — ECDSA P-256 signature, SHA-256 digest, and Sepolia anchor verification.',
          width: 1600,
          height: 870,
        },
        {
          id: 'verifi-blockchain',
          src: '/assets/projects/verifi/blockchain.webp',
          thumbSrc: '/assets/projects/verifi/blockchain-thumb.webp',
          alt: 'Ethereum Sepolia Anchor Transaction',
          caption: 'Ethereum Sepolia — Etherscan confirmation of AnchorRegistry.sol hash anchoring.',
          width: 1600,
          height: 877,
        },
        {
          id: 'verifi-admin',
          src: '/assets/projects/verifi/admin.webp',
          thumbSrc: '/assets/projects/verifi/admin-thumb.webp',
          alt: 'Verifi Admin Console',
          caption: 'Admin Console — Role governance and authority request approvals.',
          width: 1600,
          height: 836,
        },
      ],
      results: {
        summary:
          'Verifi demonstrates end-to-end architecture across browser cryptography, W3C verifiable credential workflows, reactive state synchronization, WebAuthn authentication, and Ethereum Sepolia hash anchoring—with clear architectural separation between implemented internal verification and planned external ecosystem integration.',
        learnings: [
          'Combining Web Crypto non-extractable keys in IndexedDB with server-side NIST P-256 curve verification eliminates backend private-key exposure while retaining verifiable server trust.',
          'Separating off-chain credentials and revocation logic (Convex) from minimal 32-byte on-chain hash proofs (AnchorRegistry.sol) preserves privacy and mutability without losing timestamp integrity.',
          'Drawing explicit boundaries between currently shipped internal workflows and planned external relying-party integrations keeps technical documentation honest and verifiable.',
        ],
      },
    },
  },
  {
    id: 'aiflow',
    name: 'AIFlow Enterprise OS',
    category: 'Artificial Intelligence / Enterprise SaaS / Full Stack Development',
    categorySlug: 'ai-ml',
    description:
      'An AI-powered enterprise operations platform unifying multi-tenant company workspaces, role hierarchies, company policies, approval requests, multi-agent Gemini evaluations, analytics, and audit records.',
    detailedDescription:
      'AIFlow Enterprise OS connects isolated multi-tenant company workspaces, organizational hierarchies (Admin, HR, Manager, Employee), department budgets, stored policies, and an automated server-side request evaluation pipeline powered by Convex and Google Gemini 1.5 Flash with deterministic rule fallbacks and human-in-the-loop approvals.',
    problemSolved:
      'Enterprise teams often manage employee directories, department budgets, company policies, approval requests, and decision records across separate tools, leading to manual back-and-forth reviews, inconsistent policy enforcement, and fragmented operational visibility.',
    keyFeatures: [
      'Server-enforced multi-tenant workspaces isolated via authenticated user tenantId and company join-code onboarding',
      'Four-role RBAC hierarchy (Admin, HR, Manager, Employee) with dedicated route guards and dashboards',
      'Multi-agent Gemini 1.5 Flash pipeline (Policy, IT, Finance Agents + System Synthesizer) with deterministic fallback',
      'Human-in-the-loop request lifecycle preventing AI auto-approvals before conditional GitHub/Slack/Calendar hooks',
      'Real-time operational analytics (Recharts / Convex aggregations) and company-scoped audit & Notion sync logs',
    ],
    technologies: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'shadcn/ui',
      'Convex',
      'Gemini 1.5 Flash',
      'Recharts',
    ],
    imageUrl: '/assets/projects/aiflow/preview.webp',
    thumbnailUrl: '/assets/projects/aiflow/preview-thumb.webp',
    fallbackGradient: 'from-indigo-950 via-violet-800 to-indigo-700',
    iconName: 'layers',
    links: {
      github: 'https://github.com/Pranav0331/AIFlow-Enterprise-OS',
      liveDemo: 'https://ai-flow-enterprise-os.vercel.app/',
    },
    featured: true,
    status: 'Live',
    caseStudy: {
      accentColor: 'violet',
      headline: 'Reimagining enterprise operations with AI.',
      subtitle: 'Intelligent operations. Connected teams.',
      platform: 'Web Application (React + Convex + Gemini)',
      coreStackSummary: 'React 19 · TypeScript · shadcn/ui · Convex · Gemini 1.5 Flash',
      showHeroTechBadges: false,
      showGallerySection: false,
      sectionHeadings: {
        overview: 'Unifying workspaces, people, policies, and AI-assisted approvals.',
        problem: 'Fragmented enterprise operations & manual request triage.',
        solution: 'One workspace for people, policies, and intelligent operations.',
        architecture: 'Tenant-isolated Convex backend with scheduled Gemini evaluation.',
        techStack: 'Verified frontend, Convex reactive database & AI stack.',
        results: 'Engineering takeaways across multi-tenancy & AI workflows.',
      },
      overview:
        'AIFlow Enterprise OS brings company onboarding, employee and department management, HR governance, policy definitions, request submissions, scheduled multi-agent AI evaluations, real-time analytics, and audit logs into one Convex-backed platform. Every domain table enforces company-scoped isolation using server-resolved tenant identifiers while keeping humans in the loop for final approval decisions.',
      overviewScreenshot: {
        id: 'aiflow-landing',
        src: '/assets/projects/aiflow/landing.webp',
        thumbSrc: '/assets/projects/aiflow/landing-thumb.webp',
        alt: 'AIFlow Enterprise OS Product Introduction',
        caption:
          'Landing Page — Introduces isolated company workspaces where employees, managers, and AI agents collaborate on operational requests.',
        width: 1600,
        height: 831,
      },
      problemStatement:
        'Internal operations routinely break down across disconnected spreadsheets, email threads, and ad-hoc chat approvals: employee and department rosters live separately from budget caps, company policies sit in static documents rather than request workflows, managers review incomplete requests manually, and post-decision logs lack traceable reasoning.',
      objectives: [
        'Enforce server-derived multi-tenant isolation across company workspaces provisioned via join codes.',
        'Model explicit Admin, HR, Manager, and Employee workflows across dedicated route hierarchies.',
        'Run structured multi-agent pre-screening (Policy, IT, Finance) with reliable deterministic fallbacks while reserving final approval authority for human reviewers.',
      ],
      proposedSolution:
        'When an employee submits a request, Convex writes the tenant-scoped record and immediately schedules processRequestWorkflow. Policy Agent, IT Agent (when relevant), Finance Agent, and System Synthesizer append structured reasoning and conflict flags—routing every request into manager_review so a human decision-maker approves or rejects before external actions fire.',
      featureShowcase: [
        {
          id: 'enterprise-workspace',
          sectionId: 'enterprise-workspace',
          navLabel: 'Enterprise Workspace',
          eyebrow: 'Workspace Provisioning & Multi-Tenancy',
          title: 'Join-code company onboarding & server-enforced tenant isolation.',
          description:
            'In convex/tenants.ts and convex/join.ts, founders provision a workspace (createCompany) and mint a unique uppercase join code while automatically receiving the admin role. Employees redeem the code during onboarding (/join), starting as employee until promoted by Admin or HR. Every query and mutation resolves tenantId strictly from the authenticated user via convex/lib/tenant.ts rather than client payloads, with permanent company deletion protected by exact company-name confirmation.',
          highlights: [
            'All domain tables (users, departments, policies, budgets, requests, agents, auditLogs) carry indexed tenantId keys',
            'Admins can copy or rotate company join codes inside Company Access (redacted in public display preview)',
            'Server helper getCallerTenantId prevents cross-tenant data access even on direct API calls',
          ],
          screenshot: {
            id: 'aiflow-preview',
            src: '/assets/projects/aiflow/preview.webp',
            thumbSrc: '/assets/projects/aiflow/preview-thumb.webp',
            alt: 'AIFlow Enterprise OS Admin Workspace Overview',
            caption:
              'Enterprise Admin Workspace — Unified launcher for Company Access, Employees, HR, Managers, Departments, Policies, Requests, AI Agents, Analytics, and Audit Trail.',
            width: 1600,
            height: 830,
          },
          secondaryScreenshot: {
            id: 'aiflow-company-access',
            src: '/assets/projects/aiflow/company-access.webp',
            thumbSrc: '/assets/projects/aiflow/company-access-thumb.webp',
            alt: 'AIFlow Company Access and Join Code Controls',
            caption:
              'Company Access — Join code management, regeneration, and workspace deletion safeguards (active join code safely redacted).',
            width: 1600,
            height: 837,
          },
        },
        {
          id: 'organization',
          sectionId: 'organization',
          navLabel: 'Organization',
          eyebrow: 'Organizational Hierarchy & RBAC',
          title: 'Dedicated workspaces for Admin, HR, Manager, and Employee roles.',
          description:
            'AIFlow implements four distinct role scopes enforced by RoleProtectedRoute in src/router.tsx and requireRole on Convex mutations. Administrators and HR manage employee directories, active status toggles, role promotions, departments, and department assignments, while managers oversee department team requests and pending approvals in their own Manager Dashboard.',
          highlights: [
            'Inline role promotion (Employee, Manager, HR), department assignment, and reporting manager binding inside Employees table',
            'Dedicated route trees and navigation configs for /admin, /hr, /manager, and /employee',
            'Department creation & removal with head assignments linking users, budgets, and manager queues',
          ],
          hierarchyNodes: [
            {
              role: 'Admin',
              route: '/admin',
              scope: 'Full company governance, join codes, roles, agents, analytics, policies & audits',
            },
            {
              role: 'HR',
              route: '/hr',
              scope: 'Employee directory, role promotions, departments, policies & request oversight',
            },
            {
              role: 'Manager',
              route: '/manager',
              scope: 'Department team queue, pending human approvals, request history & self-service',
            },
            {
              role: 'Employee',
              route: '/employee',
              scope: 'Submit leave/expense/IT/travel requests, inspect AI logs, and view company policies',
            },
          ],
          screenshot: {
            id: 'aiflow-employees',
            src: '/assets/projects/aiflow/employees.webp',
            thumbSrc: '/assets/projects/aiflow/employees-thumb.webp',
            alt: 'AIFlow Employee and Role Management Table',
            caption:
              'Employee Roster — Role selectors, department assignments, manager links, and account status toggles.',
            width: 1600,
            height: 842,
          },
          extraScreenshots: [
            {
              id: 'aiflow-hr-management',
              src: '/assets/projects/aiflow/hr-management.webp',
              thumbSrc: '/assets/projects/aiflow/hr-management-thumb.webp',
              alt: 'AIFlow HR Management Workspace',
              caption: 'HR Workspace — People, departments, requests, and company policy controls.',
              width: 1600,
              height: 839,
            },
            {
              id: 'aiflow-departments',
              src: '/assets/projects/aiflow/departments.webp',
              thumbSrc: '/assets/projects/aiflow/departments-thumb.webp',
              alt: 'AIFlow Departments Manager',
              caption: 'Departments — Company units (IT, HR, Finance, Operations, Marketing, Sales).',
              width: 1600,
              height: 839,
            },
            {
              id: 'aiflow-manager-dashboard',
              src: '/assets/projects/aiflow/manager-dashboard.webp',
              thumbSrc: '/assets/projects/aiflow/manager-dashboard-thumb.webp',
              alt: 'AIFlow Manager Dashboard View',
              caption: 'Manager Dashboard — Pending human approvals, SLA turnaround, and team roster.',
              width: 1600,
              height: 833,
            },
          ],
        },
        {
          id: 'policies',
          sectionId: 'policies',
          navLabel: 'Policies',
          eyebrow: 'Company Governance Rules',
          title: 'Structured JSON policy configuration linked to AI evaluation.',
          description:
            'Admins and HR create, toggle, and update categorized policies (Leave, Expense, Equipment, General) stored with structured JSON rules inside the Convex policies table. Active policies matching an incoming request type are queried automatically inside processRequestWorkflow.',
          highlights: [
            'Supports category selection, JSON rule editing, and active/inactive state toggles per company',
            'Employees and managers can inspect active read-only policies directly in their portals',
            'Prompt context passes matching active JSON rules to Policy Agent during evaluation',
          ],
          disclaimer:
            'Policy enforcement scope: When Gemini 1.5 Flash is enabled, active JSON policy objects are provided in the prompt context for reasoning. When running on the deterministic fallback path, Policy Agent checks rule keywords ("prohibit", "banned", "unauthorized") and a $5,000 missing-justification heuristic rather than parsing every custom numeric JSON field automatically.',
          screenshot: {
            id: 'aiflow-policies',
            src: '/assets/projects/aiflow/policies.webp',
            thumbSrc: '/assets/projects/aiflow/policies-thumb.webp',
            alt: 'AIFlow Company Policy Configuration Screen',
            caption:
              'Company Policies — Categorized Leave, Expense, Equipment, and General JSON rule definitions with active toggles.',
            width: 1600,
            height: 838,
          },
        },
        {
          id: 'ai-agents',
          sectionId: 'ai-agents',
          navLabel: 'AI Agents',
          eyebrow: 'Primary Technical Highlight · Multi-Agent Pipeline',
          title: 'Server-side Gemini 1.5 Flash agents with deterministic fallbacks.',
          description:
            'Rather than wrapping external agent frameworks like LangChain or CrewAI, convex/agentWorkflow.ts orchestrates three domain agents directly inside a scheduled Convex internalAction: Policy Agent, IT Agent (triggered for software/equipment or IT-keyword requests), and Finance Agent (checking department allocated-minus-spent budgets), followed by System Synthesizer. Each step calls Google gemini-1.5-flash:generateContent via server fetch when GEMINI_API_KEY is configured and seamlessly falls back to deterministic rules/budget math if the key is absent or unreachable.',
          highlights: [
            'Zero client-side AI secrets: Gemini API requests execute exclusively inside Convex server actions',
            'Conditional agent routing skips IT Agent for pure leave/travel items and checks remaining budget only on financial requests',
            'System Synthesizer detects agent disagreements (CONFLICT) versus aligned passes (READY_FOR_REVIEW) before manager handoff',
            'AI agents append structured reasoningLog recommendations only—never autonomously approving or rejecting final requests',
          ],
          fullWidth: true,
          screenshot: {
            id: 'aiflow-ai-agents',
            src: '/assets/projects/aiflow/ai-agents.webp',
            thumbSrc: '/assets/projects/aiflow/ai-agents-thumb.webp',
            alt: 'AIFlow AI Agent Orchestration Dashboard',
            caption:
              'AI Agent Orchestration — Live Policy, IT, Finance & System Synthesizer cards paired with timestamped Convex reasoning decisions.',
            width: 1600,
            height: 833,
          },
        },
        {
          id: 'workflows',
          sectionId: 'workflows',
          navLabel: 'Workflows',
          eyebrow: 'Request Management & Human Approvals',
          title: 'End-to-end request lifecycle with human-in-the-loop sign-off.',
          description:
            'Employees submit typed requests (leave, expense, equipment, software, travel, other) with amounts and justifications. After multi-agent evaluation transitions the status from policy_review and finance_review to manager_review, authorized human reviewers (Manager, HR, or Admin) inspect every AI reasoning entry and issue final approval or rejection. Post-approval externalActions optionally dispatch GitHub issues, Slack alerts, or Calendar events only when status === "approved".',
          highlights: [
            'Tracks eight explicit workflow states: pending, policy_review, finance_review, manager_review, approved, rejected, action_failed, completed',
            'Appends reviewer identity, decision, timestamp, and optional manager note cleanly into reasoningLog',
            'Safety gate blocks executeExternalAction unless a human reviewer explicitly approved the request (falls back to simulated links if optional webhook env vars are absent)',
          ],
          workflowSteps: [
            'Employee Request',
            'Policy · IT · Finance Agents',
            'System Synthesizer',
            'Human Manager Review',
            'Decision & Audit Sync',
          ],
          screenshot: {
            id: 'aiflow-requests',
            src: '/assets/projects/aiflow/requests.webp',
            thumbSrc: '/assets/projects/aiflow/requests-thumb.webp',
            alt: 'AIFlow Requests Table with Expanded AI Reasoning',
            caption:
              'Requests & Approvals — Expandable request rows revealing Policy Agent, Finance Agent, and System Synthesizer reasoning alongside human approval status.',
            width: 1600,
            height: 831,
          },
        },
        {
          id: 'analytics',
          sectionId: 'analytics',
          navLabel: 'Analytics',
          eyebrow: 'Operational Analytics',
          title: 'Real-time request, SLA, compliance, and budget metrics.',
          description:
            'Powered by convex/analytics.ts (getAdminAnalytics), Admin, HR, and Manager roles monitor live Convex metrics covering total, pending, approved, rejected, and failed requests, calculated average manager turnaround time (in hours), Policy Agent compliance rate, AI conflict counts, requested vs. approved spend against allocated budgets, member counts, and per-category breakdowns.',
          highlights: [
            'Computed directly from tenant-scoped Convex tables using reactive useQuery subscriptions',
            'Surfaces AI evaluation counts alongside conflict rates and human turnaround SLAs',
            'Reproduces metrics accurately across sample demonstration workspace records shown in the screenshot',
          ],
          screenshot: {
            id: 'aiflow-analytics',
            src: '/assets/projects/aiflow/analytics.webp',
            thumbSrc: '/assets/projects/aiflow/analytics-thumb.webp',
            alt: 'AIFlow Enterprise Analytics Dashboard',
            caption:
              'Enterprise Analytics — Live Convex totals for requests, SLA turnaround, AI agent status, category breakdown, and budget utilization (demonstration workspace data).',
            width: 1600,
            height: 833,
          },
        },
        {
          id: 'audit-trail',
          sectionId: 'audit-trail',
          navLabel: 'Audit Trail',
          eyebrow: 'Accountability & Traceability',
          title: 'Chronological operational logs and Notion synchronization.',
          description:
            'Every workspace milestone—company creation, join-code redemption/rotation, individual AI agent reasoning evaluations, manager approval/rejection decisions, and external execution outcomes—inserts an entry into the Convex auditLogs table. Optional api.notion.syncRequestToNotion actions also synchronize request reasoning summaries to a configured Notion database and record sync status.',
          highlights: [
            'Associates tenantId, descriptive action strings, actorId where applicable, and timestamps on each event',
            'Tracks Notion sync state (synced, failed, pending) with manual Sync All retry support',
          ],
          disclaimer:
            'Auditability boundary: auditLogs and Notion records provide searchable application-level traceability for workspace actions; they are not blockchain-backed immutable WORM ledgers and are not presented as compliant with formal regulatory standards (such as SOC 2 or ISO 27001).',
          screenshot: {
            id: 'aiflow-audit-trail',
            src: '/assets/projects/aiflow/audit-trail.webp',
            thumbSrc: '/assets/projects/aiflow/audit-trail-thumb.webp',
            alt: 'AIFlow Audit Trail and Notion Synchronization View',
            caption:
              'Audit Trail & Notion Sync — Searchable operational record linking workspace requests, decisions, and Notion sync states.',
            width: 1600,
            height: 826,
          },
        },
      ],
      architecture: {
        summary:
          'A reactive full-stack architecture uniting a role-routed React 19 + shadcn/ui SPA with a Convex backend that enforces tenantId isolation, runs scheduled Gemini 1.5 Flash evaluation pipelines with rule-based fallbacks, and gates optional external webhooks behind explicit human approvals.',
        diagramVariant: 'aiflow',
        components: [
          {
            name: 'React 19 + shadcn/ui Frontend',
            description:
              'Four protected role route trees (/admin, /hr, /manager, /employee) built with React Router DOM 7, Radix UI primitives, Tailwind CSS, and reactive Convex useQuery hooks.',
          },
          {
            name: 'Convex Multi-Tenant Auth & RBAC',
            description:
              '@convex-dev/auth identities bound server-side to tenantId and explicit roleValidator guards (admin, hr, manager, employee) inside convex/lib/tenant.ts.',
          },
          {
            name: 'Scheduled Multi-Agent Pipeline',
            description:
              'convex/agentWorkflow.ts coordinates Policy, IT, Finance, and System Synthesizer steps using Gemini 1.5 Flash REST inference plus deterministic budget/rule fallbacks.',
          },
          {
            name: 'Human-Gated Actions & Notion Audit',
            description:
              'Manager review transitions approved requests into optional GitHub, Slack, or Calendar webhooks alongside chronological Convex auditLogs and Notion page syncs.',
          },
        ],
      },
      categorizedTechStack: [
        {
          category: 'Frontend',
          items: [
            'React 19.1.1',
            'TypeScript 5.9.2',
            'Vite 7.1.4',
            'Tailwind CSS 3.4.17',
            'shadcn/ui (Radix UI)',
            'React Router DOM 7.8.2',
            'Recharts 3.1.2 & Lucide Icons',
          ],
        },
        {
          category: 'Backend & Database',
          items: [
            'Convex 1.42.3',
            'Convex Queries & Mutations',
            'Convex internalAction Scheduler',
            'Indexed Tenant Document Tables',
          ],
        },
        {
          category: 'Auth & Security',
          items: [
            '@convex-dev/auth 0.0.94',
            'Server-Side tenantId Resolution',
            'RoleProtectedRoute UI Guards',
            'Four-Role RBAC Guards',
          ],
        },
        {
          category: 'Artificial Intelligence & Deploy',
          items: [
            'Google Gemini 1.5 Flash REST API',
            'Deterministic Rule/Budget Fallback',
            'Notion API Sync + GitHub/Slack/Calendar Hooks',
            'Vercel (Frontend Hosting)',
          ],
        },
      ],
      screenshots: [
        {
          id: 'aiflow-preview',
          src: '/assets/projects/aiflow/preview.webp',
          thumbSrc: '/assets/projects/aiflow/preview-thumb.webp',
          alt: 'AIFlow Admin Workspace Overview',
          caption: 'Workspace Overview — Admin navigation hub across people, policies, AI agents, and audits.',
          width: 1600,
          height: 830,
        },
        {
          id: 'aiflow-landing',
          src: '/assets/projects/aiflow/landing.webp',
          thumbSrc: '/assets/projects/aiflow/landing-thumb.webp',
          alt: 'AIFlow Product Landing Page',
          caption: 'Landing Page — Product overview and company creation entry.',
          width: 1600,
          height: 831,
        },
        {
          id: 'aiflow-company-access',
          src: '/assets/projects/aiflow/company-access.webp',
          thumbSrc: '/assets/projects/aiflow/company-access-thumb.webp',
          alt: 'AIFlow Company Access Controls',
          caption: 'Company Access — Workspace join code controls (code redacted for privacy) and deletion guard.',
          width: 1600,
          height: 837,
        },
        {
          id: 'aiflow-employees',
          src: '/assets/projects/aiflow/employees.webp',
          thumbSrc: '/assets/projects/aiflow/employees-thumb.webp',
          alt: 'AIFlow Employee Directory and Role Promotion',
          caption: 'Employees — Role assignment, department mapping, and manager binding.',
          width: 1600,
          height: 842,
        },
        {
          id: 'aiflow-hr-management',
          src: '/assets/projects/aiflow/hr-management.webp',
          thumbSrc: '/assets/projects/aiflow/hr-management-thumb.webp',
          alt: 'AIFlow HR Management Workspace',
          caption: 'HR Workspace — Employee, department, policy, and request supervision.',
          width: 1600,
          height: 839,
        },
        {
          id: 'aiflow-departments',
          src: '/assets/projects/aiflow/departments.webp',
          thumbSrc: '/assets/projects/aiflow/departments-thumb.webp',
          alt: 'AIFlow Departments Manager',
          caption: 'Departments — Company division organization.',
          width: 1600,
          height: 839,
        },
        {
          id: 'aiflow-manager-dashboard',
          src: '/assets/projects/aiflow/manager-dashboard.webp',
          thumbSrc: '/assets/projects/aiflow/manager-dashboard-thumb.webp',
          alt: 'AIFlow Manager Dashboard',
          caption: 'Manager Dashboard — Pending human approvals and department roster.',
          width: 1600,
          height: 833,
        },
        {
          id: 'aiflow-policies',
          src: '/assets/projects/aiflow/policies.webp',
          thumbSrc: '/assets/projects/aiflow/policies-thumb.webp',
          alt: 'AIFlow Company Policies Manager',
          caption: 'Policies — Categorized JSON rules linked to Policy Agent prompt evaluation.',
          width: 1600,
          height: 838,
        },
        {
          id: 'aiflow-ai-agents',
          src: '/assets/projects/aiflow/ai-agents.webp',
          thumbSrc: '/assets/projects/aiflow/ai-agents-thumb.webp',
          alt: 'AIFlow AI Agent Orchestration Dashboard',
          caption: 'AI Agents — Policy, IT, Finance & System Synthesizer pipeline with live reasoning stream.',
          width: 1600,
          height: 833,
        },
        {
          id: 'aiflow-requests',
          src: '/assets/projects/aiflow/requests.webp',
          thumbSrc: '/assets/projects/aiflow/requests-thumb.webp',
          alt: 'AIFlow Request Approval Log',
          caption: 'Requests — Multi-agent reasoning trace paired with human manager approval state.',
          width: 1600,
          height: 831,
        },
        {
          id: 'aiflow-analytics',
          src: '/assets/projects/aiflow/analytics.webp',
          thumbSrc: '/assets/projects/aiflow/analytics-thumb.webp',
          alt: 'AIFlow Enterprise Analytics View',
          caption: 'Analytics — Real-time request distributions, SLAs, and AI evaluation totals.',
          width: 1600,
          height: 833,
        },
        {
          id: 'aiflow-audit-trail',
          src: '/assets/projects/aiflow/audit-trail.webp',
          thumbSrc: '/assets/projects/aiflow/audit-trail-thumb.webp',
          alt: 'AIFlow Audit Trail and Notion Sync',
          caption: 'Audit Trail — Workspace action history and Notion synchronization tracking.',
          width: 1600,
          height: 826,
        },
      ],
      results: {
        summary:
          'AIFlow Enterprise OS demonstrates how multi-tenant RBAC, organizational hierarchy modeling, policy/budget data, and asynchronous Gemini 1.5 Flash pre-screening can coexist cleanly inside a Convex reactive application without surrendering final human accountability.',
        learnings: [
          'Deriving tenantId strictly inside server helpers (getCallerTenantId, requireRole) prevents client-tampered cross-company queries across shared database tables.',
          'Pairing external LLM API evaluation (Gemini 1.5 Flash) with deterministic rule and remaining-budget fallbacks keeps the approval pipeline operational even when external AI keys are absent or throttled.',
          'Enforcing an explicit human approval gate (manager_review -> approved) prior to external webhooks preserves organizational control and clear audit accountability.',
        ],
      },
    },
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

