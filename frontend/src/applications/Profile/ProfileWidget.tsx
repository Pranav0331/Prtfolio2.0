import React from 'react';
import { motion } from 'framer-motion';
import { ProfileHeader } from './ProfileHeader';
import { ProfileIntroduction } from './ProfileIntroduction';
import { ProfileStats } from './ProfileStats';
import { ProfileActions } from './ProfileActions';
import { PROFILE_DATA } from '../../data/profile';
import type { ProfileWidgetProps } from '../../types/profile.types';

export const ProfileWidget: React.FC<ProfileWidgetProps> = ({
  data = PROFILE_DATA,
  onConnect,
  className = '',
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{
        y: -3,
        transition: { duration: 0.2, ease: 'easeOut' },
      }}
      className={`group relative w-full min-w-0 max-w-[590px] rounded-[22px] border border-white/70 dark:border-white/15 bg-white/95 dark:bg-slate-900/92 text-slate-800 dark:text-slate-100 shadow-2xl shadow-slate-950/30 dark:shadow-black/60 backdrop-blur-2xl ring-1 ring-black/[0.08] dark:ring-white/10 transition-shadow duration-300 hover:shadow-indigo-950/35 overflow-hidden select-text ${className}`}
      aria-label={`${data.name} — Developer Profile`}
    >
      {/* 1. Header with Cover Banner, Avatar, Name, Designation & Education */}
      <ProfileHeader
        name={data.name}
        designation={data.designation}
        education={data.education}
        avatar={data.avatar}
      />

      {/* 2. Personal Introduction & Mission Statement */}
      <ProfileIntroduction intro={data.intro} />

      {/* 3. Verified Achievement Statistics */}
      <ProfileStats achievements={data.achievements} />

      {/* 4. Action Row: Let's Connect + Social Links */}
      <ProfileActions
        socialLinks={data.socialLinks}
        ctaLabel={data.cta.label}
        onConnect={onConnect}
      />
    </motion.article>
  );
};

export default ProfileWidget;
