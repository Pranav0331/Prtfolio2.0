import React, { useState, useEffect } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import { DOCK_ITEMS } from './dock.config';
import { DockItem } from './DockItem';
import type { DockProps, DockItemId } from './dock.types';

export const Dock: React.FC<DockProps> = ({
  activeAppIds = [],
  onOpenApp,
  className = '',
}) => {
  const mouseX = useMotionValue(Infinity);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isTouch =
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0;
      setIsTouchDevice(isTouch);

      const hoverTarget = new URLSearchParams(window.location.search).get('dockHover');
      if (hoverTarget) {
        const timer = setTimeout(() => {
          const btn = document.querySelector(`button[aria-label*="${hoverTarget}" i]`);
          if (btn) {
            const rect = btn.getBoundingClientRect();
            mouseX.set(rect.x + rect.width / 2);
          }
        }, 400);
        return () => clearTimeout(timer);
      }
    }
  }, [mouseX]);

  const handleItemClick = (id: DockItemId) => {
    if (onOpenApp) {
      onOpenApp(id);
    }
  };

  return (
    <motion.nav
      role="toolbar"
      aria-label="macOS Application Dock"
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      onPointerMove={(e) => {
        if (!isTouchDevice) {
          mouseX.set(e.clientX);
        }
      }}
      onPointerLeave={() => {
        mouseX.set(Infinity);
      }}
      className={`fixed bottom-2 sm:bottom-3.5 left-1/2 -translate-x-1/2 z-dock select-none ${className}`}
    >
      <div className="flex items-end gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-[22px] sm:rounded-[26px] bg-slate-950/65 dark:bg-black/70 backdrop-blur-2xl border border-white/20 dark:border-white/15 shadow-2xl shadow-black/80 ring-1 ring-white/10 max-w-[96vw] overflow-x-auto sm:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {DOCK_ITEMS.map((item) => {
          const isRunning = activeAppIds.includes(item.id);
          const isTrash = item.id === 'trash';

          return (
            <React.Fragment key={item.id}>
              {/* macOS Dock Divider before Trash */}
              {isTrash && (
                <div
                  className="h-8 w-[1px] bg-white/15 my-auto mx-1 shrink-0 self-center"
                  aria-hidden="true"
                />
              )}

              <DockItem
                item={item}
                isRunning={isRunning}
                onClick={handleItemClick}
                mouseX={mouseX}
                isTouchDevice={isTouchDevice}
              />
            </React.Fragment>
          );
        })}
      </div>
    </motion.nav>
  );
};

export default Dock;
