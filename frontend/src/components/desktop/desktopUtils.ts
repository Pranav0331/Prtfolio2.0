import type {
  DesktopDimensions,
  DesktopPosition,
  DesktopSafeArea,
} from './desktop.types';

/**
 * Calculates current safe viewport bounds accounting for menu bar and dock reservations.
 */
export function calculateDesktopSafeArea(
  viewportWidth: number,
  viewportHeight: number,
  menuBarHeight = 38,
  dockReservedHeight = 76,
  paddingX = 16,
  paddingY = 8
): DesktopSafeArea {
  const top = menuBarHeight + paddingY;
  const bottom = dockReservedHeight + paddingY;
  const left = paddingX;
  const right = paddingX;

  const availableWidth = Math.max(0, viewportWidth - left - right);
  const availableHeight = Math.max(0, viewportHeight - top - bottom);

  return {
    top,
    bottom,
    left,
    right,
    availableWidth,
    availableHeight,
  };
}

/**
 * Clamps floating widget coordinates within the safe boundaries of the desktop canvas.
 */
export function clampWidgetPosition(
  position: DesktopPosition,
  widgetSize: DesktopDimensions,
  safeArea: DesktopSafeArea
): DesktopPosition {
  const minX = safeArea.left;
  const maxX = Math.max(minX, safeArea.left + safeArea.availableWidth - widgetSize.width);

  const minY = safeArea.top;
  const maxY = Math.max(minY, safeArea.top + safeArea.availableHeight - widgetSize.height);

  return {
    x: Math.min(Math.max(position.x, minX), maxX),
    y: Math.min(Math.max(position.y, minY), maxY),
  };
}

/**
 * Determines whether the current screen width is mobile (< 768px).
 */
export function isMobileViewport(width: number): boolean {
  return width < 768;
}

/**
 * Determines whether the current screen width is tablet (768px - 1024px).
 */
export function isTabletViewport(width: number): boolean {
  return width >= 768 && width <= 1024;
}

