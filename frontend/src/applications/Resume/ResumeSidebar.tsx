import React, { useEffect, useRef } from 'react';
import type { PDFDocumentProxy } from 'pdfjs-dist';

interface ResumeSidebarProps {
  pdfDoc: PDFDocumentProxy | null;
  numPages: number;
  currentPage: number;
  onSelectPage: (pageNumber: number) => void;
  isOpen: boolean;
}

interface ThumbnailItemProps {
  pdfDoc: PDFDocumentProxy | null;
  pageNumber: number;
  isActive: boolean;
  onSelect: (page: number) => void;
}

const ThumbnailItem: React.FC<ThumbnailItemProps> = ({
  pdfDoc,
  pageNumber,
  isActive,
  onSelect,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!pdfDoc || !canvasRef.current) return;
    let isCancelled = false;

    pdfDoc.getPage(pageNumber).then((page) => {
      if (isCancelled || !canvasRef.current) return;
      const viewport = page.getViewport({ scale: 0.22 });
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = viewport.width;
      canvas.height = viewport.height;

      const renderContext = {
        canvasContext: ctx,
        viewport,
      };

      page.render(renderContext as any).promise.catch(() => {
        // Ignored if cancelled
      });
    });

    return () => {
      isCancelled = true;
    };
  }, [pdfDoc, pageNumber]);

  return (
    <div
      onClick={() => onSelect(pageNumber)}
      className={`group flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all cursor-pointer ${
        isActive
          ? 'bg-blue-500/15 dark:bg-blue-600/20 ring-2 ring-blue-500 shadow-md'
          : 'hover:bg-black/[0.04] dark:hover:bg-white/[0.04]'
      }`}
    >
      <div className="relative rounded border border-black/10 dark:border-white/10 bg-white overflow-hidden shadow-sm transition-transform group-hover:scale-[1.02]">
        <canvas ref={canvasRef} className="block w-full h-auto max-w-[120px]" />
      </div>
      <span
        className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full ${
          isActive
            ? 'bg-blue-600 text-white'
            : 'text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200'
        }`}
      >
        Page {pageNumber}
      </span>
    </div>
  );
};

export const ResumeSidebar: React.FC<ResumeSidebarProps> = ({
  pdfDoc,
  numPages,
  currentPage,
  onSelectPage,
  isOpen,
}) => {
  if (!isOpen) return null;

  return (
    <aside className="w-40 sm:w-48 shrink-0 border-r border-black/[0.08] dark:border-[#2A2A2A] bg-slate-100/85 dark:bg-[#181818] backdrop-blur-md flex flex-col h-full overflow-hidden select-none">
      {/* Header */}
      <div className="px-3 py-2 border-b border-black/[0.06] dark:border-[#2A2A2A] flex items-center justify-between text-[11px] text-slate-600 dark:text-[#A1A1AA] font-medium">
        <span>Thumbnails</span>
        <span className="font-mono text-[10px] px-1.5 py-0.2 rounded bg-black/[0.06] dark:bg-[#242424] text-slate-700 dark:text-[#A1A1AA]">
          {numPages} {numPages === 1 ? 'Page' : 'Pages'}
        </span>
      </div>

      {/* Thumbnails Scroll Area */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {Array.from({ length: numPages }, (_, i) => i + 1).map((pageNum) => (
          <ThumbnailItem
            key={pageNum}
            pdfDoc={pdfDoc}
            pageNumber={pageNum}
            isActive={currentPage === pageNum}
            onSelect={onSelectPage}
          />
        ))}
      </div>
    </aside>
  );
};

