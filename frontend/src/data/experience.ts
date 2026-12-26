import type { ExperienceItem, ExperienceSummary } from '../types/experience.types';

/**
 * Verified Professional Experience Dataset (Reverse Chronological)
 * Internship certificates are served via ImageKit CDN (/Portfolio-v2/Intern)
 * and kept exclusive to the Experience application.
 */
export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'inamigos-foundation',
    role: 'Web Developer',
    company: 'InAmigos Foundation (IAF)',
    organization: 'InAmigos Foundation (IAF)',
    initialsFallback: 'IAF',
    employmentType: 'Part-time',
    period: 'August 2026',
    duration: '1 month',
    durationMonths: 1,
    location: 'India',
    workplaceType: 'Remote',
    status: 'Completed',
    description:
      'Worked on web development projects, gaining hands-on experience in frontend development, coding, debugging, and building responsive web applications.',
    skills: [
      'Web Development',
      'Frontend Development',
      'Debugging',
      'Responsive Web Design',
    ],
    certificate: {
      id: 'exp-cert-inamigos',
      title: 'Web Development Intern — Internship Certificate',
      issuer: 'InAmigos Foundation',
      documentType: 'PDF Certificate',
      date: '30 August 2026',
      isPdf: true,
      previewUrl:
        'https://ik.imagekit.io/pranav31/tr:pg-1,w-640,c-at_max,f-auto,q-auto/Portfolio-v2/Intern/InAmigos%20Certificate.pdf/ik-thumbnail.jpg',
      fullPreviewUrl:
        'https://ik.imagekit.io/pranav31/tr:pg-1,w-1600,c-at_max,f-auto,q-auto/Portfolio-v2/Intern/InAmigos%20Certificate.pdf/ik-thumbnail.jpg',
      originalPdfUrl:
        'https://ik.imagekit.io/pranav31/Portfolio-v2/Intern/InAmigos%20Certificate.pdf?updatedAt=1798293411818',
      alt: 'Certificate of Internship awarded to Pranav Mathur by InAmigos Foundation',
      width: null,
      height: null,
      privacyStatus: 'clear',
    },
  },
  {
    id: 'meraken-technologies',
    role: 'Software Engineer Intern',
    company: 'Meraken',
    organization: 'Meraken Technologies Pvt. Ltd.',
    initialsFallback: 'M',
    employmentType: 'Internship',
    period: 'June 2026 – July 2026',
    duration: '2 months (8 weeks)',
    durationMonths: 2,
    location: 'Noida, Uttar Pradesh, India',
    workplaceType: 'Remote',
    status: 'Completed',
    description:
      'Successfully completed an eight-week summer internship as a Software Engineer Intern at Meraken Technologies Pvt. Ltd., gaining hands-on exposure to software development and real-world engineering practices.',
    skills: ['Software Development', 'Software Engineering'],
    certificate: {
      id: 'exp-cert-meraken',
      title: 'Software Engineer Intern — Internship Completion Certificate',
      issuer: 'Meraken Technologies Pvt. Ltd.',
      documentType: 'PDF Certificate',
      date: '11 August 2026',
      isPdf: true,
      previewUrl:
        'https://ik.imagekit.io/pranav31/tr:pg-1,w-640,c-at_max,f-auto,q-auto/Portfolio-v2/Intern/Pranav_MTPL-SI26-PM482.pdf/ik-thumbnail.jpg',
      fullPreviewUrl:
        'https://ik.imagekit.io/pranav31/tr:pg-1,w-1600,c-at_max,f-auto,q-auto/Portfolio-v2/Intern/Pranav_MTPL-SI26-PM482.pdf/ik-thumbnail.jpg',
      alt: 'Internship Completion Certificate awarded to Pranav Mathur by Meraken Technologies Private Limited',
      width: null,
      height: null,
      privacyStatus: 'pending_privacy_review',
      privacyNote:
        'Certificate displays University ID (2400320230088). Direct original PDF link is withheld pending privacy review; upload a masked derivative if you wish to allow raw PDF downloads.',
    },
  },
];

export const EXPERIENCE_SUMMARY: ExperienceSummary = {
  totalExperiences: EXPERIENCE_DATA.length,
  combinedMonths: EXPERIENCE_DATA.reduce((sum, item) => sum + item.durationMonths, 0),
};
