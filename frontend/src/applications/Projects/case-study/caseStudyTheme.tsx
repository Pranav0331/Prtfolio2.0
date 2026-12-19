import React from 'react';
import { Activity, Code2, Cpu, FolderGit2, Layers, Sparkles } from 'lucide-react';
import type { Project, ProjectAccentColor, ProjectStatus } from '../../../types/project.types';

export interface EditorialAccentTokens {
  eyebrowText: string;
  heroTint: string;
  heroBorder: string;
  softSurface: string;
  subtleBorder: string;
  buttonBg: string;
  bulletDot: string;
  underlineBg: string;
  sidebarActive: string;
}

const ACCENT_MAP: Record<ProjectAccentColor, EditorialAccentTokens> = {
  blue: {
    eyebrowText: 'text-blue-700 dark:text-blue-400',
    heroTint: 'bg-[#EFF6FF]/75 dark:bg-[#131922]',
    heroBorder: 'border-blue-200/70 dark:border-blue-500/20',
    softSurface: 'bg-blue-50/60 dark:bg-blue-950/20',
    subtleBorder: 'border-blue-200/70 dark:border-blue-500/20',
    buttonBg:
      'bg-[#171717] hover:bg-[#2A2A2A] text-white dark:bg-[#F5F5F5] dark:hover:bg-white dark:text-[#121212]',
    bulletDot: 'bg-blue-600 dark:bg-blue-400',
    underlineBg: 'bg-blue-600 dark:bg-blue-400',
    sidebarActive:
      'bg-black/[0.06] dark:bg-white/[0.08] text-[#171717] dark:text-[#F5F5F5]',
  },
  indigo: {
    eyebrowText: 'text-indigo-700 dark:text-indigo-400',
    heroTint: 'bg-[#EDF1FB] dark:bg-[#0D1324]',
    heroBorder: 'border-indigo-900/15 dark:border-indigo-400/20',
    softSurface: 'bg-indigo-950/[0.03] dark:bg-[#0D1324]/70',
    subtleBorder: 'border-indigo-900/15 dark:border-indigo-400/20',
    buttonBg:
      'bg-[#0F172A] hover:bg-[#1E293B] text-white dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:text-white',
    bulletDot: 'bg-indigo-600 dark:bg-indigo-400',
    underlineBg: 'bg-indigo-600 dark:bg-indigo-400',
    sidebarActive:
      'bg-indigo-600/[0.10] dark:bg-indigo-400/[0.14] text-[#171717] dark:text-[#F5F5F5]',
  },
  emerald: {
    eyebrowText: 'text-emerald-700 dark:text-emerald-400',
    heroTint: 'bg-[#ECFDF5]/80 dark:bg-[#121D19]',
    heroBorder: 'border-emerald-200/70 dark:border-emerald-500/20',
    softSurface: 'bg-emerald-50/50 dark:bg-emerald-950/15',
    subtleBorder: 'border-emerald-200/70 dark:border-emerald-500/20',
    buttonBg:
      'bg-[#171717] hover:bg-[#2A2A2A] text-white dark:bg-[#F5F5F5] dark:hover:bg-white dark:text-[#121212]',
    bulletDot: 'bg-emerald-600 dark:bg-emerald-400',
    underlineBg: 'bg-emerald-600 dark:bg-emerald-400',
    sidebarActive:
      'bg-emerald-500/[0.10] dark:bg-emerald-400/[0.12] text-[#171717] dark:text-[#F5F5F5]',
  },
  violet: {
    eyebrowText: 'text-violet-700 dark:text-violet-400',
    heroTint: 'bg-[#EEF0FA] dark:bg-[#111226]',
    heroBorder: 'border-indigo-900/15 dark:border-violet-400/20',
    softSurface: 'bg-violet-50/50 dark:bg-violet-950/15',
    subtleBorder: 'border-indigo-900/15 dark:border-violet-400/20',
    buttonBg:
      'bg-[#171717] hover:bg-[#2A2A2A] text-white dark:bg-[#F5F5F5] dark:hover:bg-white dark:text-[#121212]',
    bulletDot: 'bg-violet-600 dark:bg-violet-400',
    underlineBg: 'bg-violet-600 dark:bg-violet-400',
    sidebarActive:
      'bg-violet-500/[0.10] dark:bg-violet-400/[0.12] text-[#171717] dark:text-[#F5F5F5]',
  },
  amber: {
    eyebrowText: 'text-amber-700 dark:text-amber-400',
    heroTint: 'bg-[#FFFBEB]/75 dark:bg-[#1D1913]',
    heroBorder: 'border-amber-200/70 dark:border-amber-500/20',
    softSurface: 'bg-amber-50/50 dark:bg-amber-950/15',
    subtleBorder: 'border-amber-200/70 dark:border-amber-500/20',
    buttonBg:
      'bg-[#171717] hover:bg-[#2A2A2A] text-white dark:bg-[#F5F5F5] dark:hover:bg-white dark:text-[#121212]',
    bulletDot: 'bg-amber-600 dark:bg-amber-400',
    underlineBg: 'bg-amber-600 dark:bg-amber-400',
    sidebarActive:
      'bg-amber-500/[0.10] dark:bg-amber-400/[0.12] text-[#171717] dark:text-[#F5F5F5]',
  },
  fintech: {
    eyebrowText: 'text-teal-700 dark:text-teal-400',
    heroTint: 'bg-[#EDF3F7] dark:bg-[#0D1623]',
    heroBorder: 'border-teal-900/10 dark:border-teal-400/20',
    softSurface: 'bg-[#0F172A]/[0.03] dark:bg-[#0F172A]/60',
    subtleBorder: 'border-teal-900/10 dark:border-teal-400/20',
    buttonBg:
      'bg-[#0F172A] hover:bg-[#1E293B] text-white dark:bg-teal-500 dark:hover:bg-teal-400 dark:text-[#071019]',
    bulletDot: 'bg-teal-600 dark:bg-teal-400',
    underlineBg: 'bg-teal-600 dark:bg-teal-400',
    sidebarActive:
      'bg-teal-600/[0.10] dark:bg-teal-400/[0.14] text-[#171717] dark:text-[#F5F5F5]',
  },
  identity: {
    eyebrowText: 'text-cyan-700 dark:text-cyan-400',
    heroTint: 'bg-[#EEF4FA] dark:bg-[#0B1322]',
    heroBorder: 'border-cyan-900/10 dark:border-cyan-400/20',
    softSurface: 'bg-slate-900/[0.03] dark:bg-[#0B1322]/70',
    subtleBorder: 'border-cyan-900/10 dark:border-cyan-400/20',
    buttonBg:
      'bg-[#0F172A] hover:bg-[#1E293B] text-white dark:bg-cyan-500 dark:hover:bg-cyan-400 dark:text-[#07131E]',
    bulletDot: 'bg-cyan-600 dark:bg-cyan-400',
    underlineBg: 'bg-cyan-600 dark:bg-cyan-400',
    sidebarActive:
      'bg-cyan-600/[0.10] dark:bg-cyan-400/[0.14] text-[#171717] dark:text-[#F5F5F5]',
  },
};

export function resolveProjectAccent(project: Project): EditorialAccentTokens {
  if (project.caseStudy?.accentColor) {
    return ACCENT_MAP[project.caseStudy.accentColor];
  }
  switch (project.categorySlug) {
    case 'full-stack':
      return ACCENT_MAP.emerald;
    case 'automation':
      return ACCENT_MAP.amber;
    case 'ai-ml':
      return project.id === 'aiflow' ? ACCENT_MAP.violet : ACCENT_MAP.blue;
    default:
      return ACCENT_MAP.blue;
  }
}

export function getStatusDotClass(status?: ProjectStatus): string {
  switch (status) {
    case 'Live':
      return 'bg-emerald-500';
    case 'Completed':
      return 'bg-blue-500';
    case 'In Development':
      return 'bg-violet-500';
    default:
      return 'bg-amber-500';
  }
}

export function renderProjectGlyph(
  iconName?: Project['iconName'],
  className = 'h-4 w-4'
): React.ReactNode {
  switch (iconName) {
    case 'code':
      return <Code2 className={className} />;
    case 'cpu':
      return <Cpu className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'activity':
      return <Activity className={className} />;
    default:
      return <FolderGit2 className={className} />;
  }
}
