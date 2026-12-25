import React, { useState, useMemo } from 'react';
import { Award, Trophy, Star, ShieldCheck } from 'lucide-react';
import { AchievementFilters } from './AchievementFilters';
import { AchievementGrid } from './AchievementGrid';
import {
  ACHIEVEMENTS_DATA,
  getAchievementCategoryFilters,
} from '../../data/achievements';
import type {
  AchievementCategory,
} from '../../types/achievement.types';

interface AchievementsAppProps {
  className?: string;
  isOpen?: boolean;
  onClose?: () => void;
  embedded?: boolean;
}

export const AchievementsApp: React.FC<AchievementsAppProps> = ({ className = '' }) => {
  const [activeCategory, setActiveCategory] = useState<AchievementCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Category filters with dynamic counts
  const categories = useMemo(() => getAchievementCategoryFilters(), []);

  // Filter achievements based on category & search query
  const filteredAchievements = useMemo(() => {
    return ACHIEVEMENTS_DATA.filter((item) => {
      // 1. Category Filter
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }

      // 2. Search Query Filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesCategory = item.category.toLowerCase().includes(q);
        const matchesEvent = item.eventOrPlatform.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        const matchesBadge = item.badge?.toLowerCase().includes(q);
        const matchesRecognition = item.recognition?.toLowerCase().includes(q);

        return (
          matchesTitle ||
          matchesCategory ||
          matchesEvent ||
          matchesDesc ||
          matchesBadge ||
          matchesRecognition
        );
      }

      return true;
    });
  }, [activeCategory, searchQuery]);

  const handleResetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
  };

  return (
    <div
      className={`flex flex-col h-full w-full bg-slate-50/90 dark:bg-slate-950/40 text-slate-900 dark:text-slate-100 select-none overflow-hidden ${className}`}
    >
      {/* Top Header */}
      <header className="border-b border-black/[0.08] dark:border-white/10 bg-white/85 dark:bg-slate-900/60 p-5 md:p-6 backdrop-blur-md shrink-0 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-500 via-orange-500 to-yellow-600 text-white shadow-lg ring-1 ring-black/10 dark:ring-white/20">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg md:text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Achievements & Recognition
                </h1>
                <span className="flex items-center gap-1 text-[10px] font-semibold text-amber-700 dark:text-amber-400 bg-amber-500/12 dark:bg-amber-500/10 px-2 py-0.5 rounded-full ring-1 ring-amber-500/25">
                  <ShieldCheck className="h-3 w-3" />
                  Verified
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                Hackathon awards, competitive programming milestones, and technical recognitions.
              </p>
            </div>
          </div>

          {/* Quick Metrics Badges */}
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 text-xs flex items-center gap-2">
              <Trophy className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
              <div>
                <span className="text-slate-500 dark:text-slate-400 text-[10px] block">Total</span>
                <span className="font-bold text-slate-900 dark:text-white font-mono">{ACHIEVEMENTS_DATA.length} Honors</span>
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 text-xs flex items-center gap-2">
              <Star className="h-3.5 w-3.5 text-rose-500 dark:text-rose-400" />
              <div>
                <span className="text-slate-500 dark:text-slate-400 text-[10px] block">Rating</span>
                <span className="font-bold text-blue-600 dark:text-cyan-400 font-mono">3★ CodeChef</span>
              </div>
            </div>
          </div>
        </div>

        {/* Filters & Search Component */}
        <AchievementFilters
          categories={categories}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          totalFiltered={filteredAchievements.length}
          totalAll={ACHIEVEMENTS_DATA.length}
          onSelectCategory={setActiveCategory}
          onSearchChange={setSearchQuery}
        />
      </header>

      {/* Main Content Area: Scrollable Card Grid */}
      <div className="flex-1 overflow-y-auto p-5 md:p-6">
        <AchievementGrid
          achievements={filteredAchievements}
          searchQuery={searchQuery}
          onResetFilters={handleResetFilters}
        />
      </div>
    </div>
  );
};

