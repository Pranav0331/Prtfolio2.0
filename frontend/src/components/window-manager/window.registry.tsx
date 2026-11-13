import React, { useState } from 'react';
import {
  Compass,
  UserCheck,
  FolderGit2,
  Terminal as TerminalIcon,
  Bot,
  Music as MusicIcon,
  StickyNote as NotesIcon,
  Cpu,
  Briefcase,
  FileText,
  Mail,
  Copy,
  Check,
  ExternalLink,
  GraduationCap,
  Award,
  Sparkles,
  Code2,
} from 'lucide-react';
import type { AppRegistration, WindowContentProps, AppId } from '../../types/window.types';
import { ProjectsExplorer } from '../../applications/Projects/ProjectsExplorer';
import { AILabWindow } from '../../applications/AIAssistant/AILabWindow';
import { MusicPlayer } from '../../applications/Music/MusicPlayer';
import { NotesWindow } from '../../applications/Notes/NotesWindow';
import { TerminalModal } from '../dock/TerminalModal';
import { AboutModal } from '../menubar/AboutModal';
import { PROFILE_DATA } from '../../data/profile';

// 1. Projects App Content
const ProjectsContent: React.FC<WindowContentProps> = ({ onClose }) => {
  return <ProjectsExplorer isOpen={true} onClose={onClose} embedded={true} />;
};

// 2. AI Lab App Content
const AILabContent: React.FC<WindowContentProps> = ({ onClose }) => {
  return <AILabWindow isOpen={true} onClose={onClose} embedded={true} />;
};

// 3. Music Player App Content
const MusicContent: React.FC<WindowContentProps> = ({ onClose }) => {
  return <MusicPlayer isOpen={true} onClose={onClose} embedded={true} />;
};

// 4. Notes App Content
const NotesContent: React.FC<WindowContentProps> = ({ onClose }) => {
  return <NotesWindow isOpen={true} onClose={onClose} embedded={true} />;
};

// 5. Terminal App Content
const TerminalContent: React.FC<WindowContentProps> = ({ onClose }) => {
  return <TerminalModal isOpen={true} onClose={onClose} embedded={true} />;
};

// 6. Finder / About App Content
const FinderContent: React.FC<WindowContentProps> = ({ onClose }) => {
  return <AboutModal isOpen={true} onClose={onClose} embedded={true} />;
};

