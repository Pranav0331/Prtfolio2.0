import React from 'react';
import { Activity, Code2, Cpu, FolderGit2, Layers, Sparkles } from 'lucide-react';
import type { Project, ProjectAccentColor, ProjectStatus } from '../../../types/project.types';

export interface EditorialAccentTokens {
  eyebrowText: string;
  softSurface: string;
  subtleBorder: string;
  buttonBg: string;
  bulletDot: string;
  tocActive: string;
}

const ACCENT_MAP: Record<ProjectAccentColor, EditorialAccentTokens> = {
  blue: {
    eyebrowText: 'text-blue-700 dark:text-blue-400',
    softSurface: 'bg-blue-50/80 dark:bg-blue-950/20',
    subtleBorder: 'border-blue-200/80 dark:border-blue-500/20',
    buttonBg: 'bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white',
    bulletDot: 'bg-blue-600 dark:bg-blue-400',
    tocActive: 'text-blue-700 dark:text-blue-300 border-blue-600 dark:border-blue-400 bg-blue-50/70 dark:bg-blue-500/10',
  },
  emerald: {
    eyebrowText: 'text-emerald-700 dark:text-emerald-400',
    softSurface: 'bg-emerald-50/80 dark:bg-emerald-950/20',
    subtleBorder: 'border-emerald-200/80 dark:border-emerald-500/20',
    buttonBg: 'bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white',
    bulletDot: 'bg-emerald-600 dark:bg-emerald-400',
    tocActive: 'text-emerald-700 dark:text-emerald-300 border-emerald-600 dark:border-emerald-400 bg-emerald-50/70 dark:bg-emerald-500/10',
  },
  violet: {
    eyebrowText: 'text-violet-700 dark:text-violet-400',
    softSurface: 'bg-violet-50/80 dark:bg-violet-950/20',
    subtleBorder: 'border-violet-200/80 dark:border-violet-500/20',
    buttonBg: 'bg-slate-900 hover:bg-slate-800 dark:bg-violet-600 dark:hover:bg-violet-500 text-white',
    bulletDot: 'bg-violet-600 dark:bg-violet-400',
    tocActive: 'text-violet-700 dark:text-violet-300 border-violet-600 dark:border-violet-400 bg-violet-50/70 dark:bg-violet-500/10',
  },
  amber: {
    eyebrowText: 'text-amber-700 dark:text-amber-400',
    softSurface: 'bg-amber-50/80 dark:bg-amber-950/20',
    subtleBorder: 'border-amber-200/80 dark:border-amber-500/20',
    buttonBg: 'bg-slate-900 hover:bg-slate-800 dark:bg-amber-600 dark:hover:bg-amber-500 text-white',
    bulletDot: 'bg-amber-600 dark:bg-amber-400',
    tocActive: 'text-amber-700 dark:text-amber-300 border-amber-600 dark:border-amber-400 bg-amber-50/70 dark:bg-amber-500/10',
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
  className = 'h-6 w-6'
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
