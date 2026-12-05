import React, { useRef, useEffect } from 'react';
import {
  Maximize2,
  RefreshCw,
  PlusSquare,
  Command,
  Info,
  Minimize,
  RotateCcw,
  XCircle,
  Laptop,
} from 'lucide-react';
import { MenuDropdown } from './MenuDropdown';
import { useWindowManager } from '../../hooks/useWindowManager';
import type { ActiveMenuId, DropdownItem } from './menubar.types';
import type { AppId } from '../../types/window.types';

interface MenuBarLeftProps {
  activeMenu: ActiveMenuId;
  setActiveMenu: (menu: ActiveMenuId) => void;
  onOpenAbout: () => void;
  onOpenShortcuts: () => void;
  onShowToast: (title: string, message: string) => void;
}

export const MenuBarLeft: React.FC<MenuBarLeftProps> = ({
  activeMenu,
  setActiveMenu,
  onOpenAbout,
  onOpenShortcuts,
  onShowToast,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const {
    activeAppIds,
    activeWindowId,
    minimizedAppIds,
    openWindow,
    closeWindow,
    minimizeWindow,
    restoreWindow,
    isWindowOpen,
    isWindowMinimized,
  } = useWindowManager();

  // Close menus when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeMenu !== null) {
        setActiveMenu(null);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeMenu, setActiveMenu]);

  // Fullscreen toggler
  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {
        onShowToast('Fullscreen Error', 'Browser blocked fullscreen request.');
      });
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  // Menu Items Definition
  const handleNewWindow = () => {
    const candidateApps: AppId[] = ['about', 'projects', 'skills', 'experience', 'terminal', 'contact'];
    const nextClosed = candidateApps.find((id) => !isWindowOpen(id));
    openWindow(nextClosed || 'about');
  };

  const handleMinimizeAll = () => {
    const visibleOpen = activeAppIds.filter((id) => !isWindowMinimized(id));
    if (visibleOpen.length === 0) {
      onShowToast('Window Manager', 'No active windows to minimize.');
      return;
    }
    visibleOpen.forEach((id) => minimizeWindow(id));
  };

  const fileItems: DropdownItem[] = [
    {
      id: 'new-window',
      label: 'New Window',
      icon: <PlusSquare className="h-3.5 w-3.5" />,
      action: handleNewWindow,
    },
    { id: 'div-file-1', label: '', divider: true },
    {
      id: 'close-window',
      label: 'Close Active Window',
      shortcut: '⌘W',
      disabled: !activeWindowId,
      icon: <XCircle className="h-3.5 w-3.5" />,
      action: () => {
        if (activeWindowId) closeWindow(activeWindowId);
      },
    },
    {
      id: 'close-menu',
      label: 'Close Menu',
      icon: <XCircle className="h-3.5 w-3.5" />,
      action: () => setActiveMenu(null),
    },
  ];

  const viewItems: DropdownItem[] = [
    {
      id: 'toggle-fullscreen',
      label: 'Toggle Fullscreen',
      shortcut: 'F11',
      icon: <Maximize2 className="h-3.5 w-3.5" />,
      action: handleToggleFullscreen,
    },
    {
      id: 'refresh-desktop',
      label: 'Refresh Desktop',
      shortcut: '⌘R',
      icon: <RefreshCw className="h-3.5 w-3.5" />,
      action: () => window.location.reload(),
    },
  ];

  const windowItems: DropdownItem[] = [
    {
      id: 'minimize-all',
      label: 'Minimize All Windows',
      shortcut: '⌘M',
      disabled: activeAppIds.filter((id) => !isWindowMinimized(id)).length === 0,
      icon: <Minimize className="h-3.5 w-3.5" />,
      action: handleMinimizeAll,
    },
    {
      id: 'restore-minimized',
      label: 'Restore Minimized',
      shortcut: '⇧⌘M',
      disabled: minimizedAppIds.length === 0,
      icon: <RotateCcw className="h-3.5 w-3.5" />,
      action: () => {
        const lastMin = minimizedAppIds[minimizedAppIds.length - 1];
        if (lastMin) restoreWindow(lastMin);
      },
    },
    { id: 'div-window-1', label: '', divider: true },
    {
      id: 'close-active-window',
      label: 'Close Active Window',
      shortcut: '⌘W',
      disabled: !activeWindowId,
      icon: <XCircle className="h-3.5 w-3.5" />,
      action: () => {
        if (activeWindowId) closeWindow(activeWindowId);
      },
    },
  ];

  const helpItems: DropdownItem[] = [
    {
      id: 'about-portfolio',
      label: 'About This Portfolio',
      icon: <Info className="h-3.5 w-3.5" />,
      action: onOpenAbout,
    },
    {
      id: 'keyboard-shortcuts',
      label: 'Keyboard Shortcuts',
      shortcut: '⌘/',
      icon: <Command className="h-3.5 w-3.5" />,
      action: onOpenShortcuts,
    },
  ];

  const handleMenuClick = (menuId: ActiveMenuId) => {
    setActiveMenu(activeMenu === menuId ? null : menuId);
  };

  const handleMenuHover = (menuId: ActiveMenuId) => {
    // If any menu is open, hovering adjacent triggers opens them instantly
    if (activeMenu !== null && activeMenu !== menuId) {
      setActiveMenu(menuId);
    }
  };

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
      className="flex items-center shrink-0 gap-0.5 sm:gap-1 text-[13px] font-medium tracking-tight text-white/90"
    >
      {/* 1. Apple / Desktop Icon */}
      <button
        type="button"
        onClick={() => handleMenuClick('apple')}
        onMouseEnter={() => handleMenuHover('apple')}
        aria-haspopup="menu"
        aria-expanded={activeMenu === 'apple'}
        className={`relative flex items-center justify-center px-2 py-0.5 rounded cursor-pointer transition-colors ${
          activeMenu === 'apple' ? 'bg-white/20 text-white' : 'hover:bg-white/10'
        }`}
      >
        {/* Crisp Apple Logo SVG */}
        <svg
          className="h-3.5 w-3.5 fill-current"
          viewBox="0 0 170 170"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.08-7.7-7.96-12.01-14.64-5.83-9.11-10.4-19.16-13.72-30.15-3.32-10.99-4.98-21.31-4.98-30.96 0-14.53 3.69-26.63 11.08-36.31 7.39-9.68 16.73-14.59 28.02-14.73 4.89 0 10.4 1.25 16.54 3.76 6.14 2.5 10.01 3.76 11.62 3.76 1.41 0 5.43-1.31 12.08-3.93 6.64-2.61 12.33-3.74 17.06-3.39 12.59 1.04 22.42 5.86 29.5 14.45-11.08 6.74-16.51 15.93-16.29 27.56.22 9.13 3.75 16.89 10.59 23.27 6.84 6.38 15.02 10.05 24.54 11.01-2.07 6.3-4.58 12.71-7.53 19.23zM119.22 31.84c0-7.39 2.66-14.28 7.99-20.67 5.33-6.38 11.83-10.36 19.5-11.17.22 1.09.33 2.17.33 3.26 0 7.39-2.77 14.45-8.31 21.19-5.54 6.74-12.22 10.6-20.04 11.58-.32-1.41-.47-2.8-.47-4.19z" />
        </svg>

        <MenuDropdown
          isOpen={activeMenu === 'apple'}
          items={[
            {
              id: 'about-apple',
              label: 'About This Portfolio',
              icon: <Info className="h-3.5 w-3.5" />,
              action: onOpenAbout,
            },
            { id: 'apple-div-1', label: '', divider: true },
            {
              id: 'system-settings',
              label: 'System Preferences (Coming Soon)',
              disabled: true,
              icon: <Laptop className="h-3.5 w-3.5" />,
            },
            {
              id: 'restart-portfolio',
              label: 'Restart Portfolio...',
              shortcut: '⌘R',
              icon: <RefreshCw className="h-3.5 w-3.5" />,
              action: () => window.location.reload(),
            },
          ]}
          onItemClick={handleItemSelect}
        />
      </button>

      {/* 2. Portfolio Label: Pranav (Bold Title) */}
      <div className="relative">
        <button
          type="button"
          onClick={() => handleMenuClick('pranav')}
          onMouseEnter={() => handleMenuHover('pranav')}
          aria-haspopup="menu"
          aria-expanded={activeMenu === 'pranav'}
          className={`flex items-center px-2 py-0.5 font-bold tracking-tight rounded cursor-pointer transition-colors ${
            activeMenu === 'pranav' ? 'bg-white/20 text-white' : 'hover:bg-white/10 text-white'
          }`}
        >
          Pranav
        </button>

        <MenuDropdown
          isOpen={activeMenu === 'pranav'}
          items={[
            {
              id: 'about-pranav',
              label: 'About Pranav Mathur',
              icon: <Info className="h-3.5 w-3.5" />,
              action: onOpenAbout,
            },
            {
              id: 'shortcuts-pranav',
              label: 'Keyboard Shortcuts',
              shortcut: '⌘/',
              icon: <Command className="h-3.5 w-3.5" />,
              action: onOpenShortcuts,
            },
          ]}
          onItemClick={handleItemSelect}
        />
      </div>

      {/* 3. File Menu (Desktop & Tablet) */}
      <div className="relative hidden sm:block">
        <button
          type="button"
          onClick={() => handleMenuClick('file')}
          onMouseEnter={() => handleMenuHover('file')}
          aria-haspopup="menu"
          aria-expanded={activeMenu === 'file'}
          className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${
            activeMenu === 'file' ? 'bg-white/20 text-white' : 'hover:bg-white/10 text-white/90'
          }`}
        >
          File
        </button>

        <MenuDropdown
          isOpen={activeMenu === 'file'}
          items={fileItems}
          onItemClick={handleItemSelect}
        />
      </div>

      {/* 4. View Menu (Desktop & Tablet) */}
      <div className="relative hidden sm:block">
        <button
          type="button"
          onClick={() => handleMenuClick('view')}
          onMouseEnter={() => handleMenuHover('view')}
          aria-haspopup="menu"
          aria-expanded={activeMenu === 'view'}
          className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${
            activeMenu === 'view' ? 'bg-white/20 text-white' : 'hover:bg-white/10 text-white/90'
          }`}
        >
          View
        </button>

        <MenuDropdown
          isOpen={activeMenu === 'view'}
          items={viewItems}
          onItemClick={handleItemSelect}
        />
      </div>

      {/* 5. Window Menu (Collapsible on mobile) */}
      <div className="relative hidden md:block">
        <button
          type="button"
          onClick={() => handleMenuClick('window')}
          onMouseEnter={() => handleMenuHover('window')}
          aria-haspopup="menu"
          aria-expanded={activeMenu === 'window'}
          className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${
            activeMenu === 'window' ? 'bg-white/20 text-white' : 'hover:bg-white/10 text-white/90'
          }`}
        >
          Window
        </button>

        <MenuDropdown
          isOpen={activeMenu === 'window'}
          items={windowItems}
          onItemClick={handleItemSelect}
        />
      </div>

      {/* 6. Help Menu (Collapsible on small tablet/mobile) */}
      <div className="relative hidden sm:block">
        <button
          type="button"
          onClick={() => handleMenuClick('help')}
          onMouseEnter={() => handleMenuHover('help')}
          aria-haspopup="menu"
          aria-expanded={activeMenu === 'help'}
          className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${
            activeMenu === 'help' ? 'bg-white/20 text-white' : 'hover:bg-white/10 text-white/90'
          }`}
        >
          Help
        </button>

        <MenuDropdown
          isOpen={activeMenu === 'help'}
          items={helpItems}
          onItemClick={handleItemSelect}
        />
      </div>
    </div>
  );
};

export default MenuBarLeft;
