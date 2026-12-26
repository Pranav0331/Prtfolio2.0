import React, { useEffect, useState, useRef } from 'react';
import {
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ExternalLink,
  FileText,
  ShieldAlert,
} from 'lucide-react';
import { SmartImage } from './SmartImage';

export interface CertificateDocument {
  id: string;
  title: string;
  issuer: string;
  date: string;
  isPdf: boolean;
  fullPreviewUrl: string;
  originalPdfUrl?: string;
  alt: string;
  width?: number | null;
  height?: number | null;
  privacyStatus?: 'clear' | 'pending_privacy_review';
  privacyNote?: string;
}

interface CertificateViewerProps {
  certificate: CertificateDocument;
  onClose: () => void;
}

const MIN_ZOOM = 0.75;
const MAX_ZOOM = 2.25;
const ZOOM_STEP = 0.25;

export const CertificateViewer: React.FC<CertificateViewerProps> = ({
  certificate,
  onClose,
}) => {
  const [zoom, setZoom] = useState<number>(1);
  const [showInlinePdf, setShowInlinePdf] = useState<boolean>(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setZoom(1);
    setShowInlinePdf(false);
    closeButtonRef.current?.focus();
  }, [certificate.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      } else if ((e.key === '+' || e.key === '=') && !showInlinePdf) {
        e.preventDefault();
        setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
      } else if (e.key === '-' && !showInlinePdf) {
        e.preventDefault();
        setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
      } else if (e.key === '0' && !showInlinePdf) {
        e.preventDefault();
        setZoom(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, showInlinePdf]);

  const canOpenOriginalPdf =
    certificate.isPdf &&
    Boolean(certificate.originalPdfUrl) &&
    certificate.privacyStatus !== 'pending_privacy_review';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Certificate viewer: ${certificate.title}`}
      className="absolute inset-0 z-40 flex flex-col bg-[#F5F5F7] dark:bg-[#121212] text-neutral-900 dark:text-[#F5F5F5]"
    >
      {/* Top Toolbar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-black/[0.08] dark:border-[#2A2A2A] bg-white dark:bg-[#181818] px-4 py-3 sm:px-6">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm sm:text-base font-semibold text-neutral-900 dark:text-[#F5F5F5]">
            {certificate.title}
          </h3>
          <p className="truncate text-xs text-neutral-600 dark:text-[#A1A1AA]">
            {certificate.issuer} · {certificate.date}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          {!showInlinePdf && (
            <>
              <button
                type="button"
                onClick={() =>
                  setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))))
                }
                disabled={zoom <= MIN_ZOOM}
                aria-label="Zoom out certificate"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 dark:border-[#383838] bg-white dark:bg-[#242424] hover:bg-neutral-50 dark:hover:bg-[#303030] disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ZoomOut className="h-4 w-4" aria-hidden="true" />
              </button>

              <span className="w-11 text-center text-xs font-mono text-neutral-600 dark:text-[#A1A1AA]">
                {Math.round(zoom * 100)}%
              </span>

              <button
                type="button"
                onClick={() =>
                  setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))))
                }
                disabled={zoom >= MAX_ZOOM}
                aria-label="Zoom in certificate"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 dark:border-[#383838] bg-white dark:bg-[#242424] hover:bg-neutral-50 dark:hover:bg-[#303030] disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setZoom(1)}
                disabled={zoom === 1}
                aria-label="Fit certificate to screen"
                title="Fit to screen"
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-black/10 dark:border-[#383838] bg-white dark:bg-[#242424] px-2.5 text-xs font-medium hover:bg-neutral-50 dark:hover:bg-[#303030] disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Fit</span>
              </button>
            </>
          )}

          {canOpenOriginalPdf && certificate.originalPdfUrl && (
            <>
              <button
                type="button"
                onClick={() => setShowInlinePdf((prev) => !prev)}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-black/10 dark:border-[#383838] bg-white dark:bg-[#242424] px-3 text-xs font-medium hover:bg-neutral-50 dark:hover:bg-[#303030] transition-colors cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{showInlinePdf ? 'Image Preview' : 'Inline PDF'}</span>
              </button>

              <a
                href={certificate.originalPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-[#0A84FF] dark:hover:bg-[#0071E3] px-3 text-xs font-medium text-white transition-colors"
              >
                <span>Open Original PDF</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </>
          )}

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close certificate viewer"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 dark:border-[#383838] bg-white dark:bg-[#242424] hover:bg-neutral-100 dark:hover:bg-[#303030] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-[#0A84FF]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Optional Privacy Review Banner */}
      {certificate.privacyStatus === 'pending_privacy_review' && certificate.privacyNote && (
        <div className="shrink-0 flex items-center gap-2 border-b border-amber-500/25 bg-amber-500/10 px-4 py-2 text-xs text-amber-800 dark:text-amber-300 sm:px-6">
          <ShieldAlert className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          <span>{certificate.privacyNote}</span>
        </div>
      )}

      {/* Document Viewport */}
      <div className="flex-1 min-h-0 overflow-auto p-4 sm:p-8 flex items-center justify-center">
        {showInlinePdf && canOpenOriginalPdf && certificate.originalPdfUrl ? (
          <div className="h-full w-full max-w-[920px] min-h-[420px] rounded-xl border border-black/10 dark:border-[#2A2A2A] bg-white overflow-hidden">
            <object
              data={certificate.originalPdfUrl}
              type="application/pdf"
              className="h-full w-full min-h-[420px]"
              aria-label={certificate.title}
            >
              <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-sm text-neutral-600 dark:text-[#A1A1AA]">
                <p>Inline PDF preview is not supported in this browser.</p>
                <a
                  href={certificate.originalPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-700"
                >
                  <span>Open Original PDF</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </object>
          </div>
        ) : (
          <div
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: 'center top',
            }}
            className="transition-transform duration-150 motion-reduce:transition-none flex items-center justify-center max-w-full"
          >
            <SmartImage
              src={certificate.fullPreviewUrl}
              alt={certificate.alt}
              width={certificate.width}
              height={certificate.height}
              priority={true}
              isPdfPreview={certificate.isPdf}
              objectFit="contain"
              className="max-h-[72vh] max-w-full rounded-xl border border-black/[0.08] dark:border-[#2A2A2A] bg-white dark:bg-[#1C1C1E] shadow-sm"
              imgClassName="max-h-[72vh] w-auto max-w-full object-contain"
            />
          </div>
        )}
      </div>
    </div>
  );
};
