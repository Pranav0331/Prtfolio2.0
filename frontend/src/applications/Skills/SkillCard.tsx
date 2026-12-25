import React from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  Terminal,
  Cpu,
  Database,
  Globe,
  Wrench,
  Binary,
  LineChart,
  CheckCircle,
  Clock,
  Sparkles,
} from 'lucide-react';
import type { SkillItem, SkillStatus } from '../../types/skill.types';

interface SkillCardProps {
  skill: SkillItem;
  onSelect: (skill: SkillItem) => void;
}

export const SkillCard: React.FC<SkillCardProps> = ({ skill, onSelect }) => {
  const getStatusBadge = (status: SkillStatus) => {
    switch (status) {
      case 'Comfortable':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/25">
            <CheckCircle className="h-2.5 w-2.5" />
            <span>Comfortable</span>
          </span>
        );
      case 'Working Knowledge':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold text-blue-700 dark:text-blue-400 bg-blue-500/10 border border-blue-500/25">
            <Clock className="h-2.5 w-2.5" />
            <span>Working Knowledge</span>
          </span>
        );
      case 'Currently Learning':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold text-amber-700 dark:text-amber-400 bg-amber-500/10 border border-amber-500/25">
            <Sparkles className="h-2.5 w-2.5" />
            <span>Currently Learning</span>
          </span>
        );
    }
  };

  const renderIcon = (name: string) => {
    const iconClass = 'h-5 w-5 text-white';
    switch (name) {
      case 'cpp':
      case 'c':
      case 'python':
      case 'typescript':
      case 'javascript':
      case 'java':
        return <Code className={iconClass} />;
      case 'react':
      case 'tailwind':
      case 'framer':
      case 'html':
      case 'css':
      case 'shadcn':
        return <Globe className={iconClass} />;
      case 'nodejs':
      case 'express':
      case 'api':
        return <Terminal className={iconClass} />;
      case 'mongodb':
      case 'sql':
      case 'supabase':
      case 'dbms':
        return <Database className={iconClass} />;
      case 'git':
      case 'github':
      case 'vscode':
      case 'vite':
      case 'vercel':
      case 'render':
        return <Wrench className={iconClass} />;
      case 'dsa':
      case 'algorithms':
      case 'oop':
      case 'os':
        return <Binary className={iconClass} />;
      case 'numpy':
      case 'pandas':
      case 'matplotlib':
      case 'eda':
        return <LineChart className={iconClass} />;
      default:
        return <Cpu className={iconClass} />;
    }
  };

  return (
    <motion.button
      type="button"
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      onClick={() => onSelect(skill)}
      className="flex flex-col text-left p-4 rounded-2xl bg-white dark:bg-[#1C1C1E] hover:bg-slate-50/90 dark:hover:bg-[#242424] border border-black/[0.08] dark:border-[#383838] hover:border-blue-500/35 dark:hover:border-[#4A4A4D] shadow-sm shadow-slate-900/[0.04] dark:shadow-md hover:shadow-md dark:hover:shadow-xl dark:hover:shadow-black/40 transition-all select-none group cursor-pointer"
    >
      <div className="flex items-center justify-between w-full gap-2 mb-3">
        {/* Technology Icon Squircle */}
        <div
          className={`h-10 w-10 rounded-xl bg-gradient-to-tr ${
            skill.gradient || 'from-blue-600 to-indigo-600'
          } flex items-center justify-center shadow-lg ring-1 ring-black/10 dark:ring-white/20 group-hover:scale-105 transition-transform`}
        >
          {renderIcon(skill.iconName)}
        </div>

        {/* Status Badge */}
        {getStatusBadge(skill.status)}
      </div>

      {/* Name and Category */}
      <h3 className="text-sm font-bold text-slate-900 dark:text-[#F5F5F5] tracking-tight group-hover:text-blue-600 dark:group-hover:text-[#0A84FF] transition-colors">
        {skill.name}
      </h3>
      <span className="text-[10px] text-slate-500 dark:text-[#8E8E93] font-medium mb-2">
        {skill.categoryLabel}
      </span>

      {/* Short Description */}
      <p className="text-xs text-slate-600 dark:text-[#A1A1AA] line-clamp-2 leading-relaxed">
        {skill.description}
      </p>

      {/* Highlights / Tags */}
      {skill.highlights && skill.highlights.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-3 pt-2.5 border-t border-black/[0.06] dark:border-[#2A2A2A] w-full">
          {skill.highlights.slice(0, 2).map((h, i) => (
            <span
              key={i}
              className="text-[9px] font-mono text-slate-600 dark:text-[#A1A1AA] bg-slate-100 dark:bg-[#2C2C2E] border border-transparent dark:border-[#383838] px-1.5 py-0.5 rounded"
            >
              {h}
            </span>
          ))}
          {skill.highlights.length > 2 && (
            <span className="text-[9px] font-mono text-slate-500 dark:text-[#8E8E93] px-1 py-0.5">
              +{skill.highlights.length - 2}
            </span>
          )}
        </div>
      )}
    </motion.button>
  );
};

export default SkillCard;
