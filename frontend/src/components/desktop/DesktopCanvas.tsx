import React from 'react';
import type { DesktopCanvasProps } from './desktop.types';

export const DesktopCanvas: React.FC<DesktopCanvasProps> = ({
  children,
  reservedMenuBarHeight,
  reservedDockHeight,
  paddingX,
  paddingY,
  className = '',
  onCanvasClick,
}) => {
  // Support explicit overrides or fall back to responsive CSS tokens
  const customStyle: React.CSSProperties = {};
  if (reservedMenuBarHeight !== undefined) {
    customStyle.paddingTop = `${reservedMenuBarHeight}px`;
  }
  if (reservedDockHeight !== undefined) {
    customStyle.paddingBottom = `${reservedDockHeight}px`;
  }
  if (paddingX !== undefined) {
    customStyle.paddingLeft = `${paddingX}px`;
    customStyle.paddingRight = `${paddingX}px`;
  }
  if (paddingY !== undefined) {
    if (reservedMenuBarHeight === undefined) customStyle.paddingTop = `${paddingY}px`;
    if (reservedDockHeight === undefined) customStyle.paddingBottom = `${paddingY}px`;
  }

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Only invoke if clicking directly on the canvas background, not on child widgets
    if (e.target === e.currentTarget && onCanvasClick) {
      onCanvasClick();
    }
  };

  return (
    <div
      role="region"
      aria-label="macOS Desktop Canvas"
      onClick={handleCanvasClick}
      style={customStyle}
      className={`absolute inset-0 z-desktop-canvas h-full w-full overflow-hidden select-none box-border pt-[calc(var(--menubar-height-mobile)+var(--desktop-padding-y-mobile))] sm:pt-[calc(var(--menubar-height-desktop)+var(--desktop-padding-y-desktop))] pb-[calc(var(--dock-reserved-height-mobile)+var(--desktop-padding-y-mobile))] sm:pb-[calc(var(--dock-reserved-height-desktop)+var(--desktop-padding-y-desktop))] px-[var(--desktop-padding-x-mobile)] sm:px-[var(--desktop-padding-x-desktop)] ${className}`}
    >
      {/* Workspace Area: Boundaries for icons, widgets, and windows in future steps */}
      <div className="relative h-full w-full min-w-0 overflow-y-auto overflow-x-hidden [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {children}
      </div>
    </div>
  );
};

export default DesktopCanvas;
