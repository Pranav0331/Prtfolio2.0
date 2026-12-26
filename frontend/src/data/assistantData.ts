import type { SuggestedQuestion, AssistantAction } from '../applications/AIAssistant/assistant.types';
import { PROJECTS_DATA } from './projects';
import { SKILL_CATEGORIES, SKILLS_DATA } from './skills';
import { EXPERIENCE_DATA, EXPERIENCE_SUMMARY } from './experience';
import {
  HACKATHON_EVENTS,
  WORKSHOP_CERTIFICATES,
  COURSE_CERTIFICATES,
  ACHIEVEMENT_SUMMARY_COUNTS,
} from './achievements';
import { PROFILE_DATA } from './profile';
import { EDUCATION_DATA } from './education';
import { CONTACT_CONFIG } from './contact';
import { RESUME_CONFIG } from './resume';

export interface AssistantReply {
  text: string;
  actions?: AssistantAction[];
}

export const SUGGESTED_QUESTIONS: SuggestedQuestion[] = [
  {
    id: 'projects',
    question: 'Show me his best projects.',
    shortLabel: 'Projects',
    iconName: 'folder',
  },
  {
    id: 'tech',
    question: 'What are his technical skills?',
    shortLabel: 'Tech Stack',
    iconName: 'code',
  },
  {
    id: 'experience',
    question: 'Where has Pranav worked?',
    shortLabel: 'Experience',
    iconName: 'briefcase',
  },
  {
    id: 'achievements',
    question: 'What are his achievements?',
    shortLabel: 'Achievements',
    iconName: 'award',
  },
  {
    id: 'about',
    question: 'Tell me about Pranav.',
    shortLabel: 'About Pranav',
    iconName: 'user',
  },
  {
    id: 'contact',
    question: 'How can I contact Pranav?',
    shortLabel: 'Contact',
    iconName: 'mail',
  },
];

export const INITIAL_WELCOME_MESSAGE =
  "Hi! I'm Pranav's portfolio assistant. Ask me about his five featured projects, technical skills, internships, achievements, education, resume, or contact details.";

/**
 * Concise single-sentence summaries (10-20 words) aligned to Projects Explorer.
 */
const PROJECT_DISPLAY_META: Record<
  string,
  { displayName: string; summaryLine: string }
> = {
  taskflow: {
    displayName: 'TaskFlow',
    summaryLine:
      'Full-stack productivity workspace uniting task management, calendar scheduling, notes, analytics, and Web Push reminders.',
  },
  'portfolio-pro': {
    displayName: 'Portfolio Pro',
    summaryLine:
      'Multi-market financial analytics and simulated trading platform with quantitative risk models and algorithmic evaluation.',
  },
  verifi: {
    displayName: 'Verifi',
    summaryLine:
      'Decentralized digital identity platform combining browser cryptography, verifiable credentials, QR sharing, and Sepolia anchoring.',
  },
  aiflow: {
    displayName: 'AIFlow Enterprise OS',
    summaryLine:
      'Multi-tenant enterprise operations platform uniting role workflows, policies, scheduled Gemini evaluations, analytics, and audits.',
  },
  'sentiment-analysis': {
    displayName: 'eConsult AI — Sentiment Analysis',
    summaryLine:
      'Interactive SIH 2025 frontend prototype classifying public feedback with word clouds and trend charts.',
  },
};

export const PROJECT_LINK_TARGETS: { label: string; projectId: string }[] = [
  { label: 'TaskFlow', projectId: 'taskflow' },
  { label: 'Portfolio Pro', projectId: 'portfolio-pro' },
  { label: 'Verifi', projectId: 'verifi' },
  { label: 'AIFlow Enterprise OS', projectId: 'aiflow' },
  { label: 'eConsult AI — Sentiment Analysis', projectId: 'sentiment-analysis' },
  { label: 'eConsult AI', projectId: 'sentiment-analysis' },
];

function buildProjectsListReply(): AssistantReply {
  const lines = PROJECTS_DATA.map((project, index) => {
    const meta = PROJECT_DISPLAY_META[project.id];
    const displayName = meta?.displayName || project.name;
    const summaryLine = meta?.summaryLine || project.description;
    return `${index + 1}. **${displayName}** — ${summaryLine}`;
  });

  return {
    text:
      `Here are Pranav's **${PROJECTS_DATA.length} featured projects**:\n\n` +
      `${lines.join('\n')}\n\n` +
      'Click any project name above or open **Projects Explorer** to view full case studies and source links.',
    actions: [{ type: 'open-projects', label: 'Open Projects Explorer' }],
  };
}

