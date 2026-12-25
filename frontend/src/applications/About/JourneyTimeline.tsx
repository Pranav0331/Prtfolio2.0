import React from 'react';
import {
  Milestone,
  GraduationCap,
  Code2,
  FolderGit2,
  Trophy,
  Award,
  Briefcase,
} from 'lucide-react';
import { JOURNEY_MILESTONES, type JourneyMilestone } from '../../data/journey';

export const JourneyTimeline: React.FC = () => {
  const renderIcon = (iconName: JourneyMilestone['iconName']) => {
    const iconClass = 'h-3.5 w-3.5';
    switch (iconName) {
      case 'academic':
        return <GraduationCap className={iconClass} />;
      case 'code':
        return <Code2 className={iconClass} />;
      case 'project':
        return <FolderGit2 className={iconClass} />;
      case 'hackathon':
        return <Trophy className={iconClass} />;
      case 'trophy':
        return <Award className={iconClass} />;
      case 'briefcase':
        return <Briefcase className={iconClass} />;
      default:
        return <Code2 className={iconClass} />;
    }
  };

  return (
    <section className="space-y-3.5 select-none">
      <div className="flex items-center gap-2 pb-1 border-b border-black/10 dark:border-[#2A2A2A]">
        <Milestone className="h-4 w-4 text-purple-600 dark:text-purple-400" />
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-[#F5F5F5]">
          Developer Journey
        </h2>
      </div>

      <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-blue-500 before:via-purple-500 before:to-emerald-500">
        {JOURNEY_MILESTONES.map((item) => (
          <div key={item.id} className="relative group">
            {/* Timeline Glowing Node */}
            <div className="absolute -left-6 top-1.5 flex h-5 w-5 -translate-x-[3px] items-center justify-center rounded-full bg-white dark:bg-[#1C1C1E] border border-black/15 dark:border-[#383838] text-blue-600 dark:text-[#0A84FF] shadow-md ring-2 ring-blue-500/20 group-hover:scale-110 group-hover:border-blue-500 dark:group-hover:border-[#0A84FF] transition-all">
              {renderIcon(item.iconName)}
            </div>

            {/* Milestone Card */}
            <div className="p-3.5 rounded-xl bg-white dark:bg-[#1C1C1E] hover:bg-slate-50 dark:hover:bg-[#242424] border border-black/[0.08] dark:border-[#383838] space-y-1 shadow-2xs dark:shadow-none transition-colors">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <h3 className="text-xs font-bold text-slate-900 dark:text-[#F5F5F5] tracking-tight">
                  {item.title}
                </h3>
                <div className="flex items-center gap-2">
                  {item.year && (
                    <span className="font-mono text-[10px] text-blue-700 dark:text-[#0A84FF] bg-blue-500/10 dark:bg-[#0A84FF]/15 px-2 py-0.5 rounded-md border border-blue-500/20 dark:border-[#0A84FF]/25">
                      {item.year}
                    </span>
                  )}
                  <span className="text-[10px] text-slate-600 dark:text-[#A1A1AA] bg-slate-100 dark:bg-[#2C2C2E] px-2 py-0.5 rounded-md">
                    {item.tag}
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-[#A1A1AA] leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default JourneyTimeline;

