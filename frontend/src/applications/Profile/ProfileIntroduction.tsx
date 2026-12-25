import React from 'react';
import type { ProfileIntro } from '../../types/profile.types';

interface ProfileIntroductionProps {
  intro: ProfileIntro;
}

export const ProfileIntroduction: React.FC<ProfileIntroductionProps> = ({ intro }) => {
  return (
    <div className="px-5 sm:px-6 py-2.5 space-y-2">
      <div className="space-y-1">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white tracking-tight">
          {intro.greeting}
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-300 font-normal">
          {intro.headline}
        </p>
      </div>

      <div className="rounded-xl bg-slate-50/90 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/[0.08] p-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
        <p>{intro.description}</p>
      </div>
    </div>
  );
};

export default ProfileIntroduction;

