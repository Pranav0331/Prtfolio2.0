import React from 'react';
import {
  Activity,
  ArrowDown,
  ArrowRight,
  BarChart3,
  Cloud,
  FileText,
  Globe,
  Layers,
  Terminal,
} from 'lucide-react';

/**
 * Lightweight responsive architecture diagram strictly verified against
 * the frontend-only React SPA implementation of Pranav0331/Sentiment-Analysis.
 */
export const EConsultArchitectureDiagram: React.FC = () => {
  return (
    <div
      className="rounded-lg border border-black/10 dark:border-white/10 bg-[#FFFFFF] dark:bg-[#181818] p-5 sm:p-7 space-y-6"
      aria-label="eConsult AI frontend architecture diagram"
    >
      {/* Core 3-Tier Browser Architecture */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.25fr)_auto_minmax(0,1fr)] gap-3.5 items-stretch">
        {/* 1. Input Views & State Router */}
        <div className="min-w-0 rounded-md border border-indigo-900/15 dark:border-indigo-400/20 bg-[#EDF1FB]/80 dark:bg-[#0D1324] p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-950 dark:text-indigo-300">
            <Globe className="h-4 w-4 shrink-0 text-indigo-700 dark:text-indigo-400" />
            <span>React 18 + TypeScript SPA (Vercel)</span>
          </div>
          <div className="space-y-2 text-xs text-[#525252] dark:text-[#C4C4C4]">
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#121212] px-3 py-2">
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">
                React State Router
              </strong>{' '}
              — <code className="font-mono">PageType</code> state switching across 6 views without
              a backend server
            </div>
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#121212] px-3 py-2">
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">
                Feedback Inputs
              </strong>{' '}
              — Newline manual entry, <code className="font-mono">.csv</code> file selector,
              keyword corpus textarea, and debounced typing field
            </div>
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#121212] px-3 py-2">
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">
                shadcn/ui + Tailwind CSS
              </strong>{' '}
              tabs, badges, cards &amp; Framer Motion transitions
            </div>
          </div>
        </div>

        {/* Arrow 1 */}
        <div className="flex items-center justify-center text-[#737373] dark:text-[#8E8E8E] py-1 lg:py-0">
          <ArrowDown className="h-4 w-4 lg:hidden" />
          <ArrowRight className="hidden lg:block h-4 w-4" />
        </div>

        {/* 2. Client-Side Text Processing & Prototype Modules */}
        <div className="min-w-0 rounded-md border border-black/[0.08] dark:border-white/[0.08] bg-[#F8F8F7] dark:bg-[#141414] p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#171717] dark:text-[#F5F5F5]">
            <Terminal className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
            <span>Client-Side Logic &amp; Prototype Modules</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#525252] dark:text-[#C4C4C4]">
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2 flex items-start gap-2">
              <Layers className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
              <span className="min-w-0">
                <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">
                  Batch Lexicon Scoring
                </strong>{' '}
                — Positive/negative keyword match + heuristic confidence
              </span>
            </div>
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2 flex items-start gap-2">
              <Cloud className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
              <span className="min-w-0">
                <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">
                  Word Frequency Filter
                </strong>{' '}
                — Punctuation strip, 43 stop words, top-10 ranked terms
              </span>
            </div>
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2 flex items-start gap-2">
              <Activity className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
              <span className="min-w-0">
                <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">
                  Live Phrase Matcher
                </strong>{' '}
                — <code className="font-mono">500ms</code> debounce +{' '}
                <code className="font-mono">-3</code> negative phrase rules
              </span>
            </div>
            <div className="min-w-0 break-words rounded border border-dashed border-amber-500/40 bg-amber-50/40 dark:bg-amber-950/15 px-3 py-2 flex items-start gap-2">
              <FileText className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <span className="min-w-0">
                <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">
                  Prototype Mocks
                </strong>{' '}
                — Sample CSV loader, static summary &amp; simulated contact
              </span>
            </div>
          </div>
        </div>

        {/* Arrow 2 */}
        <div className="flex items-center justify-center text-[#737373] dark:text-[#8E8E8E] py-1 lg:py-0">
          <ArrowDown className="h-4 w-4 lg:hidden" />
          <ArrowRight className="hidden lg:block h-4 w-4" />
        </div>

        {/* 3. Analytical State & Presentation Layer */}
        <div className="min-w-0 rounded-md border border-black/[0.08] dark:border-white/[0.08] bg-[#F8F8F7] dark:bg-[#141414] p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#171717] dark:text-[#F5F5F5]">
            <BarChart3 className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
            <span>Charts &amp; Analytical Views</span>
          </div>
          <div className="space-y-2 text-xs text-[#525252] dark:text-[#C4C4C4]">
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2">
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">Recharts</strong>{' '}
              — Donut <code className="font-mono">PieChart</code>, Category{' '}
              <code className="font-mono">BarChart</code> &amp; Cumulative{' '}
              <code className="font-mono">LineChart</code>
            </div>
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2">
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">
                Interactive Word Cloud
              </strong>{' '}
              — Frequency-proportional typography &amp; top-10 sidebar
            </div>
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2">
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">
                Result Cards &amp; Feed
              </strong>{' '}
              — Per-comment sentiment badges &amp; structured summary blocks
            </div>
          </div>
        </div>
      </div>

      {/* Scope Boundary Note */}
      <div className="rounded-md border border-dashed border-black/15 dark:border-white/15 bg-[#F8F8F7] dark:bg-[#141414] px-4 py-3 text-xs leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
        <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">
          Architecture Scope Note:
        </strong>{' '}
        All runtime state is ephemeral and browser-local. There is currently no backend API,
        database, trained transformer/ML model, or external LLM integration connected in the
        deployed repository.
      </div>
    </div>
  );
};

export default EConsultArchitectureDiagram;
