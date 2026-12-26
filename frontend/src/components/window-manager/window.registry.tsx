import React, { Suspense, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  Compass,
  UserCheck,
  FolderGit2,
  Terminal as TerminalIcon,
  Bot,
  StickyNote as NotesIcon,
  Cpu,
  Briefcase,
  FileText,
  Mail,
  GraduationCap,
  Award,
  ExternalLink,
  Settings,
} from 'lucide-react';
import type { AppRegistration, WindowContentProps, AppId } from '../../types/window.types';
import { ProjectsExplorer } from '../../applications/Projects/ProjectsExplorer';

const CaseStudyView = React.lazy(
  () => import('../../applications/Projects/case-study/CaseStudyView')
);
const SystemSettingsApp = React.lazy(
  () => import('../../applications/SystemSettings/SystemSettingsApp')
);
const AchievementsApp = React.lazy(
  () => import('../../applications/Achievements/AchievementsApp')
);
const ExperienceApp = React.lazy(
  () => import('../../applications/Experience/ExperienceApp')
);
import { PROJECTS_DATA } from '../../data/projects';
import { useWindowManager } from '../../hooks/useWindowManager';
import { AILabWindow } from '../../applications/AIAssistant/AILabWindow';
import { NotesWindow } from '../../applications/Notes/NotesWindow';
import { TerminalModal } from '../dock/TerminalModal';
import { AboutApp } from '../../applications/About';
import { SkillsApp } from '../../applications/Skills';
import { ResumeApp } from '../../applications/Resume';
import { ContactApp } from '../../applications/Contact';
import { PROFILE_DATA } from '../../data/profile';
import { ProfileAvatar } from '../shared/ProfileAvatar';
import { SocialIcon } from '../shared/SocialIcon';

// 1. Projects App Content (Finder Explorer + Full-Screen Case Study)
const ProjectsContent: React.FC<WindowContentProps> = ({ onClose }) => {
  const { activeCaseStudyId, openProjectCaseStudy, closeProjectCaseStudy } = useWindowManager();
  const activeCaseStudyProject = useMemo(
    () =>
      activeCaseStudyId
        ? PROJECTS_DATA.find((p) => p.id === activeCaseStudyId) ?? null
        : null,
    [activeCaseStudyId]
  );

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className={activeCaseStudyProject ? 'hidden h-full w-full' : 'h-full w-full'}>
        <ProjectsExplorer
          isOpen={true}
          onClose={onClose}
          embedded={true}
          onSelectProject={(projectId) => {
            if (projectId) openProjectCaseStudy(projectId);
          }}
        />
      </div>

      <AnimatePresence mode="wait">
        {activeCaseStudyProject && (
          <Suspense
            fallback={
              <div className="flex h-full w-full items-center justify-center bg-[#F8F8F7] dark:bg-[#121212] text-xs font-medium text-[#737373]">
                Loading case study...
              </div>
            }
          >
            <CaseStudyView
              key={activeCaseStudyProject.id}
              project={activeCaseStudyProject}
              allProjects={PROJECTS_DATA}
              onBack={closeProjectCaseStudy}
              onSelectProject={(projectId) => openProjectCaseStudy(projectId)}
            />
          </Suspense>
        )}
      </AnimatePresence>
    </div>
  );
};

// 2. AI Lab App Content
const AILabContent: React.FC<WindowContentProps> = ({ onClose }) => {
  return <AILabWindow isOpen={true} onClose={onClose} embedded={true} />;
};

// 3. Notes App Content
const NotesContent: React.FC<WindowContentProps> = ({ onClose }) => {
  return <NotesWindow isOpen={true} onClose={onClose} embedded={true} />;
};

// 5. Terminal App Content
const TerminalContent: React.FC<WindowContentProps> = ({ onClose }) => {
  return <TerminalModal isOpen={true} onClose={onClose} embedded={true} />;
};

// 6. About App Content (Step 11)
const AboutContent: React.FC<WindowContentProps> = ({ onClose }) => {
  return <AboutApp isOpen={true} onClose={onClose} embedded={true} />;
};

// Finder Content points to About Me
const FinderContent: React.FC<WindowContentProps> = ({ onClose }) => {
  return <AboutApp isOpen={true} onClose={onClose} embedded={true} />;
};

