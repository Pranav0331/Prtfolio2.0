import React from 'react';
import { Layers, Bot, Binary, Trophy, Box } from 'lucide-react';

const INTERESTS = [
  {
    id: 'fullstack',
    title: 'Full Stack Development',
    description: 'Engineering responsive, desktop-like web applications with robust component architectures and fast APIs.',
    icon: Layers,
    color: 'from-blue-600 to-cyan-600',
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    description: 'Exploring LLM workflows, conversational assistants, sentiment analysis, and machine learning models.',
    icon: Bot,
    color: 'from-purple-600 to-indigo-600',
  },
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    description: 'Designing efficient, space/time-optimized algorithmic solutions and mastering core CS principles.',
    icon: Binary,
    color: 'from-emerald-600 to-teal-600',
  },
  {
    id: 'cp',
    title: 'Competitive Programming',
    description: 'Active problem solving on CodeChef (3★ rated), tackling speed, logic, and dynamic edge cases.',
    icon: Trophy,
    color: 'from-amber-600 to-orange-600',
  },
  {
    id: 'products',
    title: 'Building Useful Products',
    description: 'Transforming ideas into polished, user-centric software tools that solve practical real-world problems.',
    icon: Box,
    color: 'from-rose-600 to-pink-600',
  },
];

export const InterestsSection: React.FC = () => {
  return (
    <section className="space-y-3.5 select-none">
      <div className="flex items-center gap-2 pb-1 border-b border-black/10 dark:border-white/10">
        <Layers className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
          Technical Interests
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {INTERESTS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className="p-4 rounded-xl bg-white dark:bg-white/[0.03] hover:bg-slate-50 dark:hover:bg-white/[0.06] border border-black/[0.08] dark:border-white/10 shadow-2xs dark:shadow-none space-y-2 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <div
                  className={`h-8 w-8 rounded-lg bg-gradient-to-tr ${item.color} flex items-center justify-center text-white shadow-md`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white tracking-tight">
                  {item.title}
                </h3>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default InterestsSection;

