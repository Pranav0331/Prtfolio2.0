import React from 'react';
import type { WindowPosition, WindowSize } from '../../types/window.types';

type ResizeDirection =
  | 'n'
  | 's'
  | 'e'
  | 'w'
  | 'ne'
  | 'nw'
  | 'se'
  | 'sw';

interface WindowResizeHandlesProps {
  position: WindowPosition;
  size: WindowSize;
  minWidth: number;
  minHeight: number;
  onResize: (newPos: WindowPosition, newSize: WindowSize) => void;
  disabled?: boolean;
}

const MENU_BAR_HEIGHT = 32;

export const WindowResizeHandles: React.FC<WindowResizeHandlesProps> = ({
  position,
  size,
  minWidth,
  minHeight,
  onResize,
  disabled = false,
}) => {
  if (disabled) return null;

  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    direction: ResizeDirection
  ) => {
    e.preventDefault();
    e.stopPropagation();

    const startX = e.clientX;
    const startY = e.clientY;
    const startPos = { ...position };
    const startSize = { ...size };

    const target = e.currentTarget;
    target.setPointerCapture(e.pointerId);

    const onPointerMove = (ev: PointerEvent) => {
      const deltaX = ev.clientX - startX;
      const deltaY = ev.clientY - startY;

      let nextX = startPos.x;
      let nextY = startPos.y;
      let nextW = startSize.width;
      let nextH = startSize.height;

      // Horizontal resizing
      if (direction.includes('e')) {
        nextW = Math.max(minWidth, startSize.width + deltaX);
        const maxW = window.innerWidth - nextX - 10;
        nextW = Math.min(nextW, maxW);
      } else if (direction.includes('w')) {
        const potentialW = startSize.width - deltaX;
        if (potentialW >= minWidth) {
          nextX = Math.max(8, startPos.x + deltaX);
          nextW = startSize.width + (startPos.x - nextX);
        } else {
          nextX = startPos.x + (startSize.width - minWidth);
          nextW = minWidth;
        }
      }

      // Vertical resizing
      if (direction.includes('s')) {
        nextH = Math.max(minHeight, startSize.height + deltaY);
        const maxH = window.innerHeight - nextY - 40;
        nextH = Math.min(nextH, maxH);
      } else if (direction.includes('n')) {
        const potentialH = startSize.height - deltaY;
        if (potentialH >= minHeight) {
          nextY = Math.max(MENU_BAR_HEIGHT + 4, startPos.y + deltaY);
          nextH = startSize.height + (startPos.y - nextY);
        } else {
          nextY = startPos.y + (startSize.height - minHeight);
          nextH = minHeight;
        }
      }

      onResize({ x: nextX, y: nextY }, { width: nextW, height: nextH });
    };

    const onPointerUp = (ev: PointerEvent) => {
      try {
        target.releasePointerCapture(ev.pointerId);
      } catch {
        // Ignore if pointer was already released
      }
      target.removeEventListener('pointermove', onPointerMove);
      target.removeEventListener('pointerup', onPointerUp);
      target.removeEventListener('pointercancel', onPointerUp);
    };

    target.addEventListener('pointermove', onPointerMove);
    target.addEventListener('pointerup', onPointerUp);
    target.addEventListener('pointercancel', onPointerUp);
  };

  return (
    <>
      {/* 4 Edges */}
      <div
        className="absolute top-0 left-3 right-3 h-2 -top-1 cursor-ns-resize z-30 touch-none"
        onPointerDown={(e) => handlePointerDown(e, 'n')}
      />
      <div
        className="absolute bottom-0 left-3 right-3 h-2 -bottom-1 cursor-ns-resize z-30 touch-none"
        onPointerDown={(e) => handlePointerDown(e, 's')}
      />
      <div
        className="absolute left-0 top-3 bottom-3 w-2 -left-1 cursor-ew-resize z-30 touch-none"
        onPointerDown={(e) => handlePointerDown(e, 'w')}
      />
      <div
        className="absolute right-0 top-3 bottom-3 w-2 -right-1 cursor-ew-resize z-30 touch-none"
        onPointerDown={(e) => handlePointerDown(e, 'e')}
      />

      {/* 4 Corners */}
      <div
        className="absolute top-0 left-0 w-3 h-3 -top-1 -left-1 cursor-nwse-resize z-40 touch-none"
        onPointerDown={(e) => handlePointerDown(e, 'nw')}
      />
      <div
        className="absolute top-0 right-0 w-3 h-3 -top-1 -right-1 cursor-nesw-resize z-40 touch-none"
        onPointerDown={(e) => handlePointerDown(e, 'ne')}
      />
      <div
        className="absolute bottom-0 left-0 w-3 h-3 -bottom-1 -left-1 cursor-nesw-resize z-40 touch-none"
        onPointerDown={(e) => handlePointerDown(e, 'sw')}
      />
      <div
        className="absolute bottom-0 right-0 w-3 h-3 -bottom-1 -right-1 cursor-nwse-resize z-40 touch-none"
        onPointerDown={(e) => handlePointerDown(e, 'se')}
      />
    </>
  );
};

export default WindowResizeHandles;

