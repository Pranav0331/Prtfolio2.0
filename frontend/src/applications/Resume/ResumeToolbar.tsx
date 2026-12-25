import React from 'react';
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  ChevronLeft,
  ChevronRight,
  Download,
  Printer,
  PanelLeftClose,
  PanelLeft,
  FileText,
  Scan,
  ExternalLink,
} from 'lucide-react';
import type { ViewerZoomMode } from '../../types/resume.types';

interface ResumeToolbarProps {
  fileName: string;
  fileUrl?: string;
  currentPage: number;
  numPages: number;
  scale: number;
  zoomMode: ViewerZoomMode;
  isSidebarOpen: boolean;
  isFullscreen: boolean;
  onPageChange: (page: number) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitWidth: () => void;
  onFitPage: () => void;
  onToggleSidebar: () => void;
  onToggleFullscreen: () => void;
  onDownload: () => void;
  onPrint: () => void;
  disabled?: boolean;
}

export const ResumeToolbar: React.FC<ResumeToolbarProps> = ({
  fileName,
  fileUrl,
  currentPage,
  numPages,
  scale,
  isSidebarOpen,
  isFullscreen,
  onPageChange,
  onZoomIn,
  onZoomOut,
  onFitWidth,
  onFitPage,
  onToggleSidebar,
  onToggleFullscreen,
  onDownload,
  onPrint,
  disabled = false,
}) => {
  const zoomPercent = Math.round(scale * 100);

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-black/[0.08] dark:border-[#2A2A2A] bg-white/90 dark:bg-[#181818] backdrop-blur-md shrink-0 text-slate-700 dark:text-[#F5F5F5] select-none text-xs">
      {/* Left: Sidebar Toggle & File Metadata */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleSidebar}
          title={isSidebarOpen ? 'Hide Thumbnails' : 'Show Thumbnails'}
          disabled={disabled}
          className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#242424] dark:hover:bg-[#303030] text-slate-600 dark:text-[#A1A1AA] hover:text-slate-900 dark:hover:text-[#F5F5F5] border border-black/[0.06] dark:border-[#383838] transition-colors disabled:opacity-40 cursor-pointer"
        >
          {isSidebarOpen ? (
            <PanelLeftClose className="h-3.5 w-3.5" />
          ) : (
            <PanelLeft className="h-3.5 w-3.5" />
          )}
        </button>

        <div className="flex items-center gap-1.5 pl-1">
          <FileText className="h-3.5 w-3.5 text-rose-500 dark:text-rose-400 shrink-0" />
          <span className="font-semibold text-slate-900 dark:text-[#F5F5F5] truncate max-w-[140px] sm:max-w-[220px]">
            {fileName}
          </span>
          <span className="hidden sm:inline-block text-[10px] px-1.5 py-0.2 rounded bg-slate-100 dark:bg-[#242424] text-slate-500 dark:text-[#A1A1AA] font-mono">
            PDF
          </span>
        </div>
      </div>

      {/* Middle: Page Navigation & Zoom Controls */}
      <div className="flex items-center gap-1 sm:gap-2">
        {/* Page Navigation */}
        <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-lg bg-slate-100/80 dark:bg-[#242424] border border-black/[0.06] dark:border-[#383838]">
          <button
            type="button"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={disabled || currentPage <= 1}
            title="Previous Page"
            className="flex h-6 w-6 items-center justify-center rounded hover:bg-black/5 dark:hover:bg-[#303030] disabled:opacity-30 transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <span className="px-1 font-mono text-[11px] text-slate-700 dark:text-[#F5F5F5] whitespace-nowrap">
            {currentPage} <span className="text-slate-400 dark:text-[#8E8E93]">/</span> {numPages || 1}
          </span>
          <button
            type="button"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={disabled || currentPage >= numPages}
            title="Next Page"
            className="flex h-6 w-6 items-center justify-center rounded hover:bg-black/5 dark:hover:bg-[#303030] disabled:opacity-30 transition-colors cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="h-4 w-[1px] bg-black/10 dark:bg-[#383838] hidden sm:block" />

        {/* Zoom Controls */}
        <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-lg bg-slate-100/80 dark:bg-[#242424] border border-black/[0.06] dark:border-[#383838]">
          <button
            type="button"
            onClick={onZoomOut}
            disabled={disabled || scale <= 0.5}
            title="Zoom Out"
            className="flex h-6 w-6 items-center justify-center rounded hover:bg-black/5 dark:hover:bg-[#303030] disabled:opacity-30 transition-colors cursor-pointer"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <span className="w-11 text-center font-mono text-[11px] text-slate-700 dark:text-[#F5F5F5]">
            {zoomPercent}%
          </span>
          <button
            type="button"
            onClick={onZoomIn}
            disabled={disabled || scale >= 2.5}
            title="Zoom In"
            className="flex h-6 w-6 items-center justify-center rounded hover:bg-black/5 dark:hover:bg-[#303030] disabled:opacity-30 transition-colors cursor-pointer"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Fit Width & Fit Page */}
        <div className="hidden md:flex items-center gap-1">
          <button
            type="button"
            onClick={onFitWidth}
            disabled={disabled}
            title="Fit to Width"
            className="flex h-7 px-2 items-center gap-1 rounded-lg bg-slate-100/80 hover:bg-slate-200 dark:bg-[#242424] dark:hover:bg-[#303030] text-slate-600 dark:text-[#A1A1AA] hover:text-slate-900 dark:hover:text-[#F5F5F5] border border-black/[0.06] dark:border-[#383838] text-[11px] transition-colors cursor-pointer"
          >
            <Scan className="h-3 w-3" />
            <span>Fit Width</span>
          </button>
          <button
            type="button"
            onClick={onFitPage}
            disabled={disabled}
            title="Fit to Page"
            className="flex h-7 px-2 items-center gap-1 rounded-lg bg-slate-100/80 hover:bg-slate-200 dark:bg-[#242424] dark:hover:bg-[#303030] text-slate-600 dark:text-[#A1A1AA] hover:text-slate-900 dark:hover:text-[#F5F5F5] border border-black/[0.06] dark:border-[#383838] text-[11px] transition-colors cursor-pointer"
          >
            <Maximize2 className="h-3 w-3" />
            <span>Fit Page</span>
          </button>
        </div>
      </div>

      {/* Right: Fullscreen Viewer Toggle, Print & Download Buttons */}
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onToggleFullscreen}
          title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen Document'}
          disabled={disabled}
          className={`flex h-7 px-2 items-center gap-1 rounded-lg border transition-colors cursor-pointer ${
            isFullscreen
              ? 'bg-blue-500/15 dark:bg-[#0A84FF]/20 border-blue-500/40 dark:border-[#0A84FF]/40 text-blue-700 dark:text-[#0A84FF]'
              : 'bg-slate-100 hover:bg-slate-200 dark:bg-[#242424] dark:hover:bg-[#303030] text-slate-600 dark:text-[#A1A1AA] hover:text-slate-900 dark:hover:text-[#F5F5F5] border-black/[0.06] dark:border-[#383838]'
          }`}
        >
          {isFullscreen ? (
            <Minimize2 className="h-3.5 w-3.5" />
          ) : (
            <Maximize2 className="h-3.5 w-3.5" />
          )}
          <span className="hidden lg:inline text-[11px]">
            {isFullscreen ? 'Exit' : 'Fullscreen'}
          </span>
        </button>

        {fileUrl && !disabled ? (
          <a
            href={fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Open Resume in New Tab"
            aria-label="Open Resume in New Tab"
            className="flex h-7 px-2.5 items-center gap-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#242424] dark:hover:bg-[#303030] text-slate-600 dark:text-[#A1A1AA] hover:text-slate-900 dark:hover:text-[#F5F5F5] border border-black/[0.06] dark:border-[#383838] transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span className="hidden md:inline text-[11px]">Open</span>
          </a>
        ) : (
          <button
            type="button"
            disabled
            title="Open Resume in New Tab"
            aria-label="Open Resume in New Tab"
            className="flex h-7 px-2.5 items-center gap-1.5 rounded-lg bg-slate-100 dark:bg-[#242424] text-slate-500 dark:text-[#8E8E93] border border-black/[0.06] dark:border-[#383838] opacity-40 cursor-not-allowed"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span className="hidden md:inline text-[11px]">Open</span>
          </button>
        )}

        <button
          type="button"
          onClick={onPrint}
          disabled={disabled}
          title="Print Document"
          className="flex h-7 px-2.5 items-center gap-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#242424] dark:hover:bg-[#303030] text-slate-600 dark:text-[#A1A1AA] hover:text-slate-900 dark:hover:text-[#F5F5F5] border border-black/[0.06] dark:border-[#383838] transition-colors cursor-pointer disabled:opacity-40"
        >
          <Printer className="h-3.5 w-3.5" />
          <span className="hidden sm:inline text-[11px]">Print</span>
        </button>

        <button
          type="button"
          onClick={onDownload}
          disabled={disabled}
          title="Download Resume PDF"
          className="flex h-7 px-3 items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 dark:bg-[#0A84FF] dark:hover:bg-[#0071E3] text-white font-medium shadow-md transition-all cursor-pointer disabled:opacity-40"
        >
          <Download className="h-3.5 w-3.5" />
          <span className="text-[11px]">Download</span>
        </button>
      </div>
    </div>
  );
};

