import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { DropdownItem } from './menubar.types';

interface MenuDropdownProps {
  isOpen: boolean;
  items: DropdownItem[];
  onItemClick: (item: DropdownItem) => void;
  className?: string;
}

export const MenuDropdown: React.FC<MenuDropdownProps> = ({
  isOpen,
  items,
  onItemClick,
  className = '',
}) => {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen || !menuRef.current) return;
    const buttons = Array.from(
      menuRef.current.querySelectorAll<HTMLButtonElement>('button[role="menuitem"]:not(:disabled)')
    );
    buttons[0]?.focus();
  }, [isOpen]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!menuRef.current) return;
    const buttons = Array.from(
      menuRef.current.querySelectorAll<HTMLButtonElement>('button[role="menuitem"]:not(:disabled)')
    );
    if (buttons.length === 0) return;

    const currentIdx = buttons.indexOf(document.activeElement as HTMLButtonElement);

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = buttons[(currentIdx + 1) % buttons.length];
      next?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = buttons[(currentIdx - 1 + buttons.length) % buttons.length];
      prev?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      buttons[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      buttons[buttons.length - 1]?.focus();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={menuRef}
          role="menu"
          onKeyDown={handleKeyDown}
          initial={{ opacity: 0, y: -4, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -4, scale: 0.98 }}
          transition={{ duration: 0.12, ease: 'easeOut' }}
          className={`macos-popover-surface absolute top-[34px] left-0 z-menu-dropdown min-w-[216px] max-w-[calc(100vw-16px)] rounded-xl border border-black/10 dark:border-white/15 p-1.5 shadow-2xl shadow-black/25 dark:shadow-black/60 backdrop-blur-2xl ring-1 ring-black/5 dark:ring-white/10 text-slate-800 dark:text-neutral-200 select-none ${className}`}
        >
          {items.map((item) => {
            if (item.divider) {
              return (
                <div
                  key={item.id}
                  className="my-1 h-px bg-black/10 dark:bg-white/10"
                  role="separator"
                />
              );
            }

            return (
              <button
                key={item.id}
                role="menuitem"
                type="button"
                disabled={item.disabled}
                onClick={(e) => {
                  e.stopPropagation();
                  onItemClick(item);
                }}
                className={`group flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[13px] font-medium transition-colors focus-visible:outline-none ${
                  item.disabled
                    ? 'opacity-40 cursor-not-allowed text-slate-400 dark:text-neutral-500'
                    : 'cursor-pointer text-slate-800 dark:text-neutral-100 hover:bg-[var(--system-accent)] hover:text-[var(--system-accent-contrast)] focus-visible:bg-[var(--system-accent)] focus-visible:text-[var(--system-accent-contrast)]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {item.icon && (
                    <span className="h-3.5 w-3.5 shrink-0 opacity-80 group-hover:opacity-100">
                      {item.icon}
                    </span>
                  )}
                  <span>{item.label}</span>
                </div>

                {item.shortcut && (
                  <span className="font-mono text-[11px] tracking-widest text-slate-500 dark:text-neutral-400 group-hover:text-current">
                    {item.shortcut}
                  </span>
                )}
              </button>
            );
          })}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MenuDropdown;
