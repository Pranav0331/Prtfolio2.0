import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  UserCheck,
  FolderGit2,
  Terminal,
  Bot,
  Music,
  StickyNote,
  Cpu,
  Briefcase,
  FileText,
  Mail,
  Trash2,
  Award,
} from 'lucide-react';
import { useDockMagnification } from './useDockMagnification';
import { DockTooltip } from './DockTooltip';
import { DockIndicator } from './DockIndicator';
import type { DockItemProps } from './dock.types';

export const DockItem: React.FC<DockItemProps> = ({
  item,
  isRunning = false,
  onClick,
  mouseX,
  isTouchDevice = false,
}) => {
  const [isHovered, setIsHovered] = useState(() => {
    if (typeof window !== 'undefined') {
      const hoverTarget = new URLSearchParams(window.location.search).get('dockHover')?.toLowerCase();
      if (hoverTarget) {
        return (
          hoverTarget === item.id.toLowerCase() ||
          item.title.toLowerCase().includes(hoverTarget)
        );
      }
    }
    return false;
  });
  const { ref, size } = useDockMagnification(mouseX, {
    baseSize: isTouchDevice ? 40 : 46,
    maxSize: isTouchDevice ? 40 : 68,
  });

  const renderIcon = (name: string) => {
    const iconClass = 'h-1/2 w-1/2 text-white drop-shadow-md';
    switch (name) {
      case 'Compass':
        return <Compass className={iconClass} />;
      case 'UserCheck':
        return <UserCheck className={iconClass} />;
      case 'FolderGit2':
        return <FolderGit2 className={iconClass} />;
      case 'Terminal':
        return <Terminal className={iconClass} />;
      case 'Bot':
        return <Bot className={iconClass} />;
      case 'Music':
        return <Music className={iconClass} />;
      case 'StickyNote':
        return <StickyNote className={iconClass} />;
      case 'Cpu':
        return <Cpu className={iconClass} />;
      case 'Briefcase':
        return <Briefcase className={iconClass} />;
      case 'Award':
        return <Award className={iconClass} />;
      case 'FileText':
        return <FileText className={iconClass} />;
      case 'Mail':
        return <Mail className={iconClass} />;
      case 'Trash2':
        return <Trash2 className={iconClass} />;
      default:
        return <Compass className={iconClass} />;
    }
  };

  return (
    <div
      ref={ref}
      className="relative flex flex-col items-center justify-end shrink-0 select-none"
      onMouseEnter={() => !isTouchDevice && setIsHovered(true)}
      onMouseLeave={() => !isTouchDevice && setIsHovered(false)}
    >
      {/* Tooltip positioned directly above icon */}
      <DockTooltip title={item.title} isVisible={isHovered} />

      {/* Interactive Magnified Icon Button */}
      <motion.button
        type="button"
        style={{ width: size, height: size }}
        onClick={() => onClick(item.id)}
        onFocus={() => !isTouchDevice && setIsHovered(true)}
        onBlur={() => !isTouchDevice && setIsHovered(false)}
        whileTap={{ scale: 0.92, y: -2 }}
        aria-label={item.title}
        className="group relative flex items-center justify-center rounded-[14px] sm:rounded-[16px] shadow-lg shadow-black/40 ring-1 ring-white/20 transition-all duration-75 cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-400 overflow-hidden"
      >
        {/* Apple Squircle Gradient Background */}
        <div
          className={`absolute inset-0 bg-gradient-to-tr ${item.gradient} transition-transform duration-300 group-hover:scale-105`}
        />

        {/* Gloss / Shine Highlight */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-white/5 to-transparent pointer-events-none" />

        {/* Icon */}
        <div className="relative z-10 flex items-center justify-center w-full h-full">
          {renderIcon(item.iconName)}
        </div>
      </motion.button>

      {/* Running Application Indicator Dot */}
      <DockIndicator isRunning={isRunning} className="mt-1" />
    </div>
  );
};

export default DockItem;

