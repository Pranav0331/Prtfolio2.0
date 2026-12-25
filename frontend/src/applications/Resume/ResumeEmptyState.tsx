import React from 'react';
import {
  FileQuestion,
  Upload,
  RefreshCw,
  FolderOpen,
  Eye,
} from 'lucide-react';

interface ResumeEmptyStateProps {
  onLoadSample: () => void;
  onRetry: () => void;
  isLoading?: boolean;
}

export const ResumeEmptyState: React.FC<ResumeEmptyStateProps> = ({
  onLoadSample,
  onRetry,
  isLoading = false,
}) => {
  return (
    <div className="flex flex-col items-center justify-center flex-1 h-full w-full p-6 text-center select-none overflow-y-auto">
      <div className="max-w-md w-full rounded-2xl border border-black/[0.08] dark:border-white/10 bg-white/95 dark:bg-slate-900/90 p-6 md:p-8 backdrop-blur-xl shadow-2xl space-y-5">
        {/* macOS Preview Document Icon */}
        <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-500/20 via-orange-500/20 to-rose-500/20 text-amber-600 dark:text-amber-400 ring-1 ring-amber-500/30 shadow-lg">
          <FileQuestion className="h-8 w-8" />
          <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-white text-[9px] font-bold">
            PDF
          </span>
        </div>

        {/* Title & Description */}
        <div className="space-y-1.5">
          <h2 className="text-base md:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
            Resume PDF Not Added Yet
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Your macOS Preview application is ready and waiting for your verified resume PDF.
          </p>
        </div>

        {/* Setup Instructions Card */}
        <div className="rounded-xl bg-slate-100/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/5 p-4 text-left space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
          <div className="flex items-center gap-2 text-blue-600 dark:text-cyan-400 font-semibold text-[11px] uppercase tracking-wider">
            <Upload className="h-3.5 w-3.5" />
            <span>Configurable Asset Path</span>
          </div>
          <p className="text-[11px] text-slate-600 dark:text-slate-300">
            Drop your actual resume PDF into:
          </p>
          <div className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-900 dark:bg-black/40 border border-black/15 dark:border-white/10 font-mono text-[11px] text-emerald-400 break-all select-all">
            <FolderOpen className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span>public/assets/resume/resume.pdf</span>
          </div>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 italic">
            Configurable in <code className="text-purple-600 dark:text-purple-300">src/data/resume.ts</code>. No fabricated
            credentials or placeholder PDF content is generated.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={onLoadSample}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-500/20 transition-all cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Preview with Sample PDF</span>
          </button>

          <button
            type="button"
            onClick={onRetry}
            disabled={isLoading}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.06] dark:hover:bg-white/[0.1] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10 text-xs font-medium transition-colors cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Check File</span>
          </button>
        </div>
      </div>
    </div>
  );
};
