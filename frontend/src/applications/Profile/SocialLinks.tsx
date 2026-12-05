import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe } from 'lucide-react';
import type { SocialLink, SocialIconType } from '../../types/profile.types';

interface SocialLinksProps {
  links: SocialLink[];
  className?: string;
}

export const SocialLinks: React.FC<SocialLinksProps> = ({ links, className = '' }) => {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  const renderIcon = (type: SocialIconType) => {
    switch (type) {
      case 'github':
        return (
          <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            />
          </svg>
        );
      case 'linkedin':
        return (
          <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76c.94 0 1.7-.76 1.7-1.7s-.76-1.7-1.7-1.7-1.7.76-1.7 1.7.76 1.7 1.7 1.7m1.4 9.74v-8.37H5.06v8.37h2.8z" />
          </svg>
        );
      case 'leetcode':
        return (
          <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .666-1.794l3.76-4.025 5.228-5.614A1.376 1.376 0 0 0 13.483 0zm-2.88 7.283a1.396 1.396 0 0 0-.414.993 1.382 1.382 0 0 0 .414.993l5.093 5.093a1.382 1.382 0 0 0 .993.414 1.396 1.396 0 0 0 .993-.414 1.382 1.382 0 0 0 0-1.986l-5.093-5.093a1.382 1.382 0 0 0-.993-.414 1.396 1.396 0 0 0-.993.414z" />
          </svg>
        );
      case 'portfolio':
        return <Globe className="h-4 w-4" />;
    }
  };

  return (
    <div
      role="list"
      aria-label="Social and coding profiles"
      className={`flex items-center gap-1.5 ${className}`}
    >
      {links.map((link) => {
        const isHovered = activeTooltip === link.id;

        if (link.disabled) {
          return (
            <div
              key={link.id}
              role="listitem"
              className="relative inline-flex"
              onMouseEnter={() => setActiveTooltip(link.id)}
              onMouseLeave={() => setActiveTooltip(null)}
              onFocus={() => setActiveTooltip(link.id)}
              onBlur={() => setActiveTooltip(null)}
            >
              <button
                type="button"
                disabled
                aria-label={`${link.name} (Currently unavailable)`}
                aria-disabled="true"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/60 bg-slate-100/50 text-slate-400 opacity-50 cursor-not-allowed transition-all"
              >
                {renderIcon(link.iconName)}
              </button>

              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    role="tooltip"
                    initial={{ opacity: 0, y: 6, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.95 }}
                    transition={{ duration: 0.12 }}
                    className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-white shadow-xl ring-1 ring-white/10 z-50"
                  >
                    {link.tooltip}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 -translate-y-px border-4 border-transparent border-t-slate-900" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        }

        const isSelfLink = link.url === '#';

        return (
          <div
            key={link.id}
            role="listitem"
            className="relative inline-flex"
            onMouseEnter={() => setActiveTooltip(link.id)}
            onMouseLeave={() => setActiveTooltip(null)}
            onFocus={() => setActiveTooltip(link.id)}
            onBlur={() => setActiveTooltip(null)}
          >
            <motion.a
              href={link.url}
              target={isSelfLink ? undefined : '_blank'}
              rel={isSelfLink ? undefined : 'noopener noreferrer'}
              onClick={
                isSelfLink
                  ? (e) => {
                      e.preventDefault();
                    }
                  : undefined
              }
              aria-label={link.name}
              whileHover={{ scale: 1.08, y: -1 }}
              whileTap={{ scale: 0.94 }}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 text-slate-700 shadow-2xs hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              {renderIcon(link.iconName)}
            </motion.a>

            <AnimatePresence>
              {isHovered && (
                <motion.div
                  role="tooltip"
                  initial={{ opacity: 0, y: 6, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.95 }}
                  transition={{ duration: 0.12 }}
                  className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-white shadow-xl ring-1 ring-white/10 z-50"
                >
                  {link.tooltip}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 -translate-y-px border-4 border-transparent border-t-slate-900" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};

export default SocialLinks;

