import React from 'react';
import { ExternalLink } from 'lucide-react';
import { PROFILE_DATA } from '../../data/profile';
import { SocialIcon } from '../../components/shared/SocialIcon';

interface SocialProfilesProps {
  className?: string;
}

export const SocialProfiles: React.FC<SocialProfilesProps> = ({ className = '' }) => {
  // Filter only links that have a valid non-empty URL and are not marked disabled
  const activeLinks = PROFILE_DATA.socialLinks.filter(
    (item) => item.url && item.url !== '#' && !item.disabled
  );

  return (
    <div className={`space-y-2.5 ${className}`}>
      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-[#8E8E93]">
        Social Profiles
      </div>

      <div className="grid grid-cols-1 gap-2">
        {activeLinks.map((link) => {
          return (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              title={link.tooltip || link.name}
              className="group flex items-center justify-between p-2 rounded-xl bg-black/[0.02] dark:bg-[#1C1C1E] hover:bg-blue-500/10 dark:hover:bg-[#303030] border border-black/5 dark:border-[#383838] hover:border-blue-500/30 dark:hover:border-[#4A4A4D] transition-all duration-200"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="h-7 w-7 rounded-lg bg-black/5 dark:bg-[#242424] group-hover:bg-blue-500 dark:group-hover:bg-[#0A84FF] group-hover:text-white text-slate-600 dark:text-[#A1A1AA] flex items-center justify-center transition-colors">
                  <SocialIcon type={link.id} className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0">
                  <div className="font-medium text-xs text-slate-800 dark:text-[#F5F5F5] group-hover:text-blue-600 dark:group-hover:text-[#0A84FF] transition-colors">
                    {link.name}
                  </div>
                  <div className="text-[10px] text-slate-400 dark:text-[#8E8E93] truncate max-w-[140px]">
                    {link.url.replace(/^https?:\/\/(www\.)?/, '')}
                  </div>
                </div>
              </div>
              <ExternalLink className="h-3 w-3 text-slate-400 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors flex-shrink-0" />
            </a>
          );
        })}
      </div>
    </div>
  );
};
