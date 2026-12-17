import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FileText,
  X,
} from 'lucide-react';
import type { ProjectResearchPaper } from '../../../types/project.types';
import type { EditorialAccentTokens } from './caseStudyTheme';

interface CaseStudyResearchSectionProps {
  paper: ProjectResearchPaper;
  accent: EditorialAccentTokens;
  headline?: string;
}

/**
 * Displays research methodology, mathematical formulation, implementation mapping,
 * and an on-demand PDF document card that NEVER preloads or fetches the PDF until requested.
 */
export const CaseStudyResearchSection: React.FC<CaseStudyResearchSectionProps> = ({
  paper,
  accent,
  headline = 'Research foundations and architectural analysis.',
}) => {
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  useEffect(() => {
    if (!isViewerOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        setIsViewerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [isViewerOpen]);

  return (
    <section
      id="research"
      className="scroll-mt-16 border-t border-black/[0.08] dark:border-white/[0.08] py-14 sm:py-20 space-y-12"
    >
      {/* Header & Research Identity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${accent.eyebrowText}`}
            >
              Research Paper
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-800 dark:text-amber-300">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              <span>{paper.status}</span>
            </span>
          </div>

          <h2 className="text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#171717] dark:text-[#F5F5F5]">
            {headline}
          </h2>

          <div className="space-y-1.5 pt-1">
            <h3 className="text-base sm:text-lg font-semibold text-[#171717] dark:text-[#F5F5F5] leading-snug">
              {paper.title}
            </h3>
            <p className="text-sm text-[#525252] dark:text-[#A3A3A3]">
              {paper.authors.join(', ')}
              {paper.affiliation ? ` · ${paper.affiliation}` : ''}
            </p>
          </div>

          <p className="text-[15px] sm:text-[16px] leading-[1.72] text-[#525252] dark:text-[#B3B3B3]">
            {paper.abstract}
          </p>
        </div>

        {/* Clean On-Demand Document Preview Card (zero upfront PDF network fetch) */}
        <div className="lg:col-span-5 rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FFFFFF] dark:bg-[#181818] p-6 space-y-5">
          <div className="flex items-start gap-3.5">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-md border ${accent.heroBorder} ${accent.heroTint}`}
            >
              <FileText className={`h-5 w-5 ${accent.eyebrowText}`} />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
                Technical Manuscript (PDF)
              </div>
              <div className="text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] leading-snug">
                {paper.title}
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#737373] dark:text-[#8E8E8E] font-mono pt-0.5">
                <span>{paper.status}</span>
                {paper.pageCount && <span>· {paper.pageCount} pages</span>}
                {paper.pdfSizeLabel && <span>· {paper.pdfSizeLabel}</span>}
              </div>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#525252] dark:text-[#A3A3A3] border-t border-black/[0.06] dark:border-white/[0.06] pt-4">
            Loaded strictly on demand to preserve initial portfolio performance. Open the full
            manuscript in a native viewer or download the unmodified PDF.
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsViewerOpen(true)}
              className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${accent.buttonBg}`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Read Full Paper</span>
            </button>

            <a
              href={paper.pdfUrl}
              download={paper.downloadFileName}
              className="inline-flex items-center gap-2 rounded-md border border-black/15 dark:border-white/15 bg-transparent hover:bg-black/[0.04] dark:hover:bg-white/[0.06] px-4 py-2 text-xs font-medium text-[#171717] dark:text-[#F5F5F5] transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </div>

      {/* Problem Overview & Methodology */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 border-t border-black/[0.08] dark:border-white/[0.08] pt-10">
        <div className="lg:col-span-5 space-y-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
            Research Problem &amp; Objectives
          </div>
          <p className="text-[15px] leading-[1.7] text-[#525252] dark:text-[#B3B3B3]">
            {paper.problemOverview}
          </p>
          <ul className="space-y-2.5 pt-1">
            {paper.objectives.map((obj, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#171717] dark:text-[#E5E5E5]"
              >
                <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent.bulletDot}`} />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
            Proposed Architecture &amp; Methodology
          </div>
          <div className="space-y-3">
            {paper.methodology.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 border-t border-black/[0.06] dark:border-white/[0.06] pt-3 first:border-t-0 first:pt-0"
              >
                <span className="font-mono text-xs text-[#737373] dark:text-[#8E8E8E] pt-0.5">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="text-[15px] leading-[1.68] text-[#525252] dark:text-[#B3B3B3]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Key Mathematical Formulations */}
      {paper.equations && paper.equations.length > 0 && (
        <div className="space-y-5 border-t border-black/[0.08] dark:border-white/[0.08] pt-10">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
            Mathematical Framework Documented in Paper
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {paper.equations.map((eq) => (
              <div
                key={eq.label}
                className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FFFFFF] dark:bg-[#181818] p-5 space-y-3"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-[#171717] dark:text-[#E5E5E5]">
                  {eq.label}
                </div>
                <div className="rounded border border-black/[0.06] dark:border-white/[0.06] bg-[#F8F8F7] dark:bg-[#121212] px-4 py-3 font-mono text-sm text-[#171717] dark:text-[#F5F5F5] overflow-x-auto">
                  {eq.numerator && eq.denominator ? (
                    <div className="inline-flex items-center gap-2 whitespace-nowrap">
                      {eq.prefix && <span>{eq.prefix}</span>}
                      <span className="inline-flex flex-col items-center text-center leading-tight">
                        <span className="border-b border-current px-1.5 pb-0.5 text-xs sm:text-sm">
                          {eq.numerator}
                        </span>
                        <span className="px-1.5 pt-0.5 text-xs sm:text-sm">
                          {eq.denominator}
                        </span>
                      </span>
                    </div>
                  ) : (
                    <span>{eq.expression}</span>
                  )}
                </div>
                {eq.variables && (
                  <p className="text-xs font-mono text-[#737373] dark:text-[#8E8E8E]">
                    {eq.variables}
                  </p>
                )}
                <p className="text-xs sm:text-sm leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                  {eq.context}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Findings & Limitations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-black/[0.08] dark:border-white/[0.08] pt-10">
        <div className="space-y-3">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
            Documented Findings &amp; Architectural Benchmarks
          </div>
          <ul className="space-y-2.5">
            {paper.findings.map((finding, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#525252] dark:text-[#B3B3B3]"
              >
                <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent.bulletDot}`} />
                <span>{finding}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
            Limitations &amp; Future Research Scope
          </div>
          <ul className="space-y-2.5">
            {paper.limitations.map((lim, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#525252] dark:text-[#B3B3B3]"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                <span>{lim}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Research-to-Implementation Comparison Matrix */}
      <div className="space-y-4 border-t border-black/[0.08] dark:border-white/[0.08] pt-10">
        <div className="space-y-1">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
            Research-to-Implementation Connection
          </div>
          <p className="text-xs sm:text-sm text-[#525252] dark:text-[#A3A3A3]">
            Transparent separation between mechanisms implemented in the repository and theoretical or
            planned research directions.
          </p>
        </div>

        <div className="overflow-x-auto rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FFFFFF] dark:bg-[#181818]">
          <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-black/[0.08] dark:border-white/[0.08] bg-[#F8F8F7] dark:bg-[#141414] text-[11px] font-semibold uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
                <th className="px-4 py-3">Concept / Model</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Verified Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.06]">
              {paper.implementationMapping.map((row) => {
                const isImplemented = row.status === 'Implemented in Codebase';
                return (
                  <tr key={row.concept}>
                    <td className="px-4 py-3.5 font-medium text-[#171717] dark:text-[#F5F5F5] align-top">
                      {row.concept}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap align-top">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          isImplemented
                            ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                            : 'bg-amber-500/10 text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        {isImplemented ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <Clock className="h-3 w-3" />
                        )}
                        <span>{row.status}</span>
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-[#525252] dark:text-[#B3B3B3] leading-relaxed align-top">
                      {row.details}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* On-Demand PDF Viewer Modal (mounts iframe ONLY when user clicks Read Full Paper) */}
      {isViewerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Research Paper Viewer: ${paper.title}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsViewerOpen(false);
          }}
          className="fixed inset-0 z-[115] flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-xs"
        >
          <div className="flex h-[86vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-white/15 bg-[#181818] shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5 text-xs text-[#E5E5E5]">
              <div className="flex items-center gap-2 min-w-0">
                <FileText className="h-4 w-4 text-teal-400 shrink-0" />
                <span className="truncate font-medium">{paper.title}</span>
                <span className="hidden sm:inline-block rounded bg-amber-500/15 px-2 py-0.5 text-[10px] font-medium text-amber-300 shrink-0">
                  {paper.status}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={paper.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded border border-white/15 px-2.5 py-1 text-[11px] font-medium text-[#E5E5E5] hover:bg-white/10 transition-colors"
                >
                  <span>New Tab</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={paper.pdfUrl}
                  download={paper.downloadFileName}
                  className="inline-flex items-center gap-1 rounded bg-teal-500 px-2.5 py-1 text-[11px] font-medium text-[#071019] hover:bg-teal-400 transition-colors"
                >
                  <Download className="h-3 w-3" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsViewerOpen(false)}
                  aria-label="Close research paper viewer"
                  className="rounded p-1 text-[#A3A3A3] hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <iframe
              src={paper.pdfUrl}
              title={paper.title}
              className="flex-1 w-full bg-[#242424] border-0"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default CaseStudyResearchSection;
