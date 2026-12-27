import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Sparkles } from 'lucide-react';
import type { ProfileAvatar as ProfileAvatarType, ProfileEducation } from '../../types/profile.types';
import { ProfileAvatar } from '../../components/shared/ProfileAvatar';

interface ProfileHeaderProps {
  name: string;
  designation: string;
  education: ProfileEducation;
  avatar: ProfileAvatarType;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  name,
  designation,
  education,
  avatar,
}) => {
  return (
    <div className="relative">
      {/* 1. Abstract Blue/Purple Flowing Cover Banner (98px height) */}
      <div
        className="relative h-[98px] w-full overflow-hidden rounded-t-[22px] bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-950"
        role="presentation"
        aria-hidden="true"
      >
        {/* Dynamic flowing curves matching desktop wallpaper aesthetic */}
        <svg
          className="absolute inset-0 h-full w-full object-cover opacity-90"
          viewBox="0 0 600 120"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="headerGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.8" />
              <stop offset="45%" stopColor="#3b82f6" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="headerGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0.6" />
              <stop offset="60%" stopColor="#2563eb" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.7" />
            </linearGradient>
            <radialGradient id="specularGlow" cx="20%" cy="10%" r="60%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Background curved ribbons */}
          <path
            d="M-50,130 C120,40 280,120 440,30 C520,-10 590,20 650,40 L650,130 Z"
            fill="url(#headerGrad1)"
          />
          <path
            d="M-30,130 C150,70 300,10 460,80 C540,110 580,90 640,60 L640,130 Z"
            fill="url(#headerGrad2)"
            fillOpacity="0.85"
          />
          {/* Top gloss sheen */}
          <rect width="600" height="120" fill="url(#specularGlow)" />
        </svg>

        {/* Subtle status pill on top right */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/30 px-2 sm:px-2.5 py-1 text-[10px] sm:text-[11px] font-medium text-white/95 backdrop-blur-md shadow-sm">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="truncate max-w-[125px] sm:max-w-none">Open to Opportunities</span>
        </div>
      </div>

      {/* 2. Profile Avatar & Primary Identification */}
      <div className="px-5 sm:px-6 pt-0 pb-1.5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 -mt-9 sm:-mt-10 mb-2">
          {/* Avatar Container */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="relative h-[74px] w-[74px] sm:h-[78px] sm:w-[78px] shrink-0 rounded-full border-4 border-white dark:border-[#1C1C1E] bg-slate-100 dark:bg-[#242424] shadow-md ring-1 ring-black/10 dark:ring-[#383838] overflow-hidden"
          >
            <ProfileAvatar
              src={avatar.src}
              alt={avatar.alt}
              fallbackInitials={avatar.fallbackInitials}
              className="h-full w-full rounded-full"
              fallbackTextClassName="text-2xl"
              loading="eager"
            />
          </motion.div>

          {/* Quick Tag / Branch highlight on desktop */}
          <div className="hidden sm:flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-[#A1A1AA] bg-slate-100/90 dark:bg-[#242424] border border-slate-200/80 dark:border-[#383838] px-2.5 py-1 rounded-full">
            <Sparkles className="h-3 w-3 text-indigo-600 dark:text-[#0A84FF] shrink-0" />
            <span>Developer & Tech Explorer</span>
          </div>
        </div>

        {/* 3. Name & Designation */}
        <div className="space-y-1">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F5F5F5]">
            {name}
          </h1>
          <p className="text-sm font-semibold text-blue-600 dark:text-[#0A84FF] sm:text-[15px]">
            {designation}
          </p>
        </div>

        {/* 4. Education & Academic Affiliation */}
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-[#A1A1AA]">
          <div className="flex items-center gap-1.5 font-medium text-slate-700 dark:text-[#F5F5F5]">
            <GraduationCap className="h-4 w-4 text-indigo-600 dark:text-[#0A84FF] shrink-0" />
            <span>{education.institution}</span>
          </div>
          <span className="hidden sm:inline text-slate-300 dark:text-[#8E8E93]">•</span>
          <span className="rounded-md bg-slate-100 dark:bg-[#242424] border border-transparent dark:border-[#383838] px-2 py-0.5 font-medium text-slate-600 dark:text-[#A1A1AA]">
            {education.branch}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
