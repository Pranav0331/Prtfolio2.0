import React from 'react';
import { ExternalLink, GraduationCap } from 'lucide-react';
import { PROFILE_DATA } from '../../data/profile';
import { ProfileAvatar } from '../../components/shared/ProfileAvatar';
import { SocialIcon } from '../../components/shared/SocialIcon';

export const AboutHeader: React.FC = () => {
  return (
    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 p-6 rounded-2xl bg-white dark:bg-[#1C1C1E] border border-black/[0.08] dark:border-[#383838] shadow-md shadow-slate-900/[0.05] dark:shadow-lg select-none">
      {/* Profile Photograph / Avatar */}
      <div className="relative shrink-0">
        <ProfileAvatar
          className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl shadow-xl ring-2 ring-black/10 dark:ring-[#383838]"
          fallbackTextClassName="text-3xl font-black"
        />
        <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-[#1C1C1E] flex items-center justify-center">
          <span className="h-2 w-2 rounded-full bg-white animate-ping opacity-75" />
        </div>
      </div>

      {/* Profile Details */}
      <div className="flex-1 text-center sm:text-left space-y-2">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F5F5F5]">
            {PROFILE_DATA.name}
          </h1>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
            Open to Opportunities
          </span>
        </div>

        <p className="text-sm font-medium text-blue-600 dark:text-[#0A84FF]">
          {PROFILE_DATA.designation}
        </p>

        <p className="text-xs text-slate-600 dark:text-[#A1A1AA] flex items-center justify-center sm:justify-start gap-1.5">
          <GraduationCap className="h-4 w-4 text-blue-600 dark:text-[#0A84FF]" />
          <span>Engineering Student • {PROFILE_DATA.education.branch}</span>
        </p>

        {/* Social Profile Shortcuts */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-2">
          {PROFILE_DATA.socialLinks.map((link) => {
            if (link.disabled || !link.url || link.url === '#') return null;
            return (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                title={link.tooltip}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#242424] dark:hover:bg-[#303030] text-xs font-medium text-slate-700 dark:text-[#F5F5F5] border border-slate-200 dark:border-[#383838] transition-colors"
              >
                <SocialIcon type={link.iconName} className="h-3.5 w-3.5 text-slate-600 dark:text-[#A1A1AA]" />
                <span>{link.name}</span>
                <ExternalLink className="h-3 w-3 text-slate-400 dark:text-[#8E8E93]" />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AboutHeader;
