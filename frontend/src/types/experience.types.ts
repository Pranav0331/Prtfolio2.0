export type ExperienceStatus = 'Completed';

export type EmploymentType = 'Part-time' | 'Internship';

export type WorkplaceType = 'Remote' | 'Hybrid' | 'On-site';

export interface ExperienceCertificate {
  id: string;
  title: string;
  issuer: string;
  documentType: 'PDF Certificate';
  date: string;
  isPdf: true;
  previewUrl: string;
  fullPreviewUrl: string;
  originalPdfUrl?: string;
  alt: string;
  width?: number | null;
  height?: number | null;
  privacyStatus: 'clear' | 'pending_privacy_review';
  privacyNote?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  organization: string;
  initialsFallback: string;
  employmentType: EmploymentType;
  period: string;
  duration: string;
  durationMonths: number;
  location: string;
  workplaceType: WorkplaceType;
  status: ExperienceStatus;
  description: string;
  skills: string[];
  certificate: ExperienceCertificate;
}

export interface ExperienceSummary {
  totalExperiences: number;
  combinedMonths: number;
}
