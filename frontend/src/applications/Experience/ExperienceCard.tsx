import React from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Globe,
  CheckCircle2,
  Eye,
  FileText,
  ShieldAlert,
} from 'lucide-react';
import type { ExperienceItem } from '../../types/experience.types';
import { SmartImage } from '../../components/shared/SmartImage';
import type { CertificateDocument } from '../../components/shared/CertificateViewer';

interface ExperienceCardProps {
  item: ExperienceItem;
  isLast?: boolean;
  onOpenCertificate: (
    certificate: CertificateDocument,
    triggerEl: HTMLButtonElement | null
  ) => void;
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({
  item,
  isLast = false,
  onOpenCertificate,
}) => {
  return (
    <article className="relative flex gap-4 sm:gap-5">
      {/* Minimal Timeline Marker & Rail (hidden on very narrow screens to preserve space) */}
      <div className="hidden @[520px]:flex flex-col items-center shrink-0 pt-1">
        <div
          aria-hidden="true"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-black/[0.08] dark:border-[#383838] bg-white dark:bg-[#1C1C1E] text-xs font-semibold tracking-tight text-neutral-800 dark:text-[#F5F5F5] shadow-xs"
        >
          {item.initialsFallback}
        </div>
        {!isLast && (
          <div className="mt-2.5 w-px flex-1 bg-black/[0.08] dark:bg-[#2A2A2A] min-h-[36px]" />
        )}
      </div>

      {/* Experience Entry Card */}
      <div className={`min-w-0 flex-1 ${!isLast ? 'pb-5' : ''}`}>
        <div className="rounded-2xl border border-black/[0.08] dark:border-[#2A2A2A] bg-white dark:bg-[#1C1C1E] p-4 sm:p-5 space-y-4 shadow-xs">
          {/* Header: Role, Organization & Completion State */}
          <div className="flex flex-col gap-2.5 @[640px]:flex-row @[640px]:items-start @[640px]:justify-between border-b border-black/[0.06] dark:border-[#2A2A2A] pb-3.5">
            <div className="flex items-start gap-3 min-w-0">
              {/* Compact initials badge shown on narrow viewports */}
              <div
                aria-hidden="true"
                className="flex @[520px]:hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/[0.08] dark:border-[#383838] bg-neutral-50 dark:bg-[#242424] text-xs font-semibold text-neutral-800 dark:text-[#F5F5F5]"
              >
                {item.initialsFallback}
              </div>

              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base sm:text-lg font-semibold tracking-tight text-neutral-900 dark:text-[#F5F5F5]">
                    {item.role}
                  </h2>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{item.status}</span>
                  </span>
                </div>

                <p className="text-xs sm:text-sm font-medium text-neutral-700 dark:text-[#A1A1AA]">
                  {item.company === item.organization
                    ? item.organization
                    : `${item.company} · ${item.organization}`}{' '}
                  <span className="text-neutral-400 dark:text-[#8E8E93] font-normal">
                    · {item.employmentType}
                  </span>
                </p>
              </div>
            </div>

            {/* Period, Duration, Location & Remote Metadata */}
            <dl className="flex flex-wrap @[640px]:flex-col @[640px]:items-end gap-x-4 gap-y-1 text-xs text-neutral-600 dark:text-[#A1A1AA] shrink-0">
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-neutral-400 dark:text-[#8E8E93]" aria-hidden="true" />
                <dt className="sr-only">Period</dt>
                <dd className="font-medium text-neutral-800 dark:text-[#F5F5F5]">
                  {item.period}
                </dd>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 shrink-0 text-neutral-400 dark:text-[#8E8E93]" aria-hidden="true" />
                <dt className="sr-only">Duration</dt>
                <dd>{item.duration}</dd>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-neutral-400 dark:text-[#8E8E93]" aria-hidden="true" />
                <dt className="sr-only">Location</dt>
                <dd>{item.location}</dd>
                <span aria-hidden="true" className="text-neutral-400 dark:text-[#8E8E93]">·</span>
                <span className="inline-flex items-center gap-1 text-neutral-700 dark:text-[#F5F5F5]">
                  <Globe className="h-3 w-3 text-neutral-400 dark:text-[#8E8E93]" aria-hidden="true" />
                  {item.workplaceType}
                </span>
              </div>
            </dl>
          </div>

          {/* Verified Description */}
          <p className="text-xs sm:text-sm text-neutral-700 dark:text-[#A1A1AA] leading-relaxed">
            {item.description}
          </p>

          {/* Relevant Skills */}
          <div className="flex flex-wrap items-center gap-1.5" aria-label="Relevant skills">
            {item.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-black/[0.07] dark:border-[#383838] bg-neutral-100/80 dark:bg-[#242424] px-2.5 py-1 text-xs font-medium text-neutral-700 dark:text-[#F5F5F5]"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Compact Horizontal Internship Certificate Attachment */}
          <div className="pt-1">
            <button
              type="button"
              onClick={(e) => onOpenCertificate(item.certificate, e.currentTarget)}
              aria-label={`View ${item.certificate.title} from ${item.certificate.issuer}`}
              className="group w-full flex flex-col @[480px]:flex-row items-stretch rounded-xl border border-black/[0.08] dark:border-[#2A2A2A] bg-neutral-50/80 dark:bg-[#242424]/70 hover:bg-neutral-100/80 dark:hover:bg-[#242424] hover:border-black/[0.14] dark:hover:border-[#383838] overflow-hidden text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-[#0A84FF]"
            >
              {/* Uncropped Rasterized Certificate Thumbnail */}
              <div className="relative w-full @[480px]:w-44 shrink-0 bg-neutral-100 dark:bg-[#181818] p-2 border-b @[480px]:border-b-0 @[480px]:border-r border-black/[0.06] dark:border-[#2A2A2A]">
                <SmartImage
                  src={item.certificate.previewUrl}
                  alt={item.certificate.alt}
                  width={item.certificate.width}
                  height={item.certificate.height}
                  isPdfPreview={item.certificate.isPdf}
                  objectFit="contain"
                  className="aspect-[4/3] w-full rounded-md bg-white dark:bg-[#181818]"
                  imgClassName="group-hover:scale-[1.02] transition-transform duration-200 motion-reduce:transform-none"
                />
              </div>

              {/* Attachment Details */}
              <div className="flex flex-1 min-w-0 flex-col justify-between gap-2.5 p-3.5 sm:p-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-neutral-500 dark:text-[#8E8E93]">
                    <span className="inline-flex items-center gap-1">
                      <FileText className="h-3 w-3" aria-hidden="true" />
                      {item.certificate.documentType}
                    </span>
                    <span>·</span>
                    <span>{item.certificate.date}</span>
                  </div>

                  <h3 className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-[#F5F5F5] leading-snug">
                    {item.certificate.title}
                  </h3>

                  <p className="text-xs text-neutral-600 dark:text-[#A1A1AA]">
                    {item.certificate.issuer}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-[#0A84FF]">
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Certificate</span>
                  </span>

                  {item.certificate.privacyStatus === 'pending_privacy_review' && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-amber-600 dark:text-amber-400">
                      <ShieldAlert className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>Preview only</span>
                    </span>
                  )}
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
