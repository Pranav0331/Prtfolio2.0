import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, Star, ShieldCheck } from 'lucide-react';
import type { AchievementStat, AchievementIconType } from '../../types/profile.types';

interface ProfileStatsProps {
  achievements: AchievementStat[];
}

export const ProfileStats: React.FC<ProfileStatsProps> = ({ achievements }) => {
  const renderIcon = (type: AchievementIconType) => {
    switch (type) {
      case 'codechef':
        return (
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 ring-1 ring-amber-500/20">
            <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
          </div>
        );
      case 'hackathon':
        return (
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-500/10 text-purple-600 ring-1 ring-purple-500/20">
            <Trophy className="h-4 w-4 text-purple-600" />
          </div>
        );
      case 'sih':
        return (
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 ring-1 ring-blue-500/20">
            <ShieldCheck className="h-4 w-4 text-blue-600" />
          </div>
        );
      default:
        return (
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
            <Award className="h-4 w-4" />
          </div>
        );
    }
  };

  return (
    <div className="px-5 sm:px-6 py-1.5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {achievements.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            whileHover={{ y: -2, transition: { duration: 0.15 } }}
            className="group flex flex-col justify-between rounded-xl border border-slate-200/80 dark:border-[#383838] bg-slate-50/70 dark:bg-[#242424] p-2.5 shadow-xs hover:border-slate-300 dark:hover:border-[#4A4A4D] hover:bg-slate-50 dark:hover:bg-[#303030] transition-colors"
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              {renderIcon(item.iconName)}
              {item.badge && (
                <span className="text-[10px] font-semibold text-slate-500 dark:text-[#A1A1AA] bg-white dark:bg-[#2C2C2E] border border-slate-200/80 dark:border-[#383838] px-2 py-0.5 rounded-full shadow-2xs">
                  {item.badge}
                </span>
              )}
            </div>

            <div>
              <div className="text-[13px] sm:text-sm font-bold text-slate-900 dark:text-[#F5F5F5] tracking-tight leading-snug">
                {item.value}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-[#A1A1AA] font-medium mt-0.5 leading-snug">
                {item.label}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ProfileStats;
