import React from 'react';
import { AlertCircle } from 'lucide-react';
import type { Project, ProjectQuantitativeRisk, ProjectScreenshot } from '../../../types/project.types';
import type { EditorialAccentTokens } from './caseStudyTheme';
import { CaseStudyImageFrame } from './CaseStudyImageFrame';

interface CaseStudyQuantitativeRiskSectionProps {
  project: Project;
  risk: ProjectQuantitativeRisk;
  accent: EditorialAccentTokens;
  headline?: string;
  onExpandScreenshot?: (screenshot: ProjectScreenshot) => void;
}

export const CaseStudyQuantitativeRiskSection: React.FC<
  CaseStudyQuantitativeRiskSectionProps
> = ({
  project,
  risk,
  accent,
  headline,
  onExpandScreenshot,
}) => {
  return (
    <section
      id="risk-management"
      className="scroll-mt-16 border-t border-black/[0.08] dark:border-white/[0.08] py-14 sm:py-20 space-y-10"
    >
      <div className="max-w-3xl space-y-4">
        <div
          className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${accent.eyebrowText}`}
        >
          {risk.eyebrow || 'Quantitative Risk Management'}
        </div>
        <h2 className="text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#171717] dark:text-[#F5F5F5]">
          {headline || risk.headline || 'Parametric risk telemetry and concentration models.'}
        </h2>
        <p className="text-[16px] sm:text-[17px] leading-[1.72] text-[#525252] dark:text-[#B3B3B3]">
          {risk.summary}
        </p>
      </div>

      {/* Mathematical Formula Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {risk.metrics.map((metric) => (
          <div
            key={metric.id}
            className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FFFFFF] dark:bg-[#181818] p-5 sm:p-6 flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold text-[#171717] dark:text-[#F5F5F5]">
                  {metric.name}
                </h3>
                <span className="shrink-0 rounded-full border border-teal-600/25 bg-teal-500/10 px-2.5 py-0.5 text-[10px] font-medium text-teal-700 dark:text-teal-300">
                  {metric.implementationStatus}
                </span>
              </div>

              <div className="rounded border border-black/[0.06] dark:border-white/[0.06] bg-[#F8F8F7] dark:bg-[#121212] px-4 py-3 font-mono text-xs sm:text-sm text-[#171717] dark:text-[#F5F5F5] overflow-x-auto">
                {metric.numerator && metric.denominator ? (
                  <div className="inline-flex items-center gap-2 whitespace-nowrap">
                    {metric.prefix && <span>{metric.prefix}</span>}
                    <span className="inline-flex flex-col items-center text-center leading-tight">
                      <span className="border-b border-current px-1.5 pb-0.5">
                        {metric.numerator}
                      </span>
                      <span className="px-1.5 pt-0.5">{metric.denominator}</span>
                    </span>
                  </div>
                ) : (
                  <span>{metric.expression}</span>
                )}
              </div>

              {metric.variables && (
                <p className="text-[11px] font-mono leading-relaxed text-[#737373] dark:text-[#8E8E8E]">
                  {metric.variables}
                </p>
              )}
            </div>

            <p className="text-sm leading-relaxed text-[#525252] dark:text-[#B3B3B3]">
              {metric.explanation}
            </p>
          </div>
        ))}
      </div>

      {/* Actual Risk Analytics Screenshot */}
      {risk.screenshot && (
        <CaseStudyImageFrame
          project={project}
          src={risk.screenshot.src}
          thumbSrc={risk.screenshot.thumbSrc}
          alt={risk.screenshot.alt}
          caption={risk.screenshot.caption}
          width={risk.screenshot.width || 1600}
          height={risk.screenshot.height || 836}
          sizes="(max-width: 768px) 100vw, 1080px"
          eager={false}
          onExpand={onExpandScreenshot}
        />
      )}

      {/* Non-advisory / Model Assumption Disclaimer */}
      <div className="flex items-start gap-3 rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FFFFFF] dark:bg-[#181818] px-4 py-3.5 text-xs leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-teal-600 dark:text-teal-400" />
        <p>{risk.disclaimer}</p>
      </div>
    </section>
  );
};

export default CaseStudyQuantitativeRiskSection;
