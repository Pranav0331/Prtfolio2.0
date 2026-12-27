import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowUpRight } from 'lucide-react';
import { SocialLinks } from './SocialLinks';
import type { SocialLink } from '../../types/profile.types';

interface ProfileActionsProps {
  socialLinks: SocialLink[];
  ctaLabel: string;
  onConnect?: () => void;
}

export const ProfileActions: React.FC<ProfileActionsProps> = ({
  socialLinks,
  ctaLabel,
  onConnect,
}) => {
  return (
    <div className="px-5 sm:px-6 pt-2 pb-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100 dark:border-[#2A2A2A] mt-1">
      {/* 1. Primary Call To Action Button ("Let's Connect") */}
      <motion.button
        type="button"
        onClick={onConnect}
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 active:bg-blue-700 dark:bg-[#0A84FF] dark:hover:bg-[#0071E3] px-5 py-2.5 text-xs sm:text-[13px] font-semibold text-white shadow-md shadow-blue-500/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A84FF] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#1C1C1E] cursor-pointer select-none"
        aria-label="Let's Connect"
      >
        <Mail className="h-4 w-4" />
        <span>{ctaLabel}</span>
        <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
      </motion.button>

      {/* 2. Professional Social Profiles */}
      <div className="flex items-center justify-between sm:justify-end gap-2">
        <span className="text-[11px] font-medium text-slate-400 dark:text-[#8E8E93] hidden lg:inline">
          Socials:
        </span>
        <SocialLinks links={socialLinks} />
      </div>
    </div>
  );
};

export default ProfileActions;

