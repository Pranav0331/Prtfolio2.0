import React from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  Settings,
  Code2,
  Sparkles,
} from 'lucide-react';
import type { ExperienceItem } from '../../types/experience.types';

interface ExperienceCardProps {
  item: ExperienceItem;
  isLast?: boolean;
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({ item, isLast = false }) => {
  const isOngoing = item.status === 'Ongoing';

  return (
    <div className="relative flex gap-4 md:gap-6 group">
      {/* Vertical Timeline Track & Connecting Node */}
      <div className="flex flex-col items-center shrink-0">
        {/* Glow Node */}
        <div
          className={`relative z-10 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-2xl border transition-all duration-300 ${
            isOngoing
              ? 'bg-blue-500/12 dark:bg-blue-600/20 border-blue-500/35 dark:border-blue-500/40 text-blue-700 dark:text-blue-400 ring-4 ring-blue-500/10'
              : 'bg-emerald-500/12 dark:bg-emerald-600/20 border-emerald-500/35 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-400 ring-4 ring-emerald-500/10'
          }`}
        >
          {item.companyLogo ? (
            <img
              src={item.companyLogo}
              alt={item.company}
              className="h-6 w-6 rounded-lg object-contain"
            />
          ) : (
            <span className="text-xs md:text-sm font-black tracking-wider">
              {item.initialsFallback}
            </span>
          )}

          {/* Active Pulse Dot for Ongoing Roles */}
          {isOngoing && (
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500" />
            </span>
          )}
        </div>

        {/* Continuous Connecting Line to Next Node */}
        {!isLast && (
          <div className="w-[2px] flex-1 my-2 bg-gradient-to-b from-blue-500/40 via-black/10 dark:via-white/10 to-transparent min-h-[48px]" />
        )}
      </div>

      {/* Main Experience Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex-1 pb-8"
      >
        <div className="rounded-2xl border border-black/[0.08] dark:border-[#383838] bg-white dark:bg-[#1C1C1E] p-5 md:p-6 backdrop-blur-md transition-all duration-200 hover:border-black/15 dark:hover:border-[#4A4A4D] hover:bg-slate-50/80 dark:hover:bg-[#242424] shadow-md shadow-slate-900/[0.05] dark:shadow-xl space-y-4">
          {/* Card Header: Role, Company & Status */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-black/[0.06] dark:border-[#2A2A2A] pb-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-[#F5F5F5] tracking-tight">
                  {item.role}
                </h3>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-500/12 dark:bg-[#0A84FF]/15 text-blue-700 dark:text-[#0A84FF] border border-blue-500/30 dark:border-[#0A84FF]/30">
                  {item.employmentType}
                </span>
                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                    isOngoing
                      ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30'
                      : 'bg-slate-500/10 dark:bg-[#242424] text-slate-600 dark:text-[#A1A1AA] border-slate-400/40 dark:border-[#383838]'
                  }`}
                >
                  {item.status}
                </span>
              </div>
              <p className="text-sm font-medium text-slate-700 dark:text-[#A1A1AA] flex items-center gap-1.5">
                <Briefcase className="h-3.5 w-3.5 text-blue-600 dark:text-[#0A84FF] shrink-0" />
                <span>{item.company}</span>
              </p>
            </div>

            {/* Duration and Date Badges */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-[#A1A1AA]">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#242424] border border-slate-200/80 dark:border-[#383838] font-mono">
                <Clock className="h-3 w-3 text-slate-500 dark:text-[#8E8E93]" />
                {item.duration}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#242424] border border-slate-200/80 dark:border-[#383838] font-mono">
                <Calendar className="h-3 w-3 text-slate-500 dark:text-[#8E8E93]" />
                {item.startDate} – {item.endDate}
              </span>
              {item.location && (
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 dark:bg-[#242424] border border-slate-200/80 dark:border-[#383838] text-[11px]">
                  <MapPin className="h-3 w-3 text-slate-500 dark:text-[#8E8E93]" />
                  {item.location}
                  {item.isRemote && (
                    <span className="text-[10px] text-blue-600 dark:text-[#0A84FF] ml-1">(Remote)</span>
                  )}
                </span>
              )}
            </div>
          </div>

          {/* Description */}
          {item.description && (
            <p className="text-xs md:text-sm text-slate-700 dark:text-[#A1A1AA] leading-relaxed">
              {item.description}
            </p>
          )}

          {/* Configurable Responsibilities or Clean Setup Notice */}
          {item.responsibilities && item.responsibilities.length > 0 ? (
            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-slate-500 dark:text-[#8E8E93] uppercase tracking-wider">
                Key Responsibilities & Deliverables
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-[#A1A1AA]">
                {item.responsibilities.map((resp, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-blue-600 dark:text-[#0A84FF] shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="p-3.5 rounded-xl bg-blue-50/90 dark:bg-[#242424] border border-blue-200 dark:border-[#383838] text-xs text-blue-800 dark:text-[#F5F5F5] flex items-start gap-2.5">
              <Settings className="h-4 w-4 text-blue-600 dark:text-[#0A84FF] shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="font-semibold text-blue-800 dark:text-[#F5F5F5]">Configurable Career Entry</p>
                <p className="text-[11px] text-slate-600 dark:text-[#A1A1AA]">
                  Internship entry structure initialized. You can configure verified company name,
                  dates, and specific deliverables directly in{' '}
                  <code className="text-blue-700 dark:text-[#0A84FF] bg-black/[0.06] dark:bg-[#2C2C2E] px-1 py-0.5 rounded font-mono">
                    src/data/experience.ts
                  </code>
                  .
                </p>
              </div>
            </div>
          )}

          {/* Highlights (if any) */}
          {item.highlights && item.highlights.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {item.highlights.map((hl, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-md bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-500/20"
                >
                  <Sparkles className="h-3 w-3 text-purple-600 dark:text-purple-400" />
                  {hl}
                </span>
              ))}
            </div>
          )}

          {/* Technologies Stack */}
          {item.technologies && item.technologies.length > 0 && (
            <div className="pt-2 border-t border-black/[0.06] dark:border-[#2A2A2A] space-y-1.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-[#8E8E93] uppercase tracking-wider">
                <Code2 className="h-3.5 w-3.5 text-slate-500 dark:text-[#8E8E93]" />
                <span>Technologies & Tools</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#2C2C2E] text-slate-800 dark:text-[#F5F5F5] border border-slate-200/80 dark:border-[#383838] hover:border-blue-500/40 dark:hover:border-[#0A84FF]/40 hover:bg-blue-500/10 transition-colors font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
