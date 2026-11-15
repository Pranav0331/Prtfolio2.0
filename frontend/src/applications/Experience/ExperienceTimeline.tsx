import React from 'react';
import { ExperienceCard } from './ExperienceCard';
import type { ExperienceItem } from '../../types/experience.types';

interface ExperienceTimelineProps {
  items: ExperienceItem[];
}

export const ExperienceTimeline: React.FC<ExperienceTimelineProps> = ({ items }) => {
  return (
    <div className="relative space-y-2">
      {items.map((item, index) => (
        <ExperienceCard
          key={item.id}
          item={item}
          isLast={index === items.length - 1}
        />
      ))}
    </div>
  );
};