function buildSingleProjectReply(projectId: string, query: string): AssistantReply {
  const project = PROJECTS_DATA.find((p) => p.id === projectId);
  if (!project) {
    return buildProjectsListReply();
  }

  const meta = PROJECT_DISPLAY_META[project.id];
  const displayName = meta?.displayName || project.name;
  const wantsDetailed =
    /\b(detail|deep|architecture|feature|features|tech|stack|how|implement|explain|research|paper|roadmap|github|repo|live|demo|link)\b/i.test(
      query
    );

  const stackText =
    project.caseStudy?.coreStackSummary || project.technologies.slice(0, 6).join(' · ');

  const linksLines: string[] = [];
  if (project.links.github) {
    linksLines.push(`• **GitHub:** ${project.links.github}`);
  }
  if (project.links.liveDemo) {
    linksLines.push(`• **Live Demo:** ${project.links.liveDemo}`);
  }

  // Build project-specific accuracy notes
  let projectSpecificNote = '';
  if (project.id === 'verifi') {
    projectSpecificNote =
      '• **Current Scope:** Core W3C `did:key` creation, P-256 credential signing, QR verification, WebAuthn/Clerk auth, and Sepolia `AnchorRegistry.sol` hash anchoring run inside Verifi. External third-party website integration and relying-party SDKs are **not implemented yet** and are documented under the Future Roadmap.';
  } else if (project.id === 'portfolio-pro' && project.caseStudy?.researchPaper) {
    const paper = project.caseStudy.researchPaper;
    projectSpecificNote = `• **Research Documentation:** Companion **${paper.status}** ("${paper.title}", ${paper.pageCount} pages) is included inside the case study.`;
  } else if (project.id === 'sentiment-analysis') {
    projectSpecificNote =
      '• **Implementation Scope:** Runs strictly client-side as a Smart India Hackathon 2025 frontend prototype (lexicon matching, stop-word frequency counts, predefined summary mockups, Recharts visualizations) with no connected backend ML/LLM API.';
  } else if (project.id === 'aiflow') {
    projectSpecificNote =
      '• **AI & Isolation:** Enforces server-side `tenantId` isolation in Convex, 4-role RBAC (Admin, HR, Manager, Employee), scheduled Gemini 1.5 Flash evaluation pipelines with rule fallbacks, and explicit human approval gates.';
  } else if (project.id === 'taskflow') {
    projectSpecificNote =
      '• **Implementation:** React 18 SPA paired with a user-scoped Express REST API, MongoDB Atlas (`$facet` analytics), Brevo OTP + Google OAuth 2.0 + JWT auth, and VAPID Web Push + 15-minute Node Cron reminders.';
  }

  const featureBullets = (project.keyFeatures ?? [])
    .slice(0, wantsDetailed ? 4 : 3)
    .map((f) => `• ${f}`)
    .join('\n');

  const introDesc = wantsDetailed
    ? project.detailedDescription ?? project.description
    : project.description;

  const text =
    `**${displayName}** (${project.status})\n` +
    `${introDesc}\n\n` +
    `**Key Capabilities:**\n${featureBullets}\n\n` +
    `**Tech Stack:** ${stackText}\n` +
    (projectSpecificNote ? `${projectSpecificNote}\n` : '') +
    (linksLines.length > 0 ? `${linksLines.join('\n')}` : '');

  return {
    text: text.trim(),
    actions: [
      {
        type: 'open-case-study',
        label: `Open ${project.name} Case Study`,
        projectId: project.id,
      },
      { type: 'open-projects', label: 'Open Projects Explorer' },
    ],
  };
}

function buildSkillsReply(query: string): AssistantReply {
  const normalized = query.toLowerCase();
  const matchedCategory = SKILL_CATEGORIES.find(
    (cat) =>
      normalized.includes(cat.shortLabel.toLowerCase()) ||
      normalized.includes(cat.label.toLowerCase())
  );

  if (matchedCategory) {
    const items = SKILLS_DATA.filter((s) => s.category === matchedCategory.id).map(
      (s) => s.name
    );
    return {
      text:
        `**${matchedCategory.label} (${items.length}):**\n` +
        `${items.join(' · ')}\n\n` +
        `Explore all **${SKILLS_DATA.length} verified technologies** across ${SKILL_CATEGORIES.length} categories in **Skills**.`,
      actions: [{ type: 'open-app', label: 'Open Skills', appId: 'skills' }],
    };
  }

  const lines = SKILL_CATEGORIES.map((cat) => {
    const items = SKILLS_DATA.filter((s) => s.category === cat.id).map((s) => s.name);
    return `• **${cat.label} (${items.length}):** ${items.join(', ')}`;
  });

  return {
    text:
      `Pranav works with **${SKILLS_DATA.length} verified technologies** across **${SKILL_CATEGORIES.length} categories**:\n\n` +
      lines.join('\n'),
    actions: [{ type: 'open-app', label: 'Open Skills', appId: 'skills' }],
  };
}