// 7. Profile App Content
const ProfileContent: React.FC<WindowContentProps> = () => {
  return (
    <div className="p-6 space-y-6 text-slate-900 dark:text-white overflow-y-auto max-h-full">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 pb-4 border-b border-black/10 dark:border-[#2A2A2A]">
        <ProfileAvatar
          className="h-20 w-20 rounded-2xl shadow-xl ring-2 ring-black/10 dark:ring-white/20 shrink-0"
          fallbackTextClassName="text-2xl font-black"
        />
        <div className="text-center sm:text-left space-y-1">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">{PROFILE_DATA.name}</h2>
            <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full ring-1 ring-emerald-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
              Available
            </span>
          </div>
          <p className="text-xs text-blue-600 dark:text-[#0A84FF] font-medium">{PROFILE_DATA.designation}</p>
          <p className="text-xs text-slate-600 dark:text-[#A1A1AA] flex items-center justify-center sm:justify-start gap-1">
            <GraduationCap className="h-3.5 w-3.5 text-slate-500 dark:text-[#8E8E93]" />
            {PROFILE_DATA.education.institution} • {PROFILE_DATA.education.branch}
          </p>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 pt-2">
            {PROFILE_DATA.socialLinks
              .filter((link) => !link.disabled && link.url && link.url !== '#')
              .map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={link.tooltip}
                  aria-label={link.name}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#242424] dark:hover:bg-[#303030] text-[11px] font-medium text-slate-700 dark:text-[#F5F5F5] border border-slate-200 dark:border-[#383838] transition-colors"
                >
                  <SocialIcon type={link.iconName} className="h-3.5 w-3.5 text-slate-600 dark:text-[#A1A1AA]" />
                  <span>{link.name}</span>
                  <ExternalLink className="h-2.5 w-2.5 text-slate-400 dark:text-[#8E8E93]" />
                </a>
              ))}
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#8E8E93]">About Me</h3>
        <p className="text-xs sm:text-sm text-slate-700 dark:text-[#A1A1AA] leading-relaxed bg-slate-50 dark:bg-[#1C1C1E] p-4 rounded-xl border border-slate-200/80 dark:border-[#2A2A2A]">
          {PROFILE_DATA.intro.description}
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#8E8E93]">Highlights</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {PROFILE_DATA.achievements.map((item) => (
            <div
              key={item.id}
              className="p-3 rounded-xl bg-slate-50 dark:bg-[#1C1C1E] border border-slate-200/80 dark:border-[#383838] space-y-1"
            >
              <div className="flex items-center justify-between text-[11px] text-amber-600 dark:text-amber-400 font-semibold">
                <span>{item.badge}</span>
                <Award className="h-3.5 w-3.5" />
              </div>
              <p className="text-xs font-bold text-slate-900 dark:text-[#F5F5F5]">{item.value}</p>
              <p className="text-[11px] text-slate-600 dark:text-[#A1A1AA]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 8. Skills App Content (Step 11)
const SkillsContent: React.FC<WindowContentProps> = ({ onClose }) => {
  return <SkillsApp isOpen={true} onClose={onClose} embedded={true} />;
};

// 9. Experience App Content (Step 27 — Lazy-loaded)
const ExperienceContent: React.FC<WindowContentProps> = ({ onClose }) => {
  return (
    <Suspense
      fallback={
        <div className="flex h-full w-full items-center justify-center bg-[#FBFBFD] dark:bg-[#121212] text-xs font-medium text-neutral-500 dark:text-[#8E8E93]">
          Loading Experience...
        </div>
      }
    >
      <ExperienceApp isOpen={true} onClose={onClose} embedded={true} />
    </Suspense>
  );
};

// 10. Achievements App Content (Step 26B — Lazy-loaded)
const AchievementsContent: React.FC<WindowContentProps> = ({ onClose }) => {
  return (
    <Suspense
      fallback={
        <div className="flex h-full w-full items-center justify-center bg-[#FBFBFD] dark:bg-[#121212] text-xs font-medium text-neutral-500 dark:text-[#8E8E93]">
          Loading Achievements...
        </div>
      }
    >
      <AchievementsApp isOpen={true} onClose={onClose} embedded={true} />
    </Suspense>
  );
};

// 11. Resume Preview App Content (Step 13)
const ResumeContent: React.FC<WindowContentProps> = ({ onClose }) => {
  return <ResumeApp isOpen={true} onClose={onClose} embedded={true} />;
};

// 12. Contact Mail App Content (Step 14)
const ContactContent: React.FC<WindowContentProps> = ({ onClose }) => {
  return <ContactApp isOpen={true} onClose={onClose} embedded={true} />;
};

// 13. System Settings App Content (Step 22 — Lazy-loaded)
const SettingsContent: React.FC<WindowContentProps> = () => {
  return (
    <Suspense
      fallback={
        <div className="flex h-full w-full items-center justify-center bg-[#F5F5F7] dark:bg-[#121212] text-xs font-medium text-slate-500 dark:text-[#8E8E93]">
          Loading System Settings...
        </div>
      }
    >
      <SystemSettingsApp />
    </Suspense>
  );
};

export const APP_REGISTRY: Record<AppId, AppRegistration> = {
  about: {
    id: 'about',
    title: 'About Me',
    subtitle: 'Pranav Mathur — Engineering Student & Developer',
    icon: Compass,
    iconBgColor: 'bg-sky-500/20 text-sky-400 ring-sky-500/30',
    defaultWidth: 840,
    defaultHeight: 600,
    minWidth: 520,
    minHeight: 400,
    resizable: true,
    content: AboutContent,
  },
  finder: {
    id: 'finder',
    title: 'About Me',
    subtitle: 'Pranav Mathur — Engineering Student & Developer',
    icon: Compass,
    iconBgColor: 'bg-sky-500/20 text-sky-400 ring-sky-500/30',
    defaultWidth: 840,
    defaultHeight: 600,
    minWidth: 520,
    minHeight: 400,
    resizable: true,
    content: FinderContent,
  },
  profile: {
    id: 'profile',
    title: 'Developer Profile',
    subtitle: 'Full Stack & AI Engineer',
    icon: UserCheck,
    iconBgColor: 'bg-blue-500/20 text-blue-400 ring-blue-500/30',
    defaultWidth: 680,
    defaultHeight: 580,
    minWidth: 480,
    minHeight: 400,
    resizable: true,
    content: ProfileContent,
  },
  projects: {
    id: 'projects',
    title: 'Projects Explorer',
    subtitle: 'Finder Style',
    icon: FolderGit2,
    iconBgColor: 'bg-cyan-500/20 text-cyan-400 ring-cyan-500/30',
    defaultWidth: 880,
    defaultHeight: 620,
    minWidth: 580,
    minHeight: 440,
    resizable: true,
    content: ProjectsContent,
  },
  terminal: {
    id: 'terminal',
    title: 'Terminal',
    subtitle: 'zsh — 80x24',
    icon: TerminalIcon,
    iconBgColor: 'bg-emerald-500/20 text-emerald-400 ring-emerald-500/30',
    defaultWidth: 640,
    defaultHeight: 460,
    minWidth: 460,
    minHeight: 320,
    resizable: true,
    content: TerminalContent,
  },
  aiLab: {
    id: 'aiLab',
    title: 'AI Assistant',
    subtitle: "Pranav's AI Lab",
    icon: Bot,
    iconBgColor: 'bg-purple-500/20 text-purple-400 ring-purple-500/30',
    defaultWidth: 580,
    defaultHeight: 620,
    minWidth: 440,
    minHeight: 420,
    resizable: true,
    content: AILabContent,
  },
  notes: {
    id: 'notes',
    title: 'Sticky Notes',
    subtitle: 'Notes & Ideas',
    icon: NotesIcon,
    iconBgColor: 'bg-amber-500/20 text-amber-400 ring-amber-500/30',
    defaultWidth: 860,
    defaultHeight: 580,
    minWidth: 580,
    minHeight: 420,
    resizable: true,
    content: NotesContent,
  },
  skills: {
    id: 'skills',
    title: 'Skills',
    subtitle: 'Technical Competencies & Technology Stack',
    icon: Cpu,
    iconBgColor: 'bg-emerald-500/20 text-emerald-400 ring-emerald-500/30',
    defaultWidth: 900,
    defaultHeight: 620,
    minWidth: 540,
    minHeight: 420,
    resizable: true,
    content: SkillsContent,
  },
  experience: {
    id: 'experience',
    title: 'Experience',
    subtitle: 'Professional Experience & Internships',
    icon: Briefcase,
    iconBgColor: 'bg-violet-500/20 text-violet-400 ring-violet-500/30',
    defaultWidth: 940,
    defaultHeight: 680,
    minWidth: 500,
    minHeight: 400,
    resizable: true,
    content: ExperienceContent,
  },
  achievements: {
    id: 'achievements',
    title: 'Achievements',
    subtitle: 'Hackathons, Workshops & Certifications',
    icon: Award,
    iconBgColor: 'bg-amber-500/20 text-amber-400 ring-amber-500/30',
    defaultWidth: 1040,
    defaultHeight: 680,
    minWidth: 520,
    minHeight: 420,
    resizable: true,
    content: AchievementsContent,
  },
  resume: {
    id: 'resume',
    title: 'Preview',
    subtitle: 'Pranav_Mathur_Resume.pdf',
    icon: FileText,
    iconBgColor: 'bg-rose-500/20 text-rose-400 ring-rose-500/30',
    defaultWidth: 880,
    defaultHeight: 640,
    minWidth: 540,
    minHeight: 420,
    resizable: true,
    content: ResumeContent,
  },
  contact: {
    id: 'contact',
    title: 'Contact',
    icon: Mail,
    iconBgColor: 'bg-blue-500/20 text-blue-400 ring-blue-500/30',
    defaultWidth: 610,
    defaultHeight: 650,
    minWidth: 420,
    minHeight: 420,
    resizable: true,
    content: ContactContent,
  },
  settings: {
    id: 'settings',
    title: 'System Settings',
    subtitle: 'Portfolio OS Preferences',
    icon: Settings,
    iconBgColor: 'bg-slate-500/15 text-slate-600 dark:text-slate-300 ring-slate-400/30',
    defaultWidth: 840,
    defaultHeight: 580,
    minWidth: 560,
    minHeight: 420,
    resizable: true,
    content: SettingsContent,
  },
};

export default APP_REGISTRY;
