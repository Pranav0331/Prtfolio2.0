import React, { useState, useEffect, useCallback, useRef } from 'react';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import { pdfjsLib } from './pdfLoader';
import { ResumeToolbar } from './ResumeToolbar';
import { ResumeSidebar } from './ResumeSidebar';
import { ResumeCanvas } from './ResumeCanvas';
import { ResumeEmptyState } from './ResumeEmptyState';
import { RESUME_CONFIG } from '../../data/resume';
import type { ViewerZoomMode } from '../../types/resume.types';
import { Loader2 } from 'lucide-react';

interface ResumeAppProps {
  className?: string;
  isOpen?: boolean;
  onClose?: () => void;
  embedded?: boolean;
}

export const ResumeApp: React.FC<ResumeAppProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Viewer State
  const [currentPdfUrl, setCurrentPdfUrl] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('sample') === 'true' && RESUME_CONFIG.sampleFileUrl) {
        return RESUME_CONFIG.sampleFileUrl;
      }
    }
    return RESUME_CONFIG.fileUrl;
  });

  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [scale, setScale] = useState<number>(1.0);
  const [zoomMode, setZoomMode] = useState<ViewerZoomMode>('custom');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isMissing, setIsMissing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Load PDF Document
  const loadPdf = useCallback(async (url: string) => {
    setIsLoading(true);
    setError(null);
    setIsMissing(false);

    try {
      const res = await fetch(url).catch(() => null);
      if (!res || !res.ok) {
        setIsMissing(true);
        setIsLoading(false);
        return;
      }

      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('text/html')) {
        // Vite / SPA fallback returned index.html, meaning the actual PDF is missing
        setIsMissing(true);
        setIsLoading(false);
        return;
      }

      // Fetch and verify PDF magic bytes (%PDF)
      const buffer = await res.arrayBuffer();
      const header = new TextDecoder().decode(buffer.slice(0, 5));
      if (!header.startsWith('%PDF')) {
        setIsMissing(true);
        setIsLoading(false);
        return;
      }

      const loadingTask = pdfjsLib.getDocument({
        data: buffer,
        useSystemFonts: true,
      });

      const doc = await loadingTask.promise;
      setPdfDoc(doc);
      setNumPages(doc.numPages);
      setCurrentPage(1);
      setIsMissing(false);
    } catch (err: any) {
      console.warn('PDF load warning:', err);
      if (url === RESUME_CONFIG.fileUrl) {
        setIsMissing(true);
      } else {
        setError(err?.message || 'Failed to load PDF document.');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPdf(currentPdfUrl);
  }, [currentPdfUrl, loadPdf]);

  // Page Navigation Handlers
  const handlePageChange = useCallback(
    (page: number) => {
      if (page >= 1 && page <= numPages) {
        setCurrentPage(page);
      }
    },
    [numPages]
  );

  // Zoom Handlers
  const handleZoomIn = useCallback(() => {
    setZoomMode('custom');
    setScale((prev) => Math.min(2.5, Math.round((prev + 0.15) * 100) / 100));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoomMode('custom');
    setScale((prev) => Math.max(0.5, Math.round((prev - 0.15) * 100) / 100));
  }, []);

  const handleFitWidth = useCallback(() => {
    setZoomMode('fit-width');
    if (containerRef.current) {
      const availW = containerRef.current.clientWidth - (isSidebarOpen ? 180 : 40);
      const computedScale = Math.max(0.6, Math.min(2.0, (availW - 48) / 612));
      setScale(Math.round(computedScale * 100) / 100);
    }
  }, [isSidebarOpen]);

  const handleFitPage = useCallback(() => {
    setZoomMode('fit-page');
    if (containerRef.current) {
      const availH = containerRef.current.clientHeight - 80;
      const computedScale = Math.max(0.5, Math.min(1.8, availH / 792));
      setScale(Math.round(computedScale * 100) / 100);
    }
  }, []);

  // Download Handler
  const handleDownload = useCallback(() => {
    const link = document.createElement('a');
    link.href = currentPdfUrl;
    link.download = RESUME_CONFIG.downloadFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [currentPdfUrl]);

  // Print Handler: Isolated iframe to print only the PDF
  const handlePrint = useCallback(() => {
    const printFrame = document.createElement('iframe');
    printFrame.style.position = 'fixed';
    printFrame.style.right = '0';
    printFrame.style.bottom = '0';
    printFrame.style.width = '0';
    printFrame.style.height = '0';
    printFrame.style.border = '0';
    printFrame.src = currentPdfUrl;

    printFrame.onload = () => {
      try {
        printFrame.contentWindow?.focus();
        printFrame.contentWindow?.print();
      } catch (e) {
        console.error('Print iframe error:', e);
        // Fallback: open print in new tab
        window.open(currentPdfUrl, '_blank')?.print();
      }
      setTimeout(() => {
        if (document.body.contains(printFrame)) {
          document.body.removeChild(printFrame);
        }
      }, 5000);
    };

    document.body.appendChild(printFrame);
  }, [currentPdfUrl]);

  // Keyboard Navigation Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if inside input or editable elements
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        handlePageChange(currentPage + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        handlePageChange(currentPage - 1);
      } else if ((e.metaKey || e.ctrlKey) && (e.key === '=' || e.key === '+')) {
        e.preventDefault();
        handleZoomIn();
      } else if ((e.metaKey || e.ctrlKey) && e.key === '-') {
        e.preventDefault();
        handleZoomOut();
      } else if ((e.metaKey || e.ctrlKey) && e.key === '0') {
        e.preventDefault();
        handleFitWidth();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, handlePageChange, handleZoomIn, handleZoomOut, handleFitWidth]);

  return (
    <div
      ref={containerRef}
      className={`relative flex flex-col h-full min-h-[500px] w-full bg-slate-100/90 dark:bg-slate-950/70 text-slate-900 dark:text-slate-100 select-none overflow-hidden ${
        isFullscreen ? 'fixed inset-0 z-50 rounded-none' : ''
      } ${className}`}
    >
      {/* Top macOS Preview Toolbar */}
      <ResumeToolbar
        fileName={RESUME_CONFIG.fileName}
        fileUrl={currentPdfUrl}
        currentPage={currentPage}
        numPages={numPages}
        scale={scale}
        zoomMode={zoomMode}
        isSidebarOpen={isSidebarOpen}
        isFullscreen={isFullscreen}
        onPageChange={handlePageChange}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onFitWidth={handleFitWidth}
        onFitPage={handleFitPage}
        onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
        onToggleFullscreen={() => setIsFullscreen((prev) => !prev)}
        onDownload={handleDownload}
        onPrint={handlePrint}
        disabled={isMissing || !!error || isLoading}
      />

      {/* Main Body Area: Sidebar + Scrollable Document Canvas */}
      <div className="relative flex flex-1 overflow-hidden bg-slate-100/80 dark:bg-slate-950/50 w-full h-full">
        {/* Loading Spinner */}
        {isLoading && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/80 dark:bg-slate-950/70 backdrop-blur-sm gap-3">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600 dark:text-blue-400" />
            <span className="text-xs text-slate-700 dark:text-slate-300 font-medium">
              Loading document in macOS Preview...
            </span>
          </div>
        )}

        {/* Missing File State */}
        {!isLoading && isMissing && (
          <ResumeEmptyState
            onLoadSample={() => {
              if (RESUME_CONFIG.sampleFileUrl) {
                setCurrentPdfUrl(RESUME_CONFIG.sampleFileUrl);
              }
            }}
            onRetry={() => loadPdf(currentPdfUrl)}
            isLoading={isLoading}
          />
        )}

        {/* Error State */}
        {!isLoading && !isMissing && error && (
          <div className="flex flex-col items-center justify-center h-full w-full p-6 text-center space-y-3">
            <div className="p-3 rounded-2xl bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/20 text-xs max-w-md">
              <p className="font-bold text-sm">Failed to Open PDF</p>
              <p className="mt-1 text-slate-600 dark:text-slate-300">{error}</p>
            </div>
            <button
              type="button"
              onClick={() => loadPdf(currentPdfUrl)}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-colors cursor-pointer"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Active PDF Viewer: Left Sidebar + Canvas */}
        {!isLoading && !isMissing && !error && pdfDoc && (
          <>
            {/* Left Page Thumbnails Sidebar */}
            <ResumeSidebar
              pdfDoc={pdfDoc}
              numPages={numPages}
              currentPage={currentPage}
              onSelectPage={handlePageChange}
              isOpen={isSidebarOpen}
            />

            {/* Scrollable Document Canvas Area */}
            <main className="flex-1 overflow-auto bg-slate-200/85 dark:bg-[#323639] flex flex-col items-center">
              <ResumeCanvas
                pdfDoc={pdfDoc}
                currentPage={currentPage}
                scale={scale}
              />
            </main>
          </>
        )}
      </div>
    </div>
  );
};
