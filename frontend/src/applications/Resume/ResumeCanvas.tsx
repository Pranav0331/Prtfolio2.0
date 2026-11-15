import React, { useEffect, useRef, useState } from 'react';
import type { PDFDocumentProxy, PDFPageProxy } from 'pdfjs-dist';

interface ResumeCanvasProps {
  pdfDoc: PDFDocumentProxy | null;
  currentPage: number;
  scale: number;
  onPageRendered?: () => void;
}

export const ResumeCanvas: React.FC<ResumeCanvasProps> = ({
  pdfDoc,
  currentPage,
  scale,
  onPageRendered,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [, setIsRendering] = useState(false);
  const [pageSize, setPageSize] = useState<{ width: number; height: number }>({
    width: 612,
    height: 792,
  });

  useEffect(() => {
    if (!pdfDoc || !canvasRef.current) return;
    let isCancelled = false;
    let activeRenderTask: any = null;

    setIsRendering(true);

    pdfDoc
      .getPage(currentPage)
      .then((page: PDFPageProxy) => {
        if (isCancelled || !canvasRef.current) return;

        const unscaledViewport = page.getViewport({ scale: 1.0 });
        setPageSize({
          width: unscaledViewport.width,
          height: unscaledViewport.height,
        });

        // Compute high-DPI scaling
        const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
        const actualScale = scale * dpr;
        const viewport = page.getViewport({ scale: actualScale });

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = viewport.width;
        canvas.height = viewport.height;
        canvas.style.width = `${Math.round(viewport.width / dpr)}px`;
        canvas.style.height = `${Math.round(viewport.height / dpr)}px`;

        const renderContext = {
          canvasContext: ctx,
          viewport,
        };

        activeRenderTask = page.render(renderContext as any);
        return activeRenderTask.promise;
      })
      .then(() => {
        if (!isCancelled) {
          setIsRendering(false);
          onPageRendered?.();
        }
      })
      .catch((err: any) => {
        if (err?.name !== 'RenderingCancelledException') {
          console.error('Error rendering PDF page:', err);
        }
        if (!isCancelled) {
          setIsRendering(false);
        }
      });

    return () => {
      isCancelled = true;
      if (activeRenderTask) {
        try {
          activeRenderTask.cancel();
        } catch {
          // Ignore cancellation errors
        }
      }
    };
  }, [pdfDoc, currentPage, scale, onPageRendered]);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-full p-4 sm:p-8">
      {/* Document Sheet with Premium macOS Preview Drop Shadow */}
      <div
        className="relative bg-white rounded-sm shadow-2xl shadow-black/80 transition-all duration-200 select-none overflow-hidden"
        style={{
          width: `${Math.round(pageSize.width * scale)}px`,
          minHeight: `${Math.round(pageSize.height * scale)}px`,
        }}
      >
        <canvas ref={canvasRef} className="block w-full h-auto" />
      </div>

      {/* Page Dimension Label */}
      <div className="mt-3 text-[11px] font-mono text-slate-400 text-center">
        Page {currentPage} • {Math.round(pageSize.width)} × {Math.round(pageSize.height)} pt (
        {Math.round(scale * 100)}%)
      </div>
    </div>
  );
};
