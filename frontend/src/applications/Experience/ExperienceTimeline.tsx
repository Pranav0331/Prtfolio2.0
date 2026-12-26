import React from 'react';
import { ExperienceCard } from './ExperienceCard';
import type { ExperienceItem } from '../../types/experience.types';
import type { CertificateDocument } from '../../components/shared/CertificateViewer';

interface ExperienceTimelineProps {
  items: ExperienceItem[];
  onOpenCertificate: (
    certificate: CertificateDocument,
    triggerEl: HTMLButtonElement | null
  ) => void;
}

export const ExperienceTimeline: React.FC<ExperienceTimelineProps> = ({
  items,
  onOpenCertificate,
}) => {
  return (
    <div className="relative">
      {items.map((item, index) => (
        <ExperienceCard
          key={item.id}
          item={item}
          isLast={index === items.length - 1}
          onOpenCertificate={onOpenCertificate}
        />
      ))}
    </div>
  );
};
