export type ExperienceStatus = 'Completed' | 'Ongoing' | 'Upcoming';

export type EmploymentType =
  | 'Internship'
  | 'Full-Time'
  | 'Part-Time'
  | 'Contract'
  | 'Freelance';

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyLogo?: string;
  initialsFallback: string;
  employmentType: EmploymentType;
  duration: string;
  startDate: string;
  endDate: string;
  status: ExperienceStatus;
  location?: string;
  isRemote?: boolean;
  description?: string;
  responsibilities: string[];
  technologies: string[];
  isConfigured: boolean;
  highlights?: string[];
}

