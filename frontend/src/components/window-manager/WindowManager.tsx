import React from 'react';
import { useWindowManager } from '../../hooks/useWindowManager';
import { ApplicationWindow } from './ApplicationWindow';
import { WindowSnapPreview } from './WindowSnapPreview';
import { APP_REGISTRY } from './window.registry';
import type { AppId } from '../../types/window.types';

export const WindowManager: React.FC = () => {
  const {
    windows,
    activeWindowId,
    snapPreview,
    focusWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    updateWindowPosition,
    updateWindowSize,
    snapWindow,
    setSnapPreview,
  } = useWindowManager();

  const openAppIds = (Object.keys(windows) as AppId[]).filter((id) => windows[id].isOpen);

  return (
    <>
      {/* Snap Destination Ghost Outline Preview */}
      <WindowSnapPreview preview={snapPreview} />

      {/* Render All Open Windows */}
      {openAppIds.map((id) => {
        const registration = APP_REGISTRY[id];
        const state = windows[id];
        if (!registration || !state) return null;

        const isFocused = activeWindowId === id && !state.isMinimized;

        return (
          <ApplicationWindow
            key={id}
            registration={registration}
            state={state}
            isFocused={isFocused}
            onFocus={() => focusWindow(id)}
            onClose={() => closeWindow(id)}
            onMinimize={() => minimizeWindow(id)}
            onMaximize={() => maximizeWindow(id)}
            onUpdatePosition={(pos) => updateWindowPosition(id, pos)}
            onUpdateSize={(size) => updateWindowSize(id, size)}
            onSnap={(zone) => snapWindow(id, zone)}
            onSetSnapPreview={setSnapPreview}
          />
        );
      })}
    </>
  );
};

export default WindowManager;

