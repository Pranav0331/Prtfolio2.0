import React from 'react';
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
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="menu"
          initial={{ opacity: 0, y: -4, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -4, scale: 0.98 }}
          transition={{ duration: 0.12, ease: 'easeOut' }}
          className={`absolute top-[36px] left-0 z-menu-dropdown min-w-[210px] rounded-xl border border-white/10 bg-[#161825]/90 p-1.5 shadow-2xl backdrop-blur-2xl ring-1 ring-black/40 text-neutral-200 select-none ${className}`}
        >
          {items.map((item) => {
            if (item.divider) {
              return <div key={item.id} className="my-1 h-px bg-white/10" role="separator" />;
            }

            return (
              <button
                key={item.id}
                role="menuitem"
                type="button"
                disabled={item.disabled}
                onClick={() => onItemClick(item)}
                className={`group flex w-full items-center justify-between rounded-md px-3 py-1.5 text-left text-[13px] font-medium transition-colors ${
                  item.disabled
                    ? 'opacity-40 cursor-not-allowed text-neutral-400'
                    : 'cursor-pointer hover:bg-blue-600 hover:text-white text-neutral-200 active:bg-blue-700'
                } ${item.danger ? 'text-rose-400 hover:text-white hover:bg-rose-600' : ''}`}
              >
                <div className="flex items-center gap-2">
                  {item.icon && <span className="h-3.5 w-3.5 shrink-0">{item.icon}</span>}
                  <span>{item.label}</span>
                </div>

                {item.shortcut && (
                  <span className="font-mono text-[11px] tracking-widest text-neutral-400 group-hover:text-white/90">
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

