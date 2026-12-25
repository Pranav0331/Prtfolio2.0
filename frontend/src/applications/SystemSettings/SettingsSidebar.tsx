import React, { useMemo } from 'react';
import { Palette, Image as ImageIcon, Lock, Info, Search, X } from 'lucide-react';
import { PROFILE_DATA } from '../../data/profile';
import { ProfileAvatar } from '../../components/shared/ProfileAvatar';
import type { SettingsPageId } from '../../types/settings.types';

interface SettingsNavItem {
  id: SettingsPageId;
  label: string;
  keywords: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const SETTINGS_NAV_ITEMS: SettingsNavItem[] = [
  {
    id: 'appearance',
    label: 'Appearance',
    keywords: ['theme', 'auto', 'light', 'dark', 'glass', 'clear', 'tinted', 'accent', 'highlight', 'selection', 'reset'],
    icon: Palette,
  },
  {
    id: 'wallpaper',
    label: 'Wallpaper',
    keywords: ['background', 'photo', 'upload', 'custom', 'solid', 'color', 'apple glow', 'neon pro', 'developer dog', 'liquid glass'],
    icon: ImageIcon,
  },
  {
    id: 'lock-screen',
    label: 'Lock Screen',
    keywords: ['lock', 'clock', '12h', '24h', 'date', 'avatar', 'preview', 'sleep'],
    icon: Lock,
  },
  {
    id: 'about',
    label: 'About',
    keywords: ['system', 'version', 'portfolio os', 'developer', 'pranav', 'education', 'resume', 'projects', 'contact', 'github', 'stack'],
    icon: Info,
  },
];

interface SettingsSidebarProps {
  activePage: SettingsPageId;
  onSelectPage: (page: SettingsPageId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export const SettingsSidebar: React.FC<SettingsSidebarProps> = ({
  activePage,
  onSelectPage,
  searchQuery,
  onSearchChange,
}) => {
  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SETTINGS_NAV_ITEMS;
    return SETTINGS_NAV_ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.some((kw) => kw.includes(q))
    );
  }, [searchQuery]);

  return (
    <aside
      aria-label="System Settings Navigation"
      className="w-full md:w-[228px] shrink-0 border-b md:border-b-0 md:border-r border-black/[0.08] dark:border-white/[0.08] bg-slate-100/80 dark:bg-white/[0.03] p-3 flex flex-col gap-3 select-none"
    >
      {/* Portfolio Owner Identity */}
      <div className="flex items-center gap-2.5 px-1.5 pt-0.5">
        <ProfileAvatar
          src={PROFILE_DATA.avatar.src}
          alt={PROFILE_DATA.avatar.alt}
          fallbackInitials={PROFILE_DATA.avatar.fallbackInitials}
          className="h-9 w-9 shrink-0 rounded-full ring-1 ring-black/10 dark:ring-white/15"
        />
        <div className="min-w-0">
          <div className="text-[13px] font-semibold text-slate-900 dark:text-white truncate leading-tight">
            {PROFILE_DATA.name}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-neutral-400 truncate mt-0.5">
            Portfolio Owner
          </div>
        </div>
      </div>

      {/* Functional Settings Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 dark:text-neutral-500" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search"
          aria-label="Search settings"
          className="w-full rounded-lg border border-black/10 dark:border-white/10 bg-white/80 dark:bg-white/[0.06] pl-8 pr-7 py-1.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-[var(--system-accent)]"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Clear settings search"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
          >
            <X className="h-3 w-3" />
          </button>
        )}
      </div>

      {/* Navigation Pages */}
      {filteredItems.length > 0 ? (
        <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-x-visible pb-0.5 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {filteredItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectPage(item.id)}
                aria-current={isActive ? 'page' : undefined}
                style={
                  isActive
                    ? {
                        backgroundColor: 'var(--system-accent)',
                        color: 'var(--system-accent-contrast)',
                      }
                    : undefined
                }
                className={`flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer shrink-0 md:shrink md:w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--system-accent)] ${
                  isActive
                    ? 'shadow-xs'
                    : 'text-slate-700 dark:text-neutral-300 hover:bg-black/[0.05] dark:hover:bg-white/[0.07] hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      ) : (
        <div className="px-2 py-3 text-center text-[11px] text-slate-500 dark:text-neutral-400">
          No settings match &ldquo;{searchQuery}&rdquo;
        </div>
      )}
    </aside>
  );
};

export default SettingsSidebar;
