import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Layers, ArrowRight } from 'lucide-react';
import { SkillTechIcon } from './SkillTechIcon';
import type { SkillItem } from '../../types/skill.types';

interface SkillDetailsModalProps {
  skill: SkillItem | null;
  onClose: () => void;
}

export const SkillDetailsModal: React.FC<SkillDetailsModalProps> = ({ skill, onClose }) => {
  if (!skill) return null;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${skill.name} Details`}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        className="fixed inset-0 z-modal flex items-center justify-center p-4 bg-black/60 backdrop-blur-md select-none"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="flex flex-col w-full max-w-md rounded-2xl border border-black/10 dark:border-[#383838] bg-white/95 dark:bg-[#1C1C1E] text-slate-900 dark:text-[#F5F5F5] shadow-2xl shadow-slate-900/20 dark:shadow-black/90 p-5 space-y-4"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`h-12 w-12 rounded-xl bg-gradient-to-tr ${
                  skill.gradient || 'from-blue-600 to-indigo-600'
                } flex items-center justify-center shadow-lg ring-1 ring-black/10 dark:ring-white/20`}
              >
                <SkillTechIcon iconName={skill.iconName} className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-[#F5F5F5] tracking-tight">
                  {skill.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-[#A1A1AA] flex items-center gap-1 mt-0.5">
                  <Layers className="h-3 w-3 text-blue-600 dark:text-[#0A84FF]" />
                  <span>{skill.categoryLabel}</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close skill details"
              className="p-1 rounded-lg text-slate-400 dark:text-[#8E8E93] hover:text-slate-900 dark:hover:text-[#F5F5F5] hover:bg-black/5 dark:hover:bg-[#303030] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Overview */}
          <div className="space-y-1.5 select-text">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#8E8E93]">
              Overview & Experience
            </span>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-[#F5F5F5] leading-relaxed bg-slate-100/80 dark:bg-[#242424] p-3.5 rounded-xl border border-slate-200/80 dark:border-[#383838]">
              {skill.description}
            </p>
          </div>

          {/* Highlights */}
          {skill.highlights && skill.highlights.length > 0 && (
            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#8E8E93]">
                Core Competencies
              </span>
              <div className="space-y-1.5">
                {skill.highlights.map((h, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 text-xs text-slate-700 dark:text-[#A1A1AA] p-2 rounded-lg bg-slate-50 dark:bg-[#242424] border border-slate-200/70 dark:border-[#383838]"
                  >
                    <ArrowRight className="h-3 w-3 text-blue-600 dark:text-[#0A84FF] shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Close Action */}
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-500 dark:bg-[#0A84FF] dark:hover:bg-[#0071E3] text-white text-xs font-semibold shadow-md transition-colors cursor-pointer"
          >
            Done
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default SkillDetailsModal;
