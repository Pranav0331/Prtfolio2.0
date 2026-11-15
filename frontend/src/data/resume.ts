import type { ResumeConfig } from '../types/resume.types';

/**
 * Centralized Resume Configuration
 *
 * Configurable source for Pranav Mathur's PDF resume in macOS Preview.
 * Place your verified PDF resume at `frontend/public/assets/resume/resume.pdf`.
 *
 * If the file is not yet added, the application renders a clean, professional
 * macOS Preview empty state instructing you where to drop your resume file.
 */
export const RESUME_CONFIG: ResumeConfig = {
  title: 'Pranav Mathur — Resume',
  fileUrl: '/assets/resume/resume.pdf',
  fileName: 'Pranav_Mathur_Resume.pdf',
  downloadFileName: 'Pranav_Mathur_Resume.pdf',
  lastUpdated: 'November 2026',
  sampleFileUrl: '/assets/resume/sample.pdf',
};

