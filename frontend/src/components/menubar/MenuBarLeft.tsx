import React, { useRef, useEffect } from 'react';
import { Home, Info, Settings, Lock } from 'lucide-react';
import { MenuDropdown } from './MenuDropdown';
import type { ActiveMenuId, DropdownItem } from './menubar.types';

interface MenuBarLeftProps {
  activeMenu: ActiveMenuId;
  setActiveMenu: (menu: ActiveMenuId) => void;
  onOpenAboutSystem: () => void;
  onOpenSystemSettings: () => void;
  onLockScreen: () => void;
}

export const MenuBarLeft: React.FC<MenuBarLeftProps> = ({
  activeMenu,
  setActiveMenu,
  onOpenAboutSystem,
  onOpenSystemSettings,
  onLockScreen,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeMenu !== null) {
        e.preventDefault();
        setActiveMenu(null);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeMenu, setActiveMenu]);

  const homeMenuItems: DropdownItem[] = [
    {
      id: 'about-this-system',
      label: 'About This System',
      icon: <Info className="h-3.5 w-3.5" />,
      action: onOpenAboutSystem,
    },
    {
      id: 'system-settings',
      label: 'System Settings',
      icon: <Settings className="h-3.5 w-3.5" />,
      action: onOpenSystemSettings,
    },
    { id: 'home-divider-1', label: '', divider: true },
    {
      id: 'lock-screen',
      label: 'Lock Screen',
      icon: <Lock className="h-3.5 w-3.5" />,
      action: onLockScreen,
    },
  ];

  const handleItemSelect = (item: DropdownItem) => {
    setActiveMenu(null);
    if (item.action) {
      item.action();
    }
  };

  return (
    <div
      ref={containerRef}
      role="menubar"
      aria-label="Desktop Menu Bar"
      className="relative flex items-center shrink-0 text-[13px] font-medium tracking-tight"
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setActiveMenu(activeMenu === 'home' ? null : 'home')}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' && activeMenu !== 'home') {
            e.preventDefault();
            setActiveMenu('home');
          }
        }}
        aria-label="Home menu"
        aria-haspopup="menu"
        aria-expanded={activeMenu === 'home'}
        className={`relative flex items-center justify-center h-7 w-8 rounded-md cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--system-accent)] ${
          activeMenu === 'home'
            ? 'bg-black/10 dark:bg-white/20 text-slate-900 dark:text-white'
            : 'text-slate-800 dark:text-white/95 hover:bg-black/[0.06] dark:hover:bg-white/10'
        }`}
      >
        <Home className="h-3.5 w-3.5" />
      </button>

      <MenuDropdown
        isOpen={activeMenu === 'home'}
        items={homeMenuItems}
        onItemClick={handleItemSelect}
      />
    </div>
  );
};

export default MenuBarLeft;