// 7. Profile App Content
const ProfileContent: React.FC<WindowContentProps> = () => {
  return (
    <div className="p-6 space-y-6 text-white overflow-y-auto max-h-full">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 pb-4 border-b border-white/10">
        <div className="h-20 w-20 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white text-2xl font-black shadow-xl ring-2 ring-white/20">
          PM
        </div>
        <div className="text-center sm:text-left space-y-1">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <h2 className="text-xl font-bold tracking-tight">{PROFILE_DATA.name}</h2>
            <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full ring-1 ring-emerald-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Available
            </span>
          </div>
          <p className="text-xs text-blue-400 font-medium">{PROFILE_DATA.designation}</p>
          <p className="text-xs text-slate-400 flex items-center justify-center sm:justify-start gap-1">
            <GraduationCap className="h-3.5 w-3.5 text-slate-400" />
            {PROFILE_DATA.education.institution} • {PROFILE_DATA.education.branch}
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">About Me</h3>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-white/[0.02] p-4 rounded-xl border border-white/5">
          {PROFILE_DATA.intro.description}
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Highlights</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {PROFILE_DATA.achievements.map((item) => (
            <div
              key={item.id}
              className="p-3 rounded-xl bg-white/[0.03] border border-white/10 space-y-1"
            >
              <div className="flex items-center justify-between text-[11px] text-amber-400 font-semibold">
                <span>{item.badge}</span>
                <Award className="h-3.5 w-3.5" />
              </div>
              <p className="text-xs font-bold text-white">{item.value}</p>
              <p className="text-[11px] text-slate-400">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 8. Skills Placeholder Content (Step 11 Preview)
const SkillsContent: React.FC<WindowContentProps> = () => {
  return (
    <div className="p-6 space-y-5 text-white overflow-y-auto max-h-full">
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <div>
          <h2 className="text-base font-bold">Technical Competencies & Engineering Stack</h2>
          <p className="text-xs text-slate-400">Step 11 Interactive Preview</p>
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full ring-1 ring-emerald-500/20">
          Step 11 Module
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
          <div className="flex items-center gap-2 text-cyan-400 font-semibold">
            <Code2 className="h-4 w-4" />
            <span>Frontend & Interactive UI</span>
          </div>
          <p className="text-slate-300">
            React 19, TypeScript, Tailwind CSS v4, Framer Motion, Next.js, WebGL, Vite.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
          <div className="flex items-center gap-2 text-purple-400 font-semibold">
            <Cpu className="h-4 w-4" />
            <span>Backend, AI & Systems</span>
          </div>
          <p className="text-slate-300">
            Node.js, Express, Python, MongoDB, RESTful APIs, LLM Agents, Microservices.
          </p>
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-300 flex items-center gap-2">
        <Sparkles className="h-4 w-4 shrink-0 text-blue-400" />
        <span>Full interactive Skills Matrix and radar analytics launching in Step 11!</span>
      </div>
    </div>
  );
};

// 9. Experience Placeholder Content (Step 11 Preview)
const ExperienceContent: React.FC<WindowContentProps> = () => {
  return (
    <div className="p-6 space-y-5 text-white overflow-y-auto max-h-full">
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <div>
          <h2 className="text-base font-bold">Career & Academic Milestones</h2>
          <p className="text-xs text-slate-400">Step 11 Interactive Preview</p>
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-wider bg-purple-500/10 text-purple-400 px-2.5 py-1 rounded-full ring-1 ring-purple-500/20">
          Step 11 Module
        </span>
      </div>

      <div className="space-y-3">
        <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1 text-xs">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white">Full Stack & AI Engineer</h3>
            <span className="text-[11px] text-slate-400">2023 – Present</span>
          </div>
          <p className="text-slate-300">
            Developing desktop-grade web applications, NLP sentiment pipelines, and macOS user interfaces.
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1 text-xs">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white">B.Tech in Electrical & Computer Engineering</h3>
            <span className="text-[11px] text-slate-400">ABES Engineering College</span>
          </div>
          <p className="text-slate-300">
            Smart India Hackathon College Selection • Cognitive Chaos Hackathon Runner-up.
          </p>
        </div>
      </div>
    </div>
  );
};

// 10. Resume Placeholder Content (Step 11 Preview)
const ResumeContent: React.FC<WindowContentProps> = () => {
  return (
    <div className="p-6 space-y-5 text-white overflow-y-auto max-h-full text-center">
      <div className="h-14 w-14 mx-auto rounded-2xl bg-amber-500/20 text-amber-400 ring-1 ring-amber-500/30 flex items-center justify-center">
        <FileText className="h-7 w-7" />
      </div>

      <div>
        <h2 className="text-lg font-bold">Pranav Mathur — Resume & CV</h2>
        <p className="text-xs text-slate-400 mt-1">Full Stack Developer & AI Engineer</p>
      </div>

      <div className="max-w-md mx-auto p-4 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-slate-300 space-y-2 text-left">
        <div className="flex justify-between border-b border-white/5 pb-1.5">
          <span className="text-slate-400">Education:</span>
          <span className="font-medium text-white">B.Tech (ELCE) — ABES EC</span>
        </div>
        <div className="flex justify-between border-b border-white/5 pb-1.5">
          <span className="text-slate-400">Primary Stack:</span>
          <span className="font-medium text-white">React, TypeScript, Node.js, Express</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Specialization:</span>
          <span className="font-medium text-white">Interactive Web Applications & AI</span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-3 pt-2">
        <a
          href={PROFILE_DATA.socialLinks.find((s) => s.id === 'linkedin')?.url || 'https://linkedin.com/in/pranav-mathur'}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg transition-colors"
        >
          <span>View on LinkedIn</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
};

// 11. Contact App Content
const ContactContent: React.FC<WindowContentProps> = () => {
  const [copied, setCopied] = useState(false);
  const email = 'pranavmathur0331@gmail.com';

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const githubUrl =
    PROFILE_DATA.socialLinks.find((s) => s.id === 'github')?.url || 'https://github.com/Pranav0331';
  const linkedinUrl =
    PROFILE_DATA.socialLinks.find((s) => s.id === 'linkedin')?.url || 'https://linkedin.com/in/pranav-mathur';

  return (
    <div className="p-6 space-y-5 text-white overflow-y-auto max-h-full">
      <div className="text-center space-y-1">
        <div className="h-12 w-12 mx-auto rounded-2xl bg-blue-600/20 text-blue-400 ring-1 ring-blue-500/30 flex items-center justify-center">
          <Mail className="h-6 w-6" />
        </div>
        <h2 className="text-lg font-bold">Let's Connect</h2>
        <p className="text-xs text-slate-400">
          Interested in working together or have an opportunity? Reach out anytime!
        </p>
      </div>

      <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400">Direct Email:</span>
          <span className="font-mono text-cyan-400 font-semibold">{email}</span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-blue-600/30 hover:bg-blue-600/50 text-blue-300 border border-blue-500/30 text-xs font-medium transition-colors cursor-pointer"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? 'Copied to Clipboard!' : 'Copy Email Address'}</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs">
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/10 transition-colors"
        >
          <span>GitHub</span>
          <ExternalLink className="h-3 w-3 text-slate-400" />
        </a>
        <a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/10 transition-colors"
        >
          <span>LinkedIn</span>
          <ExternalLink className="h-3 w-3 text-slate-400" />
        </a>
      </div>
    </div>
  );
};

export const APP_REGISTRY: Record<AppId, AppRegistration> = {
  finder: {
    id: 'finder',
    title: 'Finder',
    subtitle: 'About Pranav Mathur & System',
    icon: Compass,
    iconBgColor: 'bg-sky-500/20 text-sky-400 ring-sky-500/30',
    defaultWidth: 540,
    defaultHeight: 440,
    minWidth: 420,
    minHeight: 340,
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
  music: {
    id: 'music',
    title: 'Music',
    subtitle: 'Apple Music Player',
    icon: MusicIcon,
    iconBgColor: 'bg-rose-500/20 text-rose-400 ring-rose-500/30',
    defaultWidth: 800,
    defaultHeight: 580,
    minWidth: 560,
    minHeight: 420,
    resizable: true,
    content: MusicContent,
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
    title: 'Technical Skills',
    subtitle: 'Engineering Stack (Step 11 Preview)',
    icon: Cpu,
    iconBgColor: 'bg-emerald-500/20 text-emerald-400 ring-emerald-500/30',
    defaultWidth: 660,
    defaultHeight: 480,
    minWidth: 460,
    minHeight: 340,
    resizable: true,
    content: SkillsContent,
  },
  experience: {
    id: 'experience',
    title: 'Experience',
    subtitle: 'Career & Milestones (Step 11 Preview)',
    icon: Briefcase,
    iconBgColor: 'bg-indigo-500/20 text-indigo-400 ring-indigo-500/30',
    defaultWidth: 680,
    defaultHeight: 500,
    minWidth: 460,
    minHeight: 340,
    resizable: true,
    content: ExperienceContent,
  },
  resume: {
    id: 'resume',
    title: 'Resume / CV',
    subtitle: 'Pranav Mathur (Step 11 Preview)',
    icon: FileText,
    iconBgColor: 'bg-amber-500/20 text-amber-400 ring-amber-500/30',
    defaultWidth: 640,
    defaultHeight: 520,
    minWidth: 440,
    minHeight: 360,
    resizable: true,
    content: ResumeContent,
  },
  contact: {
    id: 'contact',
    title: "Let's Connect",
    subtitle: 'Contact Coordinates',
    icon: Mail,
    iconBgColor: 'bg-blue-500/20 text-blue-400 ring-blue-500/30',
    defaultWidth: 520,
    defaultHeight: 440,
    minWidth: 400,
    minHeight: 320,
    resizable: true,
    content: ContactContent,
  },
};

export default APP_REGISTRY;
