import React from 'react';
import { motion } from 'framer-motion';
import { SkillTechIcon } from './SkillTechIcon';
import type { SkillItem } from '../../types/skill.types';

interface SkillCardProps {
  skill: SkillItem;
  onSelect: (skill: SkillItem) => void;
}

export const SkillCard: React.FC<SkillCardProps> = ({ skill, onSelect }) => {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      onClick={() => onSelect(skill)}
      className="flex items-center gap-3.5 w-full min-w-0 text-left px-3.5 py-3 rounded-xl bg-white dark:bg-[#1C1C1E] hover:bg-slate-50/90 dark:hover:bg-[#242424] border border-black/[0.08] dark:border-[#383838] hover:border-blue-500/35 dark:hover:border-[#4A4A4D] shadow-sm shadow-slate-900/[0.04] dark:shadow-md hover:shadow-md dark:hover:shadow-black/40 transition-all select-none group cursor-pointer"
    >
      {/* Technology Icon Squircle */}
      <div
        className={`h-10 w-10 shrink-0 rounded-xl bg-gradient-to-tr ${
          skill.gradient || 'from-blue-600 to-indigo-600'
        } flex items-center justify-center shadow-md ring-1 ring-black/10 dark:ring-white/20 group-hover:scale-105 transition-transform`}
      >
        <SkillTechIcon iconName={skill.iconName} className="h-5 w-5 text-white" />
      </div>

      {/* Technology Name */}
      <span className="text-sm font-semibold text-slate-900 dark:text-[#F5F5F5] tracking-tight truncate group-hover:text-blue-600 dark:group-hover:text-[#0A84FF] transition-colors">
        {skill.name}
      </span>
    </motion.button>
  );
};

export default SkillCard;
