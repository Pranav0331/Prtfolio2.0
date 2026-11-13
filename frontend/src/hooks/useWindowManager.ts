import { useContext } from 'react';
import { WindowContext } from '../context/WindowContext';
import type { WindowContextType } from '../types/window.types';

export const useWindowManager = (): WindowContextType => {
  const context = useContext(WindowContext);
  if (!context) {
    throw new Error('useWindowManager must be used within a WindowProvider');
  }
  return context;
};

export default useWindowManager;

