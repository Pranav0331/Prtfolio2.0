import React from 'react';
import { GraduationCap, BookOpen, CheckCircle2 } from 'lucide-react';
import { EDUCATION_DATA } from '../../data/education';

export const EducationSection: React.FC = () => {
  return (
    <section className="space-y-3.5 select-none">
      <div className="flex items-center gap-2 pb-1 border-b border-black/10 dark:border-white/10">
        <GraduationCap className="h-4 w-4 text-blue-600 dark:text-blue-400" />
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
          Education
        </h2>
      </div>

      <div className="p-5 rounded-2xl bg-white dark:bg-white/[0.03] border border-black/[0.08] dark:border-white/10 space-y-4 shadow-sm dark:shadow-none">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
              {EDUCATION_DATA.institution}
            </h3>
            <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 mt-0.5">
              {EDUCATION_DATA.branch}
            </p>
          </div>
          <span className="self-start sm:self-center px-3 py-1 rounded-full text-xs font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
            Degree: {EDUCATION_DATA.degree}
          </span>
        </div>

        {EDUCATION_DATA.location && (
          <p className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5 text-slate-500" />
            <span>{EDUCATION_DATA.location}</span>
          </p>
        )}

        {/* Verified Highlights */}
        {EDUCATION_DATA.highlights && EDUCATION_DATA.highlights.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-black/[0.06] dark:border-white/5">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Academic & Practical Focus
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {EDUCATION_DATA.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/70 dark:border-white/5 text-xs text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default EducationSection;
