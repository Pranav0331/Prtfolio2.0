import React, { useState } from 'react';
import {
  User,
  GraduationCap,
  Milestone,
  Layers,
  Share2,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';
import { AboutHeader } from './AboutHeader';
import { EducationSection } from './EducationSection';
import { JourneyTimeline } from './JourneyTimeline';
import { InterestsSection } from './InterestsSection';
import { PROFILE_DATA } from '../../data/profile';

type AboutSectionTab = 'all' | 'overview' | 'education' | 'journey' | 'interests' | 'connect';

interface AboutAppProps {
  className?: string;
  isOpen?: boolean;
  onClose?: () => void;
  embedded?: boolean;
}

export const AboutApp: React.FC<AboutAppProps> = ({ className = '' }) => {
  const [activeTab, setActiveTab] = useState<AboutSectionTab>('all');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navItems = [
    { id: 'all', label: 'All Sections', icon: User },
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'journey', label: 'Developer Journey', icon: Milestone },
    { id: 'interests', label: 'Interests', icon: Layers },
    { id: 'connect', label: 'Connect & Socials', icon: Share2 },
  ];

  return (
    <div className={`flex flex-col md:flex-row h-full w-full bg-slate-50/90 dark:bg-[#121212] text-slate-900 dark:text-[#F5F5F5] select-none overflow-hidden ${className}`}>
      {/* Left Navigation Sidebar (Desktop) */}
      <aside className="hidden md:flex w-52 shrink-0 flex-col border-r border-black/[0.08] dark:border-[#2A2A2A] bg-slate-100/75 dark:bg-[#181818] p-3 space-y-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#8E8E93] px-2.5">
            About Me
          </span>
          <nav className="mt-2 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isSelected = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id as AboutSectionTab);
                    if (item.id !== 'all') {
                      scrollToSection(`about-sec-${item.id}`);
                    }
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--system-accent)] text-[var(--system-accent-contrast)] shadow-sm'
                      : 'text-slate-700 dark:text-[#A1A1AA] hover:bg-black/[0.05] dark:hover:bg-[#303030] hover:text-slate-950 dark:hover:text-[#F5F5F5]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5" />
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight className="h-3 w-3 opacity-60" />
                </button>
              );
            })}
          </nav>
        </div>

        {/* Quick Identity Card */}
        <div className="mt-auto p-3 rounded-xl bg-white dark:bg-[#1C1C1E] border border-black/[0.07] dark:border-[#383838] text-[11px] space-y-1 text-slate-600 dark:text-[#A1A1AA] shadow-2xs dark:shadow-none">
          <p className="font-semibold text-slate-900 dark:text-[#F5F5F5]">Pranav Mathur</p>
          <p className="text-[10px] text-blue-600 dark:text-[#0A84FF]">{PROFILE_DATA.education.branch}</p>
          <p className="text-[10px] text-slate-500 dark:text-[#8E8E93]">ABES Engineering College</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 [scrollbar-width:thin] [scrollbar-color:rgba(15,23,42,0.18)_transparent] dark:[scrollbar-color:rgba(255,255,255,0.22)_transparent]">
        {/* 1. Header with Photograph & Socials */}
        <div id="about-sec-overview">
          <AboutHeader />
        </div>

        {/* 2. Authentic Introduction */}
        <section className="space-y-2 p-5 rounded-2xl bg-white dark:bg-[#1C1C1E] border border-black/[0.08] dark:border-[#383838] shadow-sm dark:shadow-none select-text">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#8E8E93]">
            Introduction
          </h2>
          <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-[#A1A1AA] leading-relaxed">
            <p className="font-medium text-slate-900 dark:text-[#F5F5F5]">
              Hey, I'm Pranav Mathur.
            </p>
            <p>
              I'm an engineering student passionate about software development, building modern web applications and exploring innovative technologies.
            </p>
            <p>
              I enjoy solving programming problems, participating in hackathons and developing practical solutions using modern technology.
            </p>
          </div>
        </section>

        {/* 3. Education Section */}
        <div id="about-sec-education">
          <EducationSection />
        </div>

        {/* 4. Developer Journey Timeline */}
        <div id="about-sec-journey">
          <JourneyTimeline />
        </div>

        {/* 5. Interests Section */}
        <div id="about-sec-interests">
          <InterestsSection />
        </div>

        {/* 6. Social Links Section */}
        <section id="about-sec-connect" className="space-y-3 select-none">
          <div className="flex items-center gap-2 pb-1 border-b border-black/10 dark:border-[#2A2A2A]">
            <Share2 className="h-4 w-4 text-blue-600 dark:text-[#0A84FF]" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-[#F5F5F5]">
              Social Links & Coordinates
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {PROFILE_DATA.socialLinks.map((link) => {
              if (link.disabled || !link.url || link.url === '#') {
                return (
                  <div
                    key={link.id}
                    className="p-3.5 rounded-xl bg-slate-100 dark:bg-[#1C1C1E] border border-slate-200 dark:border-[#383838] space-y-1 opacity-60"
                  >
                    <span className="text-xs font-bold text-slate-500 dark:text-[#A1A1AA]">{link.name}</span>
                    <p className="text-[10px] text-slate-400 dark:text-[#8E8E93]">To be configured</p>
                  </div>
                );
              }

              return (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-[#1C1C1E] hover:bg-slate-100/80 dark:hover:bg-[#303030] border border-black/[0.08] dark:border-[#383838] shadow-2xs dark:shadow-none transition-colors group"
                >
                  <div className="space-y-0.5 truncate">
                    <span className="text-xs font-bold text-slate-900 dark:text-[#F5F5F5] group-hover:text-blue-600 dark:group-hover:text-[#0A84FF] transition-colors">
                      {link.name}
                    </span>
                    <p className="text-[10px] text-slate-500 dark:text-[#A1A1AA] truncate">
                      {link.url.replace(/^https?:\/\//, '')}
                    </p>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400 dark:text-[#8E8E93] group-hover:text-slate-900 dark:group-hover:text-[#F5F5F5] transition-colors" />
                </a>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};

export default AboutApp;
