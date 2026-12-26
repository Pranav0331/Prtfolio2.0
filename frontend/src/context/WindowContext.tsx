import React, {
  createContext,
  useState,
  useCallback,
  useMemo,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';
import { PROJECTS_DATA } from '../data/projects';
import type {
  AppId,
  WindowState,
  WindowPosition,
  WindowSize,
  WindowContextType,
  SnapPreviewState,
} from '../types/window.types';

const isValidProjectId = (projectId: string | null): projectId is string =>
  Boolean(projectId && PROJECTS_DATA.some((project) => project.id === projectId));

export const WindowContext = createContext<WindowContextType | null>(null);

const MENU_BAR_HEIGHT = 32;
const DOCK_RESERVED_HEIGHT = 76;
const DESKTOP_MARGIN = 12;
const BASE_Z_INDEX = 20;

const DEFAULT_WINDOW_CONFIGS: Record<
  AppId,
  { defaultWidth: number; defaultHeight: number; defaultX: number; defaultY: number }
> = {
  about: { defaultWidth: 800, defaultHeight: 580, defaultX: 140, defaultY: 55 },
  skills: { defaultWidth: 860, defaultHeight: 600, defaultX: 420, defaultY: 85 },
  projects: { defaultWidth: 880, defaultHeight: 620, defaultX: 180, defaultY: 60 },
  aiLab: { defaultWidth: 580, defaultHeight: 620, defaultX: 240, defaultY: 70 },
  notes: { defaultWidth: 840, defaultHeight: 580, defaultX: 220, defaultY: 90 },
  terminal: { defaultWidth: 640, defaultHeight: 460, defaultX: 260, defaultY: 100 },
  finder: { defaultWidth: 840, defaultHeight: 600, defaultX: 200, defaultY: 60 },
  profile: { defaultWidth: 680, defaultHeight: 600, defaultX: 200, defaultY: 65 },
  experience: { defaultWidth: 940, defaultHeight: 680, defaultX: 160, defaultY: 50 },
  achievements: { defaultWidth: 1040, defaultHeight: 680, defaultX: 120, defaultY: 48 },
  resume: { defaultWidth: 880, defaultHeight: 640, defaultX: 200, defaultY: 65 },
  contact: { defaultWidth: 610, defaultHeight: 650, defaultX: 335, defaultY: 58 },
  settings: { defaultWidth: 840, defaultHeight: 580, defaultX: 190, defaultY: 64 },
};

const getInitialWindows = (): Record<AppId, WindowState> => {
  const result: Partial<Record<AppId, WindowState>> = {};
  const appIds = Object.keys(DEFAULT_WINDOW_CONFIGS) as AppId[];

  // Support initial query params: ?openWindows=projects,terminal or individual flags
  let initialOpenApps: AppId[] = [];
  let initialMaximizedApp: AppId | null = null;
  let initialMinimizedApp: AppId | null = null;

  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const multiParam = params.get('openWindows');
    if (multiParam) {
      initialOpenApps = multiParam
        .split(',')
        .map((s) => s.trim())
        .filter((id): id is AppId => id in DEFAULT_WINDOW_CONFIGS);
    } else {
      if (params.get('about') === 'true' || params.get('app') === 'about') initialOpenApps.push('about');
      if (params.get('skills') === 'true' || params.get('app') === 'skills') initialOpenApps.push('skills');
      if (params.get('experience') === 'true' || params.get('app') === 'experience') initialOpenApps.push('experience');
      if (params.get('achievements') === 'true' || params.get('app') === 'achievements') initialOpenApps.push('achievements');
      if (params.get('resume') === 'true' || params.get('app') === 'resume') initialOpenApps.push('resume');
      if (params.get('contact') === 'true' || params.get('app') === 'contact') initialOpenApps.push('contact');
      if (params.get('projects') === 'true' || params.get('project')) initialOpenApps.push('projects');
      if (params.get('aiLab')) initialOpenApps.push('aiLab');
      if (params.get('notes') === 'true') initialOpenApps.push('notes');
      if (params.get('terminal') === 'true') initialOpenApps.push('terminal');
      if (params.get('finder') === 'true') initialOpenApps.push('about');
      if (params.get('settings') === 'true' || params.get('app') === 'settings') initialOpenApps.push('settings');
    }

    const reqProject = params.get('project');
    const maxParam =
      params.get('maximized') || (isValidProjectId(reqProject) ? 'projects' : null);
    if (maxParam && maxParam in DEFAULT_WINDOW_CONFIGS) {
      initialMaximizedApp = maxParam as AppId;
      if (!initialOpenApps.includes(initialMaximizedApp)) {
        initialOpenApps.push(initialMaximizedApp);
      }
    }

    const minParam = params.get('minimized');
    if (minParam && minParam in DEFAULT_WINDOW_CONFIGS) {
      initialMinimizedApp = minParam as AppId;
      if (!initialOpenApps.includes(initialMinimizedApp)) {
        initialOpenApps.push(initialMinimizedApp);
      }
    }
  }

  appIds.forEach((id, idx) => {
    const cfg = DEFAULT_WINDOW_CONFIGS[id];
    const isInitiallyOpen = initialOpenApps.includes(id);
    const isMaximized = initialMaximizedApp === id;
    const isMinimized = initialMinimizedApp === id;

    const vpW = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const vpH = typeof window !== 'undefined' ? window.innerHeight : 800;
    const availW = Math.max(340, vpW - DESKTOP_MARGIN * 2);
    const availH = Math.max(300, vpH - MENU_BAR_HEIGHT - DOCK_RESERVED_HEIGHT - 12);
    const targetW = Math.min(cfg.defaultWidth, availW);
    const targetH = Math.min(cfg.defaultHeight, availH);
    const defaultPos =
      id === 'contact' || id === 'achievements' || id === 'experience'
        ? {
            x: Math.max(DESKTOP_MARGIN, Math.round((vpW - targetW) / 2)),
            y: Math.max(MENU_BAR_HEIGHT + 10, Math.round(MENU_BAR_HEIGHT + (availH - targetH) / 2)),
          }
        : { x: cfg.defaultX, y: cfg.defaultY };

    result[id] = {
      id,
      isOpen: isInitiallyOpen,
      isMinimized,
      isMaximized,
      position: isMaximized
        ? { x: DESKTOP_MARGIN, y: MENU_BAR_HEIGHT + 6 }
        : defaultPos,
      size: isMaximized
        ? {
            width: availW,
            height: availH,
          }
        : { width: cfg.defaultWidth, height: cfg.defaultHeight },
      zIndex: isInitiallyOpen ? BASE_Z_INDEX + 1 + idx : BASE_Z_INDEX,
    };
  });

  return result as Record<AppId, WindowState>;
};

