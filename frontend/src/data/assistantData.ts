import type { SuggestedQuestion } from '../applications/AIAssistant/assistant.types';
import { CONTACT_CONFIG } from './contact';

export const SUGGESTED_QUESTIONS: SuggestedQuestion[] = [
  {
    id: 'about',
    question: 'Tell me about Pranav.',
    shortLabel: 'About Pranav',
    iconName: 'user',
  },
  {
    id: 'tech',
    question: 'What technologies does he work with?',
    shortLabel: 'Tech Stack',
    iconName: 'code',
  },
  {
    id: 'projects',
    question: 'Show me his best projects.',
    shortLabel: 'Projects',
    iconName: 'folder',
  },
  {
    id: 'achievements',
    question: 'What are his achievements?',
    shortLabel: 'Achievements',
    iconName: 'award',
  },
  {
    id: 'contact',
    question: 'How can I contact him?',
    shortLabel: 'Contact',
    iconName: 'mail',
  },
];

export const INITIAL_WELCOME_MESSAGE = 
  "👋 Hi there! I'm Pranav's AI Assistant. Welcome to the AI Lab! I can answer questions about Pranav's engineering background, technical stack, projects, competitive achievements, and contact channels.\n\nWhat would you like to explore?";

export const KNOWLEDGE_BASE_RESPONSES = {
  about: 
    "**Pranav Mathur** is a passionate Software Developer and Full-Stack Engineer.\n\n" +
    "• **Education:** ABES Engineering College\n" +
    "• **Branch:** Electrical and Computer Engineering (ELCE)\n" +
    "• **Focus:** Building high-performance web applications, interactive software experiences, and exploring modern AI integrations.\n\n" +
    "Pranav combines structured systems engineering with refined UI/UX design.",

  tech:
    "Pranav works across the modern full-stack TypeScript ecosystem:\n\n" +
    "• **Frontend:** React 19, TypeScript, Tailwind CSS v4, Framer Motion, Vite, Lucide React\n" +
    "• **Backend:** Node.js, Express.js, TypeScript, REST APIs\n" +
    "• **Database:** MongoDB Atlas, Mongoose\n" +
    "• **Engineering Practices:** Strict typing, reusable architecture, accessible semantics (WCAG), and responsive interface engineering.",

  projects:
    "Here are highlights from Pranav's portfolio:\n\n" +
    "1. **macOS Developer Portfolio 2.0 (Current Project):**\n" +
    "   A browser-based personal desktop environment inspired by macOS Sonoma/Sequoia. Features fixed translucent menu bar, functional Control Center with theme & brightness controls, verified Developer Profile widget, and this interactive AI Lab.\n\n" +
    "2. **Full-Stack & Hackathon Solutions:**\n" +
    "   Production-ready web applications and innovative hackathon prototypes.\n\n" +
    "Explore all repositories and code on GitHub: **github.com/Pranav0331**",

  achievements:
    "Pranav's verified competitive and academic achievements:\n\n" +
    "⭐ **3★ CodeChef:** Demonstrated competitive programming problem-solving skills.\n" +
    "🏆 **Hackathon Runner-up:** Secured 2nd place at the Cognitive Chaos Hackathon.\n" +
    "🎯 **Smart India Hackathon (SIH) Selection:** Selected at the competitive college level for national innovation challenges.",

  contact:
    "You can reach out to Pranav directly through:\n\n" +
    `• **Email:** ${CONTACT_CONFIG.recipientEmail}\n` +
    "• **GitHub:** https://github.com/Pranav0331\n" +
    "• **LinkedIn:** https://www.linkedin.com/in/pranavmathur31/\n" +
    "• **Quick Connect:** Click the **Let's Connect** button on the desktop profile widget or open **Contact** from the Dock!\n\n" +
    "He is open to internships, full-time engineering roles, and collaborative projects.",

  greeting:
    "Hello! Great to meet you! Feel free to ask about Pranav's technical background, projects, skill set, or achievements. You can also pick any of the quick prompt cards below.",

  fallback:
    "I currently operate in **Offline Knowledge Base Demo Mode** based on verified portfolio data.\n\n" +
    "I can tell you about:\n" +
    "• Pranav's background & education (`About`)\n" +
    "• Languages, frameworks & libraries (`Skills`)\n" +
    "• Key software projects (`Projects`)\n" +
    "• Competitive milestones (`Achievements`)\n" +
    "• Direct social & professional channels (`Contact`)\n\n" +
    "Try clicking one of the suggested questions below!",
};

/**
 * Smart response matcher for the frontend AI Lab demo
 */
export function getAssistantResponse(query: string): string {
  const normalized = query.toLowerCase().trim();

  // 1. Direct Greetings
  if (/^(hi|hello|hey|greetings|howdy|sup)\b/i.test(normalized)) {
    return KNOWLEDGE_BASE_RESPONSES.greeting;
  }

  // 2. About / Bio / Education
  if (
    normalized.includes('about') ||
    normalized.includes('who is') ||
    normalized.includes('college') ||
    normalized.includes('education') ||
    normalized.includes('abes') ||
    normalized.includes('branch') ||
    normalized.includes('elce') ||
    normalized.includes('tell me about pranav')
  ) {
    return KNOWLEDGE_BASE_RESPONSES.about;
  }

  // 3. Technologies / Skills / Stack
  if (
    normalized.includes('tech') ||
    normalized.includes('skill') ||
    normalized.includes('stack') ||
    normalized.includes('language') ||
    normalized.includes('framework') ||
    normalized.includes('react') ||
    normalized.includes('node') ||
    normalized.includes('typescript') ||
    normalized.includes('what technologies')
  ) {
    return KNOWLEDGE_BASE_RESPONSES.tech;
  }

  // 4. Projects / Work / Portfolio
  if (
    normalized.includes('project') ||
    normalized.includes('portfolio') ||
    normalized.includes('build') ||
    normalized.includes('work') ||
    normalized.includes('show me his best projects')
  ) {
    return KNOWLEDGE_BASE_RESPONSES.projects;
  }

  // 5. Achievements / CodeChef / Hackathon / SIH
  if (
    normalized.includes('achievement') ||
    normalized.includes('codechef') ||
    normalized.includes('hackathon') ||
    normalized.includes('sih') ||
    normalized.includes('award') ||
    normalized.includes('star') ||
    normalized.includes('runner') ||
    normalized.includes('what are his achievements')
  ) {
    return KNOWLEDGE_BASE_RESPONSES.achievements;
  }

  // 6. Contact / Email / LinkedIn / Hire / Socials
  if (
    normalized.includes('contact') ||
    normalized.includes('email') ||
    normalized.includes('hire') ||
    normalized.includes('linkedin') ||
    normalized.includes('github') ||
    normalized.includes('reach') ||
    normalized.includes('connect') ||
    normalized.includes('how can i contact')
  ) {
    return KNOWLEDGE_BASE_RESPONSES.contact;
  }

  // Default fallback guidance
  return KNOWLEDGE_BASE_RESPONSES.fallback;
}

