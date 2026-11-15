import React from 'react';
import { ExternalLink, Globe } from 'lucide-react';
import { PROFILE_DATA } from '../../data/profile';

interface SocialProfilesProps {
  className?: string;
}

export const SocialProfiles: React.FC<SocialProfilesProps> = ({ className = '' }) => {
  const renderIcon = (id: string) => {
    switch (id) {
      case 'github':
        return (
          <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            />
          </svg>
        );
      case 'linkedin':
        return (
          <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76c.94 0 1.7-.76 1.7-1.7s-.76-1.7-1.7-1.7-1.7.76-1.7 1.7.76 1.7 1.7 1.7m1.4 9.74v-8.37H5.06v8.37h2.8z" />
          </svg>
        );
      case 'leetcode':
        return (
          <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .666-1.794l3.76-4.025 5.228-5.614A1.376 1.376 0 0 0 13.483 0zm-2.88 7.283a1.396 1.396 0 0 0-.414.993 1.382 1.382 0 0 0 .414.993l5.093 5.093a1.382 1.382 0 0 0 .993.414 1.396 1.396 0 0 0 .993-.414 1.382 1.382 0 0 0 0-1.986l-5.093-5.093a1.382 1.382 0 0 0-.993-.414 1.396 1.396 0 0 0-.993.414z" />
          </svg>
        );
      case 'portfolio':
      default:
        return <Globe className="h-3.5 w-3.5" />;
    }
  };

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
                  {renderIcon(link.id)}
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
