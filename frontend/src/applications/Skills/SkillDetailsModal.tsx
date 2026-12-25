import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Clock, Sparkles, Layers, ArrowRight } from 'lucide-react';
import type { SkillItem, SkillStatus } from '../../types/skill.types';

interface SkillDetailsModalProps {
  skill: SkillItem | null;
  onClose: () => void;
}

export const SkillDetailsModal: React.FC<SkillDetailsModalProps> = ({ skill, onClose }) => {
  if (!skill) return null;

  const getStatusBadge = (status: SkillStatus) => {
    switch (status) {
      case 'Comfortable':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-500/12 dark:bg-emerald-500/15 border border-emerald-500/30">
            <CheckCircle className="h-3 w-3" />
            <span>Comfortable with Production Workflows</span>
          </span>
        );
      case 'Working Knowledge':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-blue-700 dark:text-blue-400 bg-blue-500/12 dark:bg-blue-500/15 border border-blue-500/30">
            <Clock className="h-3 w-3" />
            <span>Working Knowledge & Active Application</span>
          </span>
        );
      case 'Currently Learning':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-amber-700 dark:text-amber-400 bg-amber-500/12 dark:bg-amber-500/15 border border-amber-500/30">
            <Sparkles className="h-3 w-3" />
            <span>Currently Deepening Knowledge</span>
          </span>
        );
    }
  };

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
                } flex items-center justify-center text-white text-base font-bold shadow-lg ring-1 ring-black/10 dark:ring-white/20`}
              >
                {skill.name.slice(0, 3)}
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

          {/* Status Indicator */}
          <div>{getStatusBadge(skill.status)}</div>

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
