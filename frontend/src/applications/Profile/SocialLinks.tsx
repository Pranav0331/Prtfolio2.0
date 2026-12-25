import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { SocialLink } from '../../types/profile.types';
import { SocialIcon } from '../../components/shared/SocialIcon';

interface SocialLinksProps {
  links: SocialLink[];
  className?: string;
}

export const SocialLinks: React.FC<SocialLinksProps> = ({ links, className = '' }) => {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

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
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/60 dark:border-white/10 bg-slate-100/50 dark:bg-white/[0.04] text-slate-400 dark:text-slate-500 opacity-50 cursor-not-allowed transition-all"
              >
                <SocialIcon type={link.iconName} className="h-4 w-4" />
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
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 dark:border-white/15 bg-slate-50 dark:bg-white/[0.06] text-slate-700 dark:text-slate-200 shadow-2xs hover:border-slate-300 dark:hover:border-white/25 hover:bg-slate-100 dark:hover:bg-white/[0.12] hover:text-slate-900 dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <SocialIcon type={link.iconName} className="h-4 w-4" />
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

