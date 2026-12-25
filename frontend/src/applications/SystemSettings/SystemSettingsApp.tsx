import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { SettingsSidebar } from './SettingsSidebar';
import { AppearanceSettings } from './AppearanceSettings';
import { WallpaperSettings } from './WallpaperSettings';
import { LockScreenSettings } from './LockScreenSettings';
import { AboutSystemSettings } from './AboutSystemSettings';
import type { SettingsPageId } from '../../types/settings.types';

const PAGE_TITLES: Record<SettingsPageId, string> = {
  appearance: 'Appearance',
  wallpaper: 'Wallpaper',
  'lock-screen': 'Lock Screen',
  about: 'About This System',
};

export const SystemSettingsApp: React.FC = () => {
  const {
    activeSettingsPage,
    canGoBack,
    canGoForward,
    navigateSettingsPage,
    goBackSettingsPage,
    goForwardSettingsPage,
  } = useSettings();

  const [searchQuery, setSearchQuery] = useState('');

  const handleSelectPage = (page: SettingsPageId) => {
    navigateSettingsPage(page);
    if (searchQuery) {
      setSearchQuery('');
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-full w-full min-w-0 bg-[#F5F5F7] dark:bg-[#18181b] text-slate-900 dark:text-neutral-100 overflow-hidden">
      {/* Navigation Sidebar */}
      <SettingsSidebar
        activePage={activeSettingsPage}
        onSelectPage={handleSelectPage}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Main Content Pane */}
      <div className="flex-1 min-w-0 flex flex-col h-full overflow-hidden">
        {/* Sub-Toolbar Header with Back / Forward & Page Title */}
        <div className="flex items-center gap-2 border-b border-black/[0.08] dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.02] px-4 py-2.5 shrink-0 select-none">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={goBackSettingsPage}
              disabled={!canGoBack}
              aria-label="Previous settings page"
              className="flex h-6 w-6 items-center justify-center rounded-md border border-black/10 dark:border-white/10 text-slate-600 dark:text-neutral-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={goForwardSettingsPage}
              disabled={!canGoForward}
              aria-label="Next settings page"
              className="flex h-6 w-6 items-center justify-center rounded-md border border-black/10 dark:border-white/10 text-slate-600 dark:text-neutral-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <h2 className="text-[14px] font-semibold tracking-tight text-slate-900 dark:text-white truncate">
            {PAGE_TITLES[activeSettingsPage]}
          </h2>
        </div>

        {/* Scrollable Settings Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 [scrollbar-width:thin] [scrollbar-color:rgba(120,120,120,0.3)_transparent]">
          <div className="mx-auto max-w-[680px]">
            {activeSettingsPage === 'appearance' && <AppearanceSettings />}
            {activeSettingsPage === 'wallpaper' && <WallpaperSettings />}
            {activeSettingsPage === 'lock-screen' && <LockScreenSettings />}
            {activeSettingsPage === 'about' && <AboutSystemSettings />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemSettingsApp;
