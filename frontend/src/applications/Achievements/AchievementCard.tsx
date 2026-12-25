import React from 'react';
import { motion } from 'framer-motion';
import {
  Trophy,
  Award,
  Star,
  Medal,
  Users,
  ExternalLink,
  Calendar,
  Sparkles,
} from 'lucide-react';
import type { AchievementItem } from '../../types/achievement.types';

interface AchievementCardProps {
  achievement: AchievementItem;
}

export const AchievementCard: React.FC<AchievementCardProps> = ({ achievement }) => {
  // Category-based icon and theme colors
  const getCategoryStyles = (category: string) => {
    switch (category) {
      case 'Hackathons':
        return {
          icon: Trophy,
          iconBg: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 ring-1 ring-amber-500/30',
          badgeBg: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25',
        };
      case 'Competitive Programming':
        return {
          icon: Star,
          iconBg: 'bg-rose-500/15 text-rose-600 dark:text-rose-400 ring-1 ring-rose-500/30',
          badgeBg: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/25',
        };
      case 'Certifications':
        return {
          icon: Medal,
          iconBg: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/30',
          badgeBg: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
        };
      case 'Developer Community':
        return {
          icon: Users,
          iconBg: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-400 ring-1 ring-cyan-500/30',
          badgeBg: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/25',
        };
      default:
        return {
          icon: Award,
          iconBg: 'bg-purple-500/15 text-purple-600 dark:text-purple-400 ring-1 ring-purple-500/30',
          badgeBg: 'bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/25',
        };
    }
  };

  const styles = getCategoryStyles(achievement.category);
  const IconComponent = styles.icon;

  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group relative flex flex-col justify-between rounded-2xl border border-black/[0.08] dark:border-white/10 bg-white dark:bg-slate-900/60 p-5 backdrop-blur-md transition-all duration-200 hover:border-black/15 dark:hover:border-white/20 hover:bg-slate-50/90 dark:hover:bg-slate-900/80 hover:shadow-xl shadow-md shadow-slate-900/[0.05] dark:shadow-lg"
    >
      <div className="space-y-3.5">
        {/* Card Header: Category Icon & Badges */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl shadow-md ${styles.iconBg}`}
            >
              <IconComponent className="h-5 w-5" />
            </div>
            <div>
              <span
                className={`inline-block text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${styles.badgeBg}`}
              >
                {achievement.category}
              </span>
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">
                {achievement.eventOrPlatform}
              </p>
            </div>
          </div>

          {/* Achievement Badge */}
          {achievement.badge && (
            <span className="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.06] text-slate-900 dark:text-white border border-slate-200 dark:border-white/10 font-mono">
              {achievement.badge}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors">
          {achievement.title}
        </h3>

        {/* Description */}
        <p className="text-xs text-slate-600 dark:text-slate-300/90 leading-relaxed">
          {achievement.description}
        </p>

        {/* Recognition / Supporting Subtext */}
        {achievement.recognition && (
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
            <Sparkles className="h-3 w-3 text-amber-500 dark:text-amber-400 shrink-0" />
            <span>{achievement.recognition}</span>
          </div>
        )}

        {/* Optional Certificate Image (only if provided and non-empty) */}
        {achievement.certificateImage && (
          <div className="mt-2 rounded-xl overflow-hidden border border-black/10 dark:border-white/10 max-h-36">
            <img
              src={achievement.certificateImage}
              alt={achievement.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        )}
      </div>

      {/* Card Footer: Date, Tag & Verification Link */}
      <div className="mt-4 pt-3 border-t border-black/[0.06] dark:border-white/5 flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          {achievement.date && (
            <span className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 font-mono">
              <Calendar className="h-3 w-3" />
              {achievement.date}
            </span>
          )}
          {achievement.highlightTag && (
            <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 dark:bg-white/[0.04] text-slate-600 dark:text-slate-400 border border-slate-200/80 dark:border-white/5">
              {achievement.highlightTag}
            </span>
          )}
        </div>

        {/* Verification Link (only rendered if URL is valid) */}
        {achievement.verificationUrl ? (
          <a
            href={achievement.verificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 transition-colors group/link"
          >
            <span>Verify</span>
            <ExternalLink className="h-3 w-3 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </a>
        ) : (
          <span className="text-[10px] text-slate-500 font-medium">Verified Credential</span>
        )}
      </div>
    </motion.div>
  );
};

