import React, { useState, useRef } from 'react';
import { EXPERIENCE_DATA, EXPERIENCE_SUMMARY } from '../../data/experience';
import { ExperienceTimeline } from './ExperienceTimeline';
import {
  CertificateViewer,
  type CertificateDocument,
} from '../../components/shared/CertificateViewer';

interface ExperienceAppProps {
  className?: string;
  isOpen?: boolean;
  onClose?: () => void;
  embedded?: boolean;
}

export const ExperienceApp: React.FC<ExperienceAppProps> = ({
  className = '',
}) => {
  const [activeCertificate, setActiveCertificate] =
    useState<CertificateDocument | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const handleOpenCertificate = (
    certificate: CertificateDocument,
    triggerEl: HTMLButtonElement | null
  ) => {
    lastTriggerRef.current = triggerEl;
    setActiveCertificate(certificate);
  };

  const handleCloseCertificate = () => {
    setActiveCertificate(null);
    const trigger = lastTriggerRef.current;
    if (trigger && trigger.isConnected) {
      window.requestAnimationFrame(() => trigger.focus());
    }
  };

  return (
    <div
      className={`relative flex h-full w-full flex-col bg-[#FBFBFD] dark:bg-[#121212] text-neutral-900 dark:text-[#F5F5F5] select-none overflow-hidden font-sans ${className}`}
    >
      {/* Compact macOS Header */}
      <header className="shrink-0 border-b border-black/[0.08] dark:border-[#2A2A2A] bg-white/95 dark:bg-[#181818] px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="mx-auto flex max-w-[920px] flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-semibold tracking-tight text-neutral-900 dark:text-[#F5F5F5]">
              Professional Experience
            </h1>
            <p className="mt-0.5 text-xs sm:text-sm text-neutral-600 dark:text-[#A1A1AA]">
              Hands-on experience in software engineering and web development.
            </p>
          </div>

          <p className="text-xs font-medium text-neutral-500 dark:text-[#8E8E93] shrink-0">
            {EXPERIENCE_SUMMARY.totalExperiences} Professional Experiences ·{' '}
            {EXPERIENCE_SUMMARY.combinedMonths} Months of Combined Experience
          </p>
        </div>
      </header>

      {/* Single Primary Scroll Container */}
      <div
        className={`@container flex-1 min-h-0 overflow-x-hidden px-4 py-5 sm:px-6 sm:py-6 ${
          activeCertificate ? 'overflow-hidden' : 'overflow-y-auto'
        }`}
      >
        <main className="mx-auto w-full max-w-[920px] pb-4">
          <ExperienceTimeline
            items={EXPERIENCE_DATA}
            onOpenCertificate={handleOpenCertificate}
          />
        </main>
      </div>

      {/* Shared In-App Certificate Viewer */}
      {activeCertificate && (
        <CertificateViewer
          certificate={activeCertificate}
          onClose={handleCloseCertificate}
        />
      )}
    </div>
  );
};

export default ExperienceApp;
