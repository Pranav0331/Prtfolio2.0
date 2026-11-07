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
  // Determine dynamic or CSS-variable based spacing
  const topOffset = reservedMenuBarHeight !== undefined ? `${reservedMenuBarHeight}px` : 'var(--menubar-height-desktop)';
  const bottomOffset = reservedDockHeight !== undefined ? `${reservedDockHeight}px` : 'var(--dock-reserved-height-desktop)';
  const px = paddingX !== undefined ? `${paddingX}px` : 'var(--desktop-padding-x-desktop)';
  const py = paddingY !== undefined ? `${paddingY}px` : 'var(--desktop-padding-y-desktop)';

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
      className={`absolute inset-0 z-desktop-canvas h-full w-full overflow-hidden select-none touch-none box-border ${className}`}
      style={{
        paddingTop: `calc(${topOffset} + ${py})`,
        paddingBottom: `calc(${bottomOffset} + ${py})`,
        paddingLeft: px,
        paddingRight: px,
      }}
    >
      {/* Workspace Area: Boundaries for icons, widgets, and windows in future steps */}
      <div className="relative h-full w-full overflow-hidden">
        {children}
      </div>
    </div>
  );
};

export default DesktopCanvas;
