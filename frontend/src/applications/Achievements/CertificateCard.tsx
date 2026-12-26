import React from 'react';
import { Calendar, Building2, Eye, FileText } from 'lucide-react';
import type { CertificateAsset } from '../../types/achievement.types';
import { SmartImage } from './SmartImage';

interface CertificateCardProps {
  certificate: CertificateAsset;
  onSelect: (certificate: CertificateAsset, triggerEl: HTMLButtonElement | null) => void;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({
  certificate,
  onSelect,
}) => {
  return (
    <article className="group flex flex-col rounded-2xl border border-black/[0.08] dark:border-[#2A2A2A] bg-white dark:bg-[#1C1C1E] overflow-hidden shadow-xs hover:border-black/[0.15] dark:hover:border-[#383838] transition-colors">
      <button
        type="button"
        onClick={(e) => onSelect(certificate, e.currentTarget)}
        aria-label={`View certificate: ${certificate.title}`}
        className="flex flex-1 flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 dark:focus-visible:ring-[#0A84FF]"
      >
        {/* Uncropped certificate preview inside neutral matte canvas */}
        <div className="relative w-full bg-neutral-100 dark:bg-[#181818] p-3 border-b border-black/[0.06] dark:border-[#2A2A2A]">
          <SmartImage
            src={certificate.previewUrl}
            alt={certificate.alt}
            width={certificate.width}
            height={certificate.height}
            isPdfPreview={certificate.isPdf}
            objectFit="contain"
            className="aspect-[4/3] w-full rounded-lg bg-neutral-100 dark:bg-[#181818]"
            imgClassName="group-hover:scale-[1.015] transition-transform duration-300 motion-reduce:transform-none"
          />

          {certificate.isPdf && (
            <span className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-md bg-black/70 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-xs">
              <FileText className="h-3 w-3" aria-hidden="true" />
              PDF
            </span>
          )}
        </div>

        {/* Verified Metadata */}
        <div className="flex flex-1 flex-col justify-between gap-3 p-4 sm:p-5 w-full">
          <div className="space-y-2">
            <h3 className="text-sm sm:text-base font-semibold tracking-tight text-neutral-900 dark:text-[#F5F5F5] leading-snug">
              {certificate.title}
            </h3>

            <dl className="space-y-1 text-xs text-neutral-600 dark:text-[#A1A1AA]">
              <div className="flex items-start gap-2">
                <Building2 className="h-3.5 w-3.5 shrink-0 mt-0.5 text-neutral-400 dark:text-[#8E8E93]" aria-hidden="true" />
                <dd className="leading-snug">{certificate.issuer}</dd>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-neutral-400 dark:text-[#8E8E93]" aria-hidden="true" />
                <dd>{certificate.date}</dd>
              </div>
            </dl>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-black/[0.06] dark:border-[#2A2A2A] text-xs font-medium text-blue-600 dark:text-[#0A84FF]">
            <span className="inline-flex items-center gap-1.5">
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Certificate</span>
            </span>
            {certificate.privacyStatus === 'pending_privacy_review' && (
              <span className="text-[11px] font-normal text-amber-600 dark:text-amber-400">
                Privacy review
              </span>
            )}
          </div>
        </div>
      </button>
    </article>
  );
};
