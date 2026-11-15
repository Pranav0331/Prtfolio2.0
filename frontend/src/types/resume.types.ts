export type ViewerZoomMode = 'fit-width' | 'fit-page' | 'custom';

export interface ResumeConfig {
  title: string;
  fileUrl: string;
  fileName: string;
  downloadFileName: string;
  lastUpdated?: string;
  sampleFileUrl?: string;
}

export interface ViewerState {
  currentPage: number;
  numPages: number;
  scale: number;
  zoomMode: ViewerZoomMode;
  isFullscreen: boolean;
  isSidebarOpen: boolean;
  isLoading: boolean;
  error: string | null;
  isMissing: boolean;
}

