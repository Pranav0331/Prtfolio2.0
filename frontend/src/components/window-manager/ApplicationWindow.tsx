import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WindowHeader } from './WindowHeader';
import { WindowResizeHandles } from './WindowResizeHandles';
import type {
  AppRegistration,
  WindowState,
  WindowPosition,
  WindowSize,
  SnapPreviewState,
  SnapZone,
} from '../../types/window.types';

interface ApplicationWindowProps {
  registration: AppRegistration;
  state: WindowState;
  isFocused: boolean;
  titleOverride?: string;
  subtitleOverride?: string;
  themeVariant?: 'default' | 'editorial' | 'system';
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onUpdatePosition: (pos: WindowPosition) => void;
  onUpdateSize: (size: WindowSize) => void;
  onSnap: (zone: 'left' | 'right' | 'maximize') => void;
  onSetSnapPreview: (preview: SnapPreviewState | null) => void;
}

const MENU_BAR_HEIGHT = 32;
const DOCK_RESERVED_HEIGHT = 76;
const DESKTOP_MARGIN = 12;

export const ApplicationWindow: React.FC<ApplicationWindowProps> = ({
  registration,
  state,
  isFocused,
  titleOverride,
  subtitleOverride,
  themeVariant = 'default',
  onFocus,
  onClose,
  onMinimize,
  onMaximize,
  onUpdatePosition,
  onUpdateSize,
  onSnap,
  onSetSnapPreview,
}) => {
  const windowRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const snapZoneRef = useRef<SnapZone>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Title bar drag handler with pointer capture & boundary clamping
  const handlePointerDownDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile || state.isMaximized) return;

    // Do not initiate drag if clicking on buttons or controls
    if ((e.target as HTMLElement).closest('button, a, input, select, textarea')) {
      return;
    }

    e.preventDefault();
    onFocus();

    const startX = e.clientX;
    const startY = e.clientY;
    const initialPos = { ...state.position };
    const target = e.currentTarget;

    try {
      target.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture fails
    }

    const onPointerMove = (ev: PointerEvent) => {
      const deltaX = ev.clientX - startX;
      const deltaY = ev.clientY - startY;

      const vpW = window.innerWidth;
      const vpH = window.innerHeight;

      // Clamping limits
      const minX = -state.size.width + 100;
      const maxX = vpW - 100;
      const minY = MENU_BAR_HEIGHT + 4;
      const maxY = vpH - DOCK_RESERVED_HEIGHT - 36;

      const newX = Math.max(minX, Math.min(maxX, initialPos.x + deltaX));
      const newY = Math.max(minY, Math.min(maxY, initialPos.y + deltaY));

      onUpdatePosition({ x: newX, y: newY });

      // Edge snapping detection
      const availH = Math.max(300, vpH - MENU_BAR_HEIGHT - DOCK_RESERVED_HEIGHT - 12);
      const halfW = Math.round((vpW - DESKTOP_MARGIN * 2 - 8) / 2);

      if (ev.clientX <= 25) {
        snapZoneRef.current = 'left';
        onSetSnapPreview({
          zone: 'left',
          bounds: { x: DESKTOP_MARGIN, y: MENU_BAR_HEIGHT + 6, width: halfW, height: availH },
        });
      } else if (ev.clientX >= vpW - 25) {
        snapZoneRef.current = 'right';
        onSetSnapPreview({
          zone: 'right',
          bounds: {
            x: DESKTOP_MARGIN + halfW + 8,
            y: MENU_BAR_HEIGHT + 6,
            width: halfW,
            height: availH,
          },
        });
      } else if (ev.clientY <= MENU_BAR_HEIGHT + 15) {
        snapZoneRef.current = 'maximize';
        onSetSnapPreview({
          zone: 'maximize',
          bounds: {
            x: DESKTOP_MARGIN,
            y: MENU_BAR_HEIGHT + 6,
            width: vpW - DESKTOP_MARGIN * 2,
            height: availH,
          },
        });
      } else {
        if (snapZoneRef.current !== null) {
          snapZoneRef.current = null;
          onSetSnapPreview(null);
        }
      }
    };

    const onPointerUp = (ev: PointerEvent) => {
      try {
        target.releasePointerCapture(ev.pointerId);
      } catch {
        // Ignore
      }
      target.removeEventListener('pointermove', onPointerMove);
      target.removeEventListener('pointerup', onPointerUp);
      target.removeEventListener('pointercancel', onPointerUp);

      if (snapZoneRef.current) {
        onSnap(snapZoneRef.current);
        snapZoneRef.current = null;
        onSetSnapPreview(null);
      }
    };

    target.addEventListener('pointermove', onPointerMove);
    target.addEventListener('pointerup', onPointerUp);
    target.addEventListener('pointercancel', onPointerUp);
  };

  const handleResize = (newPos: WindowPosition, newSize: WindowSize) => {
    onUpdatePosition(newPos);
    onUpdateSize(newSize);
  };

  // If closed or minimized, do not render or animate out
  if (!state.isOpen) return null;

  const ContentComponent = registration.content;

  const isEditorialMax = themeVariant === 'editorial' && (state.isMaximized || isMobile);

  // Window placement style
  const windowStyle: React.CSSProperties = isEditorialMax
    ? {
        position: 'fixed',
        left: '0px',
        right: '0px',
        top: '38px',
        bottom: '0px',
        zIndex: state.zIndex,
      }
    : isMobile
      ? {
          position: 'fixed',
          left: '8px',
          right: '8px',
          top: `${MENU_BAR_HEIGHT + 6}px`,
          bottom: `${DOCK_RESERVED_HEIGHT + 4}px`,
          zIndex: state.zIndex,
        }
      : state.isMaximized
        ? {
            position: 'fixed',
            left: `${DESKTOP_MARGIN}px`,
            right: `${DESKTOP_MARGIN}px`,
            top: `${MENU_BAR_HEIGHT + 6}px`,
            bottom: `${DOCK_RESERVED_HEIGHT + 8}px`,
            zIndex: state.zIndex,
          }
        : {
            position: 'fixed',
            left: `${state.position.x}px`,
            top: `${state.position.y}px`,
            width: `${state.size.width}px`,
            height: `${state.size.height}px`,
            zIndex: state.zIndex,
          };

  const windowShellClasses =
    themeVariant === 'editorial'
      ? isEditorialMax
        ? 'bg-[#F8F8F7] dark:bg-[#121212] rounded-none border-0 shadow-none ring-0 text-[#171717] dark:text-[#F5F5F5]'
        : isFocused
          ? 'bg-[#F8F8F7] dark:bg-[#121212] rounded-[20px] sm:rounded-[24px] border border-black/10 dark:border-[#383838] ring-1 ring-black/5 dark:ring-white/[0.06] shadow-2xl shadow-black/25 dark:shadow-black/85 text-[#171717] dark:text-[#F5F5F5]'
          : 'bg-[#F8F8F7] dark:bg-[#121212] rounded-[20px] sm:rounded-[24px] border border-black/10 dark:border-[#2A2A2A] opacity-95 shadow-2xl shadow-black/15 dark:shadow-black/60 text-[#171717] dark:text-[#F5F5F5]'
      : themeVariant === 'system'
        ? isFocused
          ? 'bg-[#F5F5F7] dark:bg-[#121212] rounded-[20px] sm:rounded-[24px] border border-black/15 dark:border-[#383838] ring-1 ring-black/5 dark:ring-white/[0.06] shadow-2xl shadow-black/25 dark:shadow-black/85 text-slate-900 dark:text-[#F5F5F5]'
          : 'bg-[#F5F5F7] dark:bg-[#121212] rounded-[20px] sm:rounded-[24px] border border-black/10 dark:border-[#2A2A2A] opacity-95 shadow-2xl shadow-black/15 dark:shadow-black/60 text-slate-900 dark:text-[#F5F5F5]'
        : isFocused
          ? 'bg-white/94 dark:bg-[#121212]/96 rounded-[20px] sm:rounded-[24px] border border-black/12 dark:border-[#383838] ring-1 ring-black/5 dark:ring-white/[0.06] shadow-2xl shadow-slate-900/20 dark:shadow-black/85 backdrop-blur-3xl text-slate-900 dark:text-[#F5F5F5]'
          : 'bg-white/86 dark:bg-[#121212]/90 rounded-[20px] sm:rounded-[24px] border border-black/10 dark:border-[#2A2A2A] opacity-95 ring-1 ring-transparent shadow-2xl shadow-slate-900/12 dark:shadow-black/60 backdrop-blur-3xl text-slate-900 dark:text-[#F5F5F5]';

  const resolvedTitle = titleOverride || registration.title;
  const resolvedSubtitle = subtitleOverride ?? registration.subtitle;

  return (
    <AnimatePresence>
      {!state.isMinimized && (
        <motion.div
          ref={windowRef}
          role="region"
          aria-label={`${resolvedTitle} window`}
          onPointerDown={() => {
            if (!isFocused) onFocus();
          }}
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
            transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
          }}
          exit={{
            opacity: 0,
            scale: 0.4,
            y: 300,
            transition: { duration: 0.24, ease: [0.4, 0, 0.2, 1] },
          }}
          style={windowStyle}
          className={`flex flex-col overflow-hidden select-text transition-shadow ${windowShellClasses}`}
        >
          {/* macOS Title Bar Header */}
          <WindowHeader
            title={resolvedTitle}
            subtitle={resolvedSubtitle}
            icon={registration.icon}
            iconBgColor={registration.iconBgColor}
            isMaximized={state.isMaximized}
            isFocused={isFocused}
            themeVariant={themeVariant}
            onClose={onClose}
            onMinimize={onMinimize}
            onMaximize={onMaximize}
            onPointerDownDrag={handlePointerDownDrag}
          />

          {/* Application Content Area */}
          <div className="flex-1 overflow-auto min-h-0 relative">
            <ContentComponent
              appId={registration.id}
              isMaximized={state.isMaximized}
              isFocused={isFocused}
              onClose={onClose}
              onMinimize={onMinimize}
              onMaximize={onMaximize}
            />
          </div>

          {/* 8-Directional Resize Handles (Desktop Only) */}
          {registration.resizable && !state.isMaximized && !isMobile && (
            <WindowResizeHandles
              position={state.position}
              size={state.size}
              minWidth={registration.minWidth}
              minHeight={registration.minHeight}
              onResize={handleResize}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ApplicationWindow;