function buildExperienceReply(): AssistantReply {
  const entries = EXPERIENCE_DATA.map(
    (exp) =>
      `• **${exp.role} — ${exp.organization}** (${exp.period} · ${exp.duration} · ${exp.workplaceType} · ${exp.status})\n` +
      `  ${exp.description}`
  );

  return {
    text:
      `Pranav has completed **${EXPERIENCE_SUMMARY.totalExperiences} internships** (**${EXPERIENCE_SUMMARY.combinedMonths} months** total):\n\n` +
      entries.join('\n\n'),
    actions: [{ type: 'open-app', label: 'Open Experience', appId: 'experience' }],
  };
}

function buildAchievementsReply(): AssistantReply {
  const highlights = PROFILE_DATA.achievements.map(
    (item) => `• **${item.value}** — ${item.label}`
  );
  const hackathons = HACKATHON_EVENTS.map((ev) => `${ev.title} (${ev.statusLabel})`);
  const featuredWorkshops = WORKSHOP_CERTIFICATES.map((w) => w.title);
  const featuredCourses = COURSE_CERTIFICATES.slice(0, 5).map((c) => c.title);

  return {
    text:
      `Pranav's verified achievements (**${ACHIEVEMENT_SUMMARY_COUNTS.hackathons} hackathons**, **${ACHIEVEMENT_SUMMARY_COUNTS.workshops} workshops**, and **${ACHIEVEMENT_SUMMARY_COUNTS.courses} courses & certifications** — ${ACHIEVEMENT_SUMMARY_COUNTS.totalCertificates} certificates total):\n\n` +
      `${highlights.join('\n')}\n\n` +
      `• **Hackathons (${HACKATHON_EVENTS.length}):** ${hackathons.join('; ')}\n` +
      `• **Workshops (${WORKSHOP_CERTIFICATES.length}):** ${featuredWorkshops.join(', ')}\n` +
      `• **Courses (${COURSE_CERTIFICATES.length}):** ${featuredCourses.join(', ')}, and more.`,
    actions: [{ type: 'open-app', label: 'Open Achievements', appId: 'achievements' }],
  };
}

function buildAboutReply(): AssistantReply {
  const socialSummary = PROFILE_DATA.socialLinks
    .filter((s) => s.url && s.url !== '#')
    .map((s) => `• **${s.name}:** ${s.url}`)
    .join('\n');

  return {
    text:
      `**${PROFILE_DATA.name}** — ${PROFILE_DATA.designation}\n\n` +
      `• **Education:** ${EDUCATION_DATA.institution} — ${EDUCATION_DATA.branch} (${EDUCATION_DATA.degree}, started 2024)\n` +
      `• **Focus:** ${PROFILE_DATA.intro.description}\n\n` +
      `**Verified Profiles:**\n${socialSummary}`,
    actions: [{ type: 'open-app', label: 'Open About Me', appId: 'about' }],
  };
}

function buildResumeReply(): AssistantReply {
  return {
    text:
      `**${RESUME_CONFIG.title}**\n\n` +
      `• **File:** ${RESUME_CONFIG.downloadFileName}\n` +
      `• **Updated:** ${RESUME_CONFIG.lastUpdated}\n` +
      `• You can inspect, zoom, print, or download his PDF resume directly inside the **Resume** app.`,
    actions: [{ type: 'open-app', label: 'Open Resume', appId: 'resume' }],
  };
}

function buildContactReply(): AssistantReply {
  const github = PROFILE_DATA.socialLinks.find((s) => s.id === 'github')?.url;
  const linkedin = PROFILE_DATA.socialLinks.find((s) => s.id === 'linkedin')?.url;
  const leetcode = PROFILE_DATA.socialLinks.find((s) => s.id === 'leetcode')?.url;

  return {
    text:
      `You can reach **${CONTACT_CONFIG.recipientName}** (${CONTACT_CONFIG.location}) through:\n\n` +
      `• **Email:** ${CONTACT_CONFIG.recipientEmail}\n` +
      (github ? `• **GitHub:** ${github}\n` : '') +
      (linkedin ? `• **LinkedIn:** ${linkedin}\n` : '') +
      (leetcode ? `• **LeetCode:** ${leetcode}\n` : '') +
      `• **Availability:** ${CONTACT_CONFIG.availabilityStatus}`,
    actions: [{ type: 'open-app', label: 'Open Contact', appId: 'contact' }],
  };
}

