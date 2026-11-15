import type { DockItemConfig } from './dock.types';

export const DOCK_ITEMS: DockItemConfig[] = [
  {
    id: 'finder',
    title: 'Finder',
    iconName: 'Compass',
    gradient: 'from-sky-400 via-blue-500 to-indigo-600',
  },
  {
    id: 'profile',
    title: 'Developer Profile',
    iconName: 'UserCheck',
    gradient: 'from-blue-600 via-indigo-600 to-purple-600',
  },
  {
    id: 'projects',
    title: 'Projects Explorer',
    iconName: 'FolderGit2',
    gradient: 'from-blue-500 via-cyan-500 to-teal-500',
  },
  {
    id: 'terminal',
    title: 'Terminal',
    iconName: 'Terminal',
    gradient: 'from-slate-800 via-slate-900 to-black',
  },
  {
    id: 'aiLab',
    title: 'AI Assistant',
    iconName: 'Bot',
    gradient: 'from-indigo-950 via-purple-900 to-slate-950',
  },
  {
    id: 'music',
    title: 'Music Player',
    iconName: 'Music',
    gradient: 'from-rose-500 via-pink-600 to-red-600',
  },
  {
    id: 'notes',
    title: 'Sticky Notes',
    iconName: 'StickyNote',
    gradient: 'from-amber-400 via-yellow-500 to-orange-500',
  },
  {
    id: 'skills',
    title: 'Skills',
    iconName: 'Cpu',
    gradient: 'from-emerald-500 via-teal-600 to-cyan-700',
  },
  {
    id: 'experience',
    title: 'Experience',
    iconName: 'Briefcase',
    gradient: 'from-violet-600 via-purple-700 to-indigo-800',
  },
  {
    id: 'achievements',
    title: 'Achievements',
    iconName: 'Award',
    gradient: 'from-amber-500 via-orange-500 to-yellow-600',
  },
  {
    id: 'resume',
    title: 'Resume / CV',
    iconName: 'FileText',
    gradient: 'from-slate-600 via-slate-700 to-slate-800',
    isPlaceholder: true,
  },
  {
    id: 'contact',
    title: 'Contact',
    iconName: 'Mail',
    gradient: 'from-sky-500 via-blue-600 to-indigo-700',
  },
  {
    id: 'trash',
    title: 'Trash',
    iconName: 'Trash2',
    gradient: 'from-slate-400 via-slate-500 to-slate-600',
    isPlaceholder: true,
  },
];

