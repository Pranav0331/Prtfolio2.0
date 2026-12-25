import React from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Layers,
  Sparkles,
  Terminal,
  Code2,
} from 'lucide-react';
import { ExperienceTimeline } from './ExperienceTimeline';
import { EXPERIENCE_DATA } from '../../data/experience';

interface ExperienceAppProps {
  className?: string;
  isOpen?: boolean;
  onClose?: () => void;
  embedded?: boolean;
}

export const ExperienceApp: React.FC<ExperienceAppProps> = ({ className = '' }) => {
  return (
    <div
      className={`flex flex-col h-full w-full bg-slate-50/90 dark:bg-slate-950/40 text-slate-900 dark:text-slate-100 select-none overflow-hidden ${className}`}
    >
      {/* Top Application Header */}
      <header className="border-b border-black/[0.08] dark:border-white/10 bg-white/85 dark:bg-slate-900/60 p-5 md:p-6 backdrop-blur-md shrink-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-violet-600 via-purple-600 to-indigo-600 text-white shadow-lg ring-1 ring-black/10 dark:ring-white/20">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg md:text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Experience
                </h1>
                <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full ring-1 ring-emerald-500/20">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                  Engineering Career
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                Professional journey, internships, and engineering contributions.
              </p>
            </div>
          </div>

          {/* Quick Metrics Badges */}
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 text-xs">
              <span className="text-slate-500 dark:text-slate-400 text-[11px] block">Internship</span>
              <span className="font-bold text-slate-900 dark:text-white font-mono">3 Months</span>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 text-xs">
              <span className="text-slate-500 dark:text-slate-400 text-[11px] block">Primary Focus</span>
              <span className="font-bold text-blue-600 dark:text-cyan-400 font-mono">Full Stack</span>
            </div>
          </div>
        </div>

        {/* Introductory Text */}
        <p className="mt-3.5 text-xs text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          My professional development journey combines practical engineering internships, full-stack
          web application development, and hands-on systems programming. Below is my verified career
          chronology with configurable parameters.
        </p>
      </header>

      {/* Main Content Area: Scrollable Timeline */}
      <div className="flex-1 overflow-y-auto p-5 md:p-8 space-y-6">
        <div className="max-w-4xl mx-auto">
          {/* Timeline Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-black/[0.07] dark:border-white/5">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                <Layers className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                <span>Career Timeline</span>
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {EXPERIENCE_DATA.length} {EXPERIENCE_DATA.length === 1 ? 'Role' : 'Roles'} Listed
              </span>
            </div>

            <ExperienceTimeline items={EXPERIENCE_DATA} />
          </section>

          {/* Future Growth & Technical Alignment Note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl border border-black/[0.08] dark:border-white/10 bg-white dark:bg-slate-900/40 p-5 backdrop-blur-sm space-y-3 shadow-sm dark:shadow-none"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-purple-700 dark:text-purple-400">
              <Sparkles className="h-4 w-4" />
              <span>Engineering Readiness & Objective</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Actively targeting software engineering, full-stack development, and backend roles.
              Proficient in React, TypeScript, Node.js, Express, and distributed database workflows.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-slate-600 dark:text-slate-400 font-mono">
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/5">
                <Terminal className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                Problem Solving
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/5">
                <Code2 className="h-3 w-3 text-blue-600 dark:text-cyan-400" />
                Clean Code
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/5">
                <Layers className="h-3 w-3 text-violet-600 dark:text-violet-400" />
                Scalable Architectures
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

