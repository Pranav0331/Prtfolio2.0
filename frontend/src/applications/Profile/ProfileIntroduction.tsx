import React, { useMemo } from 'react';
import { EXPERIENCE_DATA } from '../../data/experience';
import type { ProfileIntro } from '../../types/profile.types';

interface ProfileIntroductionProps {
  intro: ProfileIntro;
}

const COMPANY_BRANDING = [
  {
    id: 'meraken-technologies',
    displayName: 'Meraken',
    logoSrc: '/assets/companies/meraken.svg',
    logoAlt: 'Meraken Technologies official logo',
  },
  {
    id: 'inamigos-foundation',
    displayName: 'InAmigos Foundation',
    logoSrc: '/assets/companies/inamigos.webp',
    logoAlt: 'InAmigos Foundation official logo',
  },
] as const;

export const ProfileIntroduction: React.FC<ProfileIntroductionProps> = ({ intro }) => {
  const companies = useMemo(
    () =>
      COMPANY_BRANDING.map((brand) => {
        const exp = EXPERIENCE_DATA.find((item) => item.id === brand.id);
        return {
          ...brand,
          role: exp?.role ?? '',
        };
      }),
    []
  );

  return (
    <div className="px-5 sm:px-6 pt-1 pb-1.5 space-y-1.5">
      <div className="space-y-0.5">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-[#F5F5F5] tracking-tight">
          {intro.greeting}
        </h2>
        <p className="text-xs sm:text-[13px] leading-snug text-slate-600 dark:text-[#A1A1AA] font-normal">
          {intro.headline}
        </p>
      </div>

      <div className="rounded-xl bg-slate-50/90 dark:bg-[#242424] border border-slate-200/70 dark:border-[#2A2A2A] px-3 py-2.5 text-xs leading-relaxed text-slate-700 dark:text-[#F5F5F5]/90 space-y-2">
        <p>{intro.description}</p>

        {/* Compact non-interactive experience branding */}
        <div className="pt-2 border-t border-slate-200/70 dark:border-[#303030] space-y-1.5">
          <p className="text-[11px] font-medium text-slate-500 dark:text-[#8E8E93]">
            Previously worked at
          </p>
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-2.5">
            {companies.map((company) => (
              <div key={company.id} className="flex items-center gap-2.5 min-w-0">
                <img
                  src={company.logoSrc}
                  alt={company.logoAlt}
                  width={30}
                  height={30}
                  className="h-[30px] w-[30px] shrink-0 rounded-lg object-cover ring-1 ring-black/10 dark:ring-white/15"
                />
                <div className="min-w-0 leading-tight">
                  <div className="text-xs font-semibold text-slate-900 dark:text-[#F5F5F5] truncate">
                    {company.displayName}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-[#A1A1AA] truncate">
                    {company.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileIntroduction;
