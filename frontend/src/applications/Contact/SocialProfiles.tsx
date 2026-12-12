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
      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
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
              className="group flex items-center justify-between p-2 rounded-xl bg-black/[0.02] dark:bg-white/[0.03] hover:bg-blue-500/10 dark:hover:bg-blue-500/15 border border-black/5 dark:border-white/10 hover:border-blue-500/30 transition-all duration-200"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="h-7 w-7 rounded-lg bg-black/5 dark:bg-white/5 group-hover:bg-blue-500 group-hover:text-white text-slate-600 dark:text-slate-300 flex items-center justify-center transition-colors">
                  <SocialIcon type={link.id} className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0">
                  <div className="font-medium text-xs text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {link.name}
                  </div>
                  <div className="text-[10px] text-slate-400 truncate max-w-[140px]">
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
