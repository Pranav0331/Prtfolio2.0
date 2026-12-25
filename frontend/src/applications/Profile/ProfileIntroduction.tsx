import React from 'react';
import type { ProfileIntro } from '../../types/profile.types';

interface ProfileIntroductionProps {
  intro: ProfileIntro;
}

export const ProfileIntroduction: React.FC<ProfileIntroductionProps> = ({ intro }) => {
  return (
    <div className="px-5 sm:px-6 py-2.5 space-y-2">
      <div className="space-y-1">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-[#F5F5F5] tracking-tight">
          {intro.greeting}
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-[#A1A1AA] font-normal">
          {intro.headline}
        </p>
      </div>

      <div className="rounded-xl bg-slate-50/90 dark:bg-[#242424] border border-slate-200/70 dark:border-[#2A2A2A] p-3 text-xs leading-relaxed text-slate-700 dark:text-[#F5F5F5]/90">
        <p>{intro.description}</p>
      </div>
    </div>
  );
};

export default ProfileIntroduction;