export const KNOWLEDGE_BASE_RESPONSES = {
  about: buildAboutReply().text,
  tech: buildSkillsReply('').text,
  projects: buildProjectsListReply().text,
  experience: buildExperienceReply().text,
  achievements: buildAchievementsReply().text,
  resume: buildResumeReply().text,
  contact: buildContactReply().text,
  greeting:
    "Hello! Ask me about Pranav's five projects, technical skills, internship experience, achievements, education, resume, or contact details.",
  unavailable:
    "That information isn't included in Pranav's verified portfolio data. Ask about his **five projects**, **technical skills**, **internships**, **achievements**, **education**, **resume**, or **contact details**, or pick a topic below.",
};

/**
 * Matches user queries to verified portfolio knowledge-base replies & navigation actions.
 */
export function getAssistantReply(query: string): AssistantReply {
  const normalized = query.toLowerCase().trim();

  // 1. Direct Greetings
  if (/^(hi|hello|hey|greetings|howdy|sup)\b/i.test(normalized)) {
    return { text: KNOWLEDGE_BASE_RESPONSES.greeting };
  }

  // 2. Removed / Unavailable details guard (never fabricate answers)
  if (
    /\b(aftershock|sticky\s*notes|music\s*player|cgpa|gpa|percentage|rank|ranking|graduation\s*(date|year)|phone\s*number|salary)\b/i.test(
      normalized
    )
  ) {
    return {
      text: KNOWLEDGE_BASE_RESPONSES.unavailable,
      actions: [{ type: 'open-projects', label: 'Open Projects Explorer' }],
    };
  }

  // 3. Individual Specific Project Matches (checked before generic "projects" list)
  if (/\btaskflow\b|\btask\s*manager\b/i.test(normalized)) {
    return buildSingleProjectReply('taskflow', normalized);
  }
  if (/\bportfolio\s*pro\b|\bstock\s*market\b|\bfintech\b|\bresearch\s*paper\b/i.test(normalized)) {
    return buildSingleProjectReply('portfolio-pro', normalized);
  }
  if (/\bverifi\b|\bblockchain\b|\bcredential|\bdid\b|\bsepolia\b/i.test(normalized)) {
    return buildSingleProjectReply('verifi', normalized);
  }
  if (/\baiflow\b|\benterprise\s*os\b/i.test(normalized)) {
    return buildSingleProjectReply('aiflow', normalized);
  }
  if (/\beconsult\b|\bsentiment\b|\beconsultation\b/i.test(normalized)) {
    return buildSingleProjectReply('sentiment-analysis', normalized);
  }

  // 4. Experience / Internships
  if (
    /\b(experience|worked|work\s*history|intern|internship|internships|inamigos|meraken|company|companies|career)\b/i.test(
      normalized
    )
  ) {
    return buildExperienceReply();
  }

  // 5. All Featured Projects List
  if (
    /\b(project|projects|built|portfolio\s*projects|featured\s*projects|best\s*projects)\b/i.test(
      normalized
    )
  ) {
    return buildProjectsListReply();
  }

  // 6. Technical Skills / Stack
  if (
    /\b(skill|skills|tech|technology|technologies|stack|language|languages|framework|frameworks|convex|notion|database|databases|frontend|backend|tools)\b/i.test(
      normalized
    )
  ) {
    return buildSkillsReply(normalized);
  }

  // 7. Achievements / Hackathons / Certifications
  if (
    /\b(achievement|achievements|codechef|hackathon|hackathons|sih|award|awards|certificate|certificates|certification|workshop|workshops|course|courses|runner)\b/i.test(
      normalized
    )
  ) {
    return buildAchievementsReply();
  }

  // 8. Resume / CV
  if (/\b(resume|cv|pdf)\b/i.test(normalized)) {
    return buildResumeReply();
  }

  // 9. Contact / Socials / Hire
  if (
    /\b(contact|email|mail|hire|linkedin|github|leetcode|hackerrank|reach|connect)\b/i.test(
      normalized
    )
  ) {
    return buildContactReply();
  }

  // 10. About / Education / Bio
  if (
    /\b(about|who\s*is|pranav|college|education|abes|branch|elce|journey|background)\b/i.test(
      normalized
    )
  ) {
    return buildAboutReply();
  }

  return { text: KNOWLEDGE_BASE_RESPONSES.unavailable };
}

export function getAssistantResponse(query: string): string {
  return getAssistantReply(query).text;
}
