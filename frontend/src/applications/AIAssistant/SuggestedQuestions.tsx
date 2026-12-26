import React from 'react';
import { motion } from 'framer-motion';
import { User, Code2, FolderGit2, Briefcase, Award, Mail } from 'lucide-react';
import type { SuggestedQuestion } from './assistant.types';

interface SuggestedQuestionsProps {
  questions: SuggestedQuestion[];
  onSelect: (questionText: string) => void;
  className?: string;
}

export const SuggestedQuestions: React.FC<SuggestedQuestionsProps> = ({
  questions,
  onSelect,
  className = '',
}) => {
  const getIcon = (iconName?: string) => {
    switch (iconName) {
      case 'user':
        return <User className="h-3 w-3 text-cyan-400" />;
      case 'code':
        return <Code2 className="h-3 w-3 text-blue-400" />;
      case 'folder':
        return <FolderGit2 className="h-3 w-3 text-purple-400" />;
      case 'briefcase':
        return <Briefcase className="h-3 w-3 text-violet-400" />;
      case 'award':
        return <Award className="h-3 w-3 text-amber-400" />;
      case 'mail':
        return <Mail className="h-3 w-3 text-emerald-400" />;
      default:
        return null;
    }
  };

  return (
    <div className={`space-y-1.5 ${className}`}>
      <p className="text-[11px] font-semibold text-slate-500 dark:text-[#8E8E93] uppercase tracking-wider px-1">
        Suggested Inquiries
      </p>
      <div className="flex flex-wrap gap-1.5">
        {questions.map((q) => (
          <motion.button
            key={q.id}
            type="button"
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(q.question)}
            className="flex items-center gap-1.5 rounded-xl border border-black/[0.08] dark:border-[#383838] bg-white dark:bg-[#242424] hover:bg-slate-100 dark:hover:bg-[#303030] hover:border-blue-500/40 dark:hover:border-[#0A84FF]/40 px-2.5 py-1.5 text-left text-xs font-medium text-slate-700 dark:text-[#F5F5F5] transition-colors shadow-2xs cursor-pointer select-none"
          >
            {getIcon(q.iconName)}
            <span>{q.shortLabel}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default SuggestedQuestions;