export const WindowProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [windows, setWindows] = useState<Record<AppId, WindowState>>(getInitialWindows);
  const [activeWindowId, setActiveWindowId] = useState<AppId | null>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const customActive = params.get('activeWindow');
      if (customActive && customActive in DEFAULT_WINDOW_CONFIGS) return customActive as AppId;

      const multiParam = params.get('openWindows');
      if (multiParam) {
        const list = multiParam
          .split(',')
          .map((s) => s.trim())
          .filter((id): id is AppId => id in DEFAULT_WINDOW_CONFIGS);
        return list[list.length - 1] ?? null;
      }

      const maxParam = params.get('maximized');
      if (maxParam && maxParam in DEFAULT_WINDOW_CONFIGS) return maxParam as AppId;
      if (params.get('about') === 'true' || params.get('app') === 'about') return 'about';
      if (params.get('skills') === 'true' || params.get('app') === 'skills') return 'skills';
      if (params.get('experience') === 'true' || params.get('app') === 'experience') return 'experience';
      if (params.get('achievements') === 'true' || params.get('app') === 'achievements') return 'achievements';
      if (params.get('resume') === 'true' || params.get('app') === 'resume') return 'resume';
      if (params.get('contact') === 'true' || params.get('app') === 'contact') return 'contact';
      if (params.get('projects') === 'true' || params.get('project')) return 'projects';
      if (params.get('aiLab')) return 'aiLab';
      if (params.get('notes') === 'true') return 'notes';
      if (params.get('terminal') === 'true') return 'terminal';
      if (params.get('finder') === 'true') return 'about';
      if (params.get('settings') === 'true' || params.get('app') === 'settings') return 'settings';
    }
    return null;
  });
  const [activeCaseStudyId, setActiveCaseStudyId] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      const requestedProjectId = new URLSearchParams(window.location.search).get('project');
      return isValidProjectId(requestedProjectId) ? requestedProjectId : null;
    }
    return null;
  });
  const [snapPreview, setSnapPreview] = useState<SnapPreviewState | null>(null);

  const topZIndexRef = useRef<number>(BASE_Z_INDEX + 2);
  const cascadeOffsetRef = useRef<number>(0);
  const preCaseStudyBoundsRef = useRef<{
    position: WindowPosition;
    size: WindowSize;
    isMaximized: boolean;
  } | null>(null);

  // Compute active & minimized app IDs
  const activeAppIds = useMemo<AppId[]>(() => {
    return (Object.keys(windows) as AppId[]).filter((id) => windows[id].isOpen);
  }, [windows]);

  const minimizedAppIds = useMemo<AppId[]>(() => {
    return (Object.keys(windows) as AppId[]).filter(
      (id) => windows[id].isOpen && windows[id].isMinimized
    );
  }, [windows]);

  // Bring a window to front
  const focusWindow = useCallback((id: AppId) => {
    topZIndexRef.current += 1;
    const nextZ = topZIndexRef.current;

    setWindows((prev) => {
      if (!prev[id] || !prev[id].isOpen) return prev;
      return {
        ...prev,
        [id]: {
          ...prev[id],
          isMinimized: false,
          zIndex: nextZ,
        },
      };
    });
    setActiveWindowId(id);
  }, []);

  // Open a window
  const openWindow = useCallback(
    (id: AppId, options?: { focus?: boolean; position?: WindowPosition }) => {
      topZIndexRef.current += 1;
      const nextZ = topZIndexRef.current;

      setWindows((prev) => {
        const current = prev[id];
        if (!current) return prev;

        // If already open, just restore and bring to front
        if (current.isOpen) {
          return {
            ...prev,
            [id]: {
              ...current,
              isMinimized: false,
              zIndex: nextZ,
            },
          };
        }

        // Calculate initial centered / cascaded position
        let newPos = options?.position;
        if (!newPos) {
          if (typeof window !== 'undefined') {
            const vpW = window.innerWidth;
            const vpH = window.innerHeight;
            const availW = Math.max(300, vpW - 24);
            const availH = Math.max(300, vpH - MENU_BAR_HEIGHT - DOCK_RESERVED_HEIGHT);
            const targetW = Math.min(current.size.width, availW);
            const targetH = Math.min(current.size.height, availH);

            const centerX = Math.max(DESKTOP_MARGIN, Math.round((vpW - targetW) / 2));
            const centerY = Math.max(
              MENU_BAR_HEIGHT + 10,
              Math.round(MENU_BAR_HEIGHT + (availH - targetH) / 2)
            );

            // Center Contact cleanly on open; cascade other multi-window launches slightly
            const offset = id === 'contact' ? 0 : (cascadeOffsetRef.current % 5) * 24;
            if (id !== 'contact') {
              cascadeOffsetRef.current += 1;
            }

            newPos = {
              x: Math.min(vpW - targetW - DESKTOP_MARGIN, centerX + offset),
              y: Math.min(vpH - DOCK_RESERVED_HEIGHT - 60, centerY + offset),
            };
          } else {
            newPos = current.position;
          }
        }

        return {
          ...prev,
          [id]: {
            ...current,
            isOpen: true,
            isMinimized: false,
            position: newPos,
            zIndex: nextZ,
          },
        };
      });

      if (options?.focus !== false) {
        setActiveWindowId(id);
      }
    },
    []
  );

  // Close a window
  const closeWindow = useCallback((id: AppId) => {
    if (id === 'projects') {
      setActiveCaseStudyId(null);
      preCaseStudyBoundsRef.current = null;
    }
    setWindows((prev) => {
      const current = prev[id];
      if (!current || !current.isOpen) return prev;

      return {
        ...prev,
        [id]: {
          ...current,
          isOpen: false,
          isMinimized: false,
          isMaximized: false,
        },
      };
    });

    // Update active window to next highest visible window
    setActiveWindowId((prevActive): AppId | null => {
      if (prevActive !== id) return prevActive;
      const remaining = (Object.keys(windows) as AppId[])
        .filter((wId) => wId !== id && windows[wId].isOpen && !windows[wId].isMinimized)
        .sort((a, b) => windows[b].zIndex - windows[a].zIndex);
      return remaining[0] ?? null;
    });
  }, [windows]);

  // Minimize a window
  const minimizeWindow = useCallback((id: AppId) => {
    setWindows((prev) => {
      const current = prev[id];
      if (!current || !current.isOpen) return prev;

      return {
        ...prev,
        [id]: {
          ...current,
          isMinimized: true,
        },
      };
    });

    // Switch focus to next highest visible window
    setActiveWindowId((prevActive): AppId | null => {
      if (prevActive !== id) return prevActive;
      const remaining = (Object.keys(windows) as AppId[])
        .filter((wId) => wId !== id && windows[wId].isOpen && !windows[wId].isMinimized)
        .sort((a, b) => windows[b].zIndex - windows[a].zIndex);
      return remaining[0] ?? null;
    });
  }, [windows]);

  // Restore a minimized window
  const restoreWindow = useCallback(
    (id: AppId) => {
      focusWindow(id);
    },
    [focusWindow]
  );

  // Maximize / Restore window
  const maximizeWindow = useCallback((id: AppId) => {
    setWindows((prev) => {
      const current = prev[id];
      if (!current || !current.isOpen) return prev;

      if (current.isMaximized) {
        // Restore to previous bounds
        const prevBounds = current.prevBounds || {
          position: { x: 120, y: 80 },
          size: { width: 800, height: 560 },
        };
        return {
          ...prev,
          [id]: {
            ...current,
            isMaximized: false,
            position: prevBounds.position,
            size: prevBounds.size,
          },
        };
      }

      // Maximize to full available desktop area
      const vpW = typeof window !== 'undefined' ? window.innerWidth : 1280;
      const vpH = typeof window !== 'undefined' ? window.innerHeight : 800;

      const availW = Math.max(340, vpW - DESKTOP_MARGIN * 2);
      const availH = Math.max(300, vpH - MENU_BAR_HEIGHT - DOCK_RESERVED_HEIGHT - 12);

      return {
        ...prev,
        [id]: {
          ...current,
          isMaximized: true,
          prevBounds: {
            position: { ...current.position },
            size: { ...current.size },
          },
          position: { x: DESKTOP_MARGIN, y: MENU_BAR_HEIGHT + 6 },
          size: { width: availW, height: availH },
        },
      };
    });

    focusWindow(id);
  }, [focusWindow]);

  // Open a project in full-screen Case Study mode inside the 'projects' window
  const openProjectCaseStudy = useCallback((projectId: string) => {
    if (!isValidProjectId(projectId)) {
      setActiveCaseStudyId(null);
      setActiveWindowId('projects');
      setWindows((prev) => {
        const current = prev.projects;
        if (!current) return prev;
        topZIndexRef.current += 1;
        return {
          ...prev,
          projects: {
            ...current,
            isOpen: true,
            isMinimized: false,
            zIndex: topZIndexRef.current,
          },
        };
      });
      return;
    }

    topZIndexRef.current += 1;
    const nextZ = topZIndexRef.current;

    const vpW = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const vpH = typeof window !== 'undefined' ? window.innerHeight : 800;
    const availW = Math.max(340, vpW - DESKTOP_MARGIN * 2);
    const availH = Math.max(300, vpH - MENU_BAR_HEIGHT - DOCK_RESERVED_HEIGHT - 12);

    setWindows((prev) => {
      const current = prev.projects;
      if (!current) return prev;

      if (!preCaseStudyBoundsRef.current) {
        if (current.isOpen) {
          preCaseStudyBoundsRef.current = {
            position: current.isMaximized && current.prevBounds ? current.prevBounds.position : { ...current.position },
            size: current.isMaximized && current.prevBounds ? current.prevBounds.size : { ...current.size },
            isMaximized: current.isMaximized,
          };
        } else {
          const cfg = DEFAULT_WINDOW_CONFIGS.projects;
          const centerX = Math.max(DESKTOP_MARGIN, Math.round((vpW - Math.min(cfg.defaultWidth, availW)) / 2));
          const centerY = Math.max(MENU_BAR_HEIGHT + 10, Math.round(MENU_BAR_HEIGHT + (availH - Math.min(cfg.defaultHeight, availH)) / 2));
          preCaseStudyBoundsRef.current = {
            position: { x: centerX, y: centerY },
            size: { width: cfg.defaultWidth, height: cfg.defaultHeight },
            isMaximized: false,
          };
        }
      }

      return {
        ...prev,
        projects: {
          ...current,
          isOpen: true,
          isMinimized: false,
          isMaximized: true,
          prevBounds: preCaseStudyBoundsRef.current
            ? { position: preCaseStudyBoundsRef.current.position, size: preCaseStudyBoundsRef.current.size }
            : current.prevBounds,
          position: { x: DESKTOP_MARGIN, y: MENU_BAR_HEIGHT + 6 },
          size: { width: availW, height: availH },
          zIndex: nextZ,
        },
      };
    });

    setActiveCaseStudyId(projectId);
    setActiveWindowId('projects');
  }, []);

  // Return from full-screen Case Study back to Projects Explorer
  const closeProjectCaseStudy = useCallback(() => {
    setActiveCaseStudyId(null);
    const saved = preCaseStudyBoundsRef.current;
    preCaseStudyBoundsRef.current = null;

    setWindows((prev) => {
      const current = prev.projects;
      if (!current || !current.isOpen) return prev;

      if (!saved) {
        return {
          ...prev,
          projects: {
            ...current,
            isMaximized: false,
          },
        };
      }

      const vpW = typeof window !== 'undefined' ? window.innerWidth : 1280;
      const vpH = typeof window !== 'undefined' ? window.innerHeight : 800;
      const availW = Math.max(340, vpW - DESKTOP_MARGIN * 2);
      const availH = Math.max(300, vpH - MENU_BAR_HEIGHT - DOCK_RESERVED_HEIGHT - 12);

      return {
        ...prev,
        projects: {
          ...current,
          isMaximized: saved.isMaximized,
          position: saved.isMaximized ? { x: DESKTOP_MARGIN, y: MENU_BAR_HEIGHT + 6 } : saved.position,
          size: saved.isMaximized ? { width: availW, height: availH } : saved.size,
        },
      };
    });

    focusWindow('projects');
  }, [focusWindow]);

  // Toggle window from Dock or shortcuts
  const toggleWindow = useCallback(
    (id: AppId) => {
      const current = windows[id];
      if (!current || !current.isOpen) {
        openWindow(id);
        return;
      }

      if (current.isMinimized) {
        restoreWindow(id);
        return;
      }

      if (activeWindowId === id) {
        // Active window clicking Dock minimizes it
        minimizeWindow(id);
      } else {
        // Inactive window brings to front
        focusWindow(id);
      }
    },
    [windows, activeWindowId, openWindow, restoreWindow, minimizeWindow, focusWindow]
  );

  // Update position
  const updateWindowPosition = useCallback((id: AppId, pos: WindowPosition) => {
    setWindows((prev) => {
      const current = prev[id];
      if (!current) return prev;
      return {
        ...prev,
        [id]: {
          ...current,
          position: pos,
          isMaximized: false,
        },
      };
    });
  }, []);

  // Update size
  const updateWindowSize = useCallback((id: AppId, size: WindowSize) => {
    setWindows((prev) => {
      const current = prev[id];
      if (!current) return prev;
      return {
        ...prev,
        [id]: {
          ...current,
          size,
          isMaximized: false,
        },
      };
    });
  }, []);

  // Snap window to half or full
  const snapWindow = useCallback(
    (id: AppId, zone: 'left' | 'right' | 'maximize') => {
      if (zone === 'maximize') {
        maximizeWindow(id);
        setSnapPreview(null);
        return;
      }

      const vpW = typeof window !== 'undefined' ? window.innerWidth : 1280;
      const vpH = typeof window !== 'undefined' ? window.innerHeight : 800;

      const availH = Math.max(300, vpH - MENU_BAR_HEIGHT - DOCK_RESERVED_HEIGHT - 12);
      const halfW = Math.round((vpW - DESKTOP_MARGIN * 2 - 8) / 2);

      setWindows((prev) => {
        const current = prev[id];
        if (!current) return prev;

        const newX = zone === 'left' ? DESKTOP_MARGIN : DESKTOP_MARGIN + halfW + 8;
        const newY = MENU_BAR_HEIGHT + 6;

        return {
          ...prev,
          [id]: {
            ...current,
            isMaximized: false,
            prevBounds: current.prevBounds || {
              position: { ...current.position },
              size: { ...current.size },
            },
            position: { x: newX, y: newY },
            size: { width: halfW, height: availH },
          },
        };
      });

      focusWindow(id);
      setSnapPreview(null);
    },
    [maximizeWindow, focusWindow]
  );

  // Helper queries
  const isWindowOpen = useCallback((id: AppId) => Boolean(windows[id]?.isOpen), [windows]);
  const isWindowActive = useCallback((id: AppId) => activeWindowId === id, [activeWindowId]);
  const isWindowMinimized = useCallback(
    (id: AppId) => Boolean(windows[id]?.isMinimized),
    [windows]
  );

  // Keyboard Shortcuts: Esc, Cmd/Ctrl+W, Cmd/Ctrl+M, Cmd/Ctrl+Shift+M, Cmd/Ctrl+Shift+F
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        // Do not intercept keystrokes in active input fields
        return;
      }

      const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/i.test(navigator.userAgent);
      const modifier = isMac ? e.metaKey : e.ctrlKey;

      // Cmd/Ctrl + W: Close active window
      if (modifier && e.key.toLowerCase() === 'w' && !e.shiftKey) {
        if (activeWindowId) {
          e.preventDefault();
          closeWindow(activeWindowId);
        }
        return;
      }

      // Cmd/Ctrl + M: Minimize active window
      if (modifier && e.key.toLowerCase() === 'm' && !e.shiftKey) {
        if (activeWindowId) {
          e.preventDefault();
          minimizeWindow(activeWindowId);
        }
        return;
      }

      // Cmd/Ctrl + Shift + M: Restore most recently minimized window
      if (modifier && e.shiftKey && e.key.toLowerCase() === 'm') {
        if (minimizedAppIds.length > 0) {
          e.preventDefault();
          const toRestore = minimizedAppIds[minimizedAppIds.length - 1];
          if (toRestore) {
            restoreWindow(toRestore);
          }
        }
        return;
      }

      // Cmd/Ctrl + Shift + F: Maximize / restore active window
      if (modifier && e.shiftKey && e.key.toLowerCase() === 'f') {
        if (activeWindowId) {
          e.preventDefault();
          maximizeWindow(activeWindowId);
        }
        return;
      }

      // Escape: Return from active project case study first, otherwise close active window
      if (e.key === 'Escape' && !e.defaultPrevented) {
        if (activeWindowId === 'projects' && activeCaseStudyId) {
          closeProjectCaseStudy();
          return;
        }
        if (activeWindowId) {
          closeWindow(activeWindowId);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    activeWindowId,
    activeCaseStudyId,
    minimizedAppIds,
    closeWindow,
    closeProjectCaseStudy,
    minimizeWindow,
    restoreWindow,
    maximizeWindow,
  ]);

  const value = useMemo<WindowContextType>(
    () => ({
      windows,
      activeWindowId,
      activeAppIds,
      minimizedAppIds,
      activeCaseStudyId,
      snapPreview,
      openWindow,
      closeWindow,
      minimizeWindow,
      maximizeWindow,
      restoreWindow,
      focusWindow,
      toggleWindow,
      openProjectCaseStudy,
      closeProjectCaseStudy,
      updateWindowPosition,
      updateWindowSize,
      setSnapPreview,
      snapWindow,
      isWindowOpen,
      isWindowActive,
      isWindowMinimized,
    }),
    [
      windows,
      activeWindowId,
      activeAppIds,
      minimizedAppIds,
      activeCaseStudyId,
      snapPreview,
      openWindow,
      closeWindow,
      minimizeWindow,
      maximizeWindow,
      restoreWindow,
      focusWindow,
      toggleWindow,
      openProjectCaseStudy,
      closeProjectCaseStudy,
      updateWindowPosition,
      updateWindowSize,
      setSnapPreview,
      snapWindow,
      isWindowOpen,
      isWindowActive,
      isWindowMinimized,
    ]
  );

  return <WindowContext.Provider value={value}>{children}</WindowContext.Provider>;
};
