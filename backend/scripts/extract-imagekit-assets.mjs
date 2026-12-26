import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '../..');
const BACKEND_ENV_PATH = path.resolve(REPO_ROOT, 'backend/.env');
const OUTPUT_JSON_PATH = path.resolve(REPO_ROOT, 'achievements-assets.json');
const OUTPUT_FRONTEND_TS_PATH = path.resolve(
  REPO_ROOT,
  'frontend/src/data/achievements.ts'
);

// Load backend/.env safely using Node's native loader without exposing secrets
if (fs.existsSync(BACKEND_ENV_PATH)) {
  process.loadEnvFile(BACKEND_ENV_PATH);
}

const PRIVATE_KEY = process.env.IMAGEKIT_PRIVATE_KEY?.trim();
const URL_ENDPOINT = (
  process.env.IMAGEKIT_URL_ENDPOINT?.trim() || 'https://ik.imagekit.io/pranav31'
).replace(/\/+$/, '');
const PRIMARY_MEDIA_ROOT = '/Portfolio-v2';

if (!PRIVATE_KEY) {
  console.error('Error: IMAGEKIT_PRIVATE_KEY is missing in backend/.env');
  process.exit(1);
}

const AUTH_HEADER = `Basic ${Buffer.from(`${PRIVATE_KEY}:`).toString('base64')}`;

const PHOTO_TIER_RANK = {
  team_photograph: 1,
  award_photograph: 2,
  project_demonstration_photograph: 3,
  event_photograph: 4,
  casual_memory_photograph: 5,
};

const PHOTO_TYPE_LABELS = {
  team_photograph: 'Team',
  award_photograph: 'Award',
  project_demonstration_photograph: 'Project Demo',
  event_photograph: 'Event',
  casual_memory_photograph: 'Memory',
};

/**
 * Visually verified metadata for Hackathon Events inside /Portfolio-v2/Achievements.
 * New event folders added later are discovered automatically with sensible fallback metadata.
 */
const HACKATHON_EVENTS_META = {
  'Cognitive Chaos': {
    id: 'cognitive-chaos',
    title: 'Cognitive Chaos Hackathon 2026',
    shortTitle: 'Cognitive Chaos',
    featured: true,
    date: '25 July 2026',
    sortDate: '2026-07-25',
    location: 'Microsoft Office, Noida',
    organizer: 'HackBriven (Supported by Microsoft Azure Developer Community)',
    statusLabel: 'Second Prize — Open Innovation Track',
    summary:
      'Secured Second Prize in the Open Innovation Track at the 8-hour hackathon held at Microsoft Office, Sovereign Noida.',
    displayOrder: 1,
  },
  'Grand Hack IPC': {
    id: 'grand-hack-ipec',
    title: 'Grand Hack IPEC',
    shortTitle: 'Grand Hack IPEC',
    featured: false,
    date: '26–27 September',
    sortDate: '2026-09-26',
    location: 'Inderprastha Engineering College, Ghaziabad',
    organizer: 'IPEC Ghaziabad (with IIC, IPEC-TBI & Neighshop Global)',
    teamName: 'ByteFusion',
    statusLabel: 'Participant — 24-Hour Offline Hackathon',
    summary:
      'Built Verifi with Team ByteFusion during the 24-hour offline Grand Hack IPEC hackathon at Inderprastha Engineering College, Ghaziabad.',
    displayOrder: 2,
  },
  DronePratibimb: {
    id: 'drone-pratibimb',
    title: 'Dron-Pratibimb 4.0 Hackathon',
    shortTitle: 'Dron-Pratibimb 4.0',
    featured: false,
    date: '22 April 2026',
    sortDate: '2026-04-22',
    location: 'Dronacharya Group of Institutions, Greater Noida',
    organizer: 'Dronacharya Group of Institutions (with Genesis & IIC)',
    teamName: 'DRON OVERFLOW',
    statusLabel: 'Participant — National Level Hybrid Hackathon',
    summary:
      'Competed with Team DRON OVERFLOW at the Dron-Pratibimb 4.0 National Level Hybrid Hackathon in Greater Noida.',
    displayOrder: 3,
  },
  SIH: {
    id: 'sih',
    title: 'Smart India Hackathon (Internal) 2025',
    shortTitle: 'SIH Internal 2025',
    featured: false,
    date: '25–26 September 2025',
    sortDate: '2025-09-25',
    location: 'ABES Engineering College, Ghaziabad',
    organizer: 'Institutions Innovation Council (IIC-ABESEC), Dept. of ECE, ABES Engineering College',
    teamName: 'GENESIS_abesec',
    statusLabel: 'Shortlisted — College Internal Stage',
    summary:
      'Shortlisted at the Smart India Hackathon (Internal) 2025 hosted by IIC-ABESEC at ABES Engineering College.',
    displayOrder: 4,
  },
};

/**
 * Visually verified metadata overrides keyed by canonical /Portfolio-v2/... filePath.
 */
const VERIFIED_FILE_META = {
  // ===== WORKSHOPS & TRAINING (5) =====
  '/Portfolio-v2/Workshops/GDG ASI WEBINAR.pdf': {
    id: 'ws-asi-one',
    category: 'workshops',
    title: 'Build With ASI:one — ASI:One Workshop',
    assetType: 'workshop_certificate',
    issuer: 'Fetch.ai (Innovation Lab / ASI:one)',
    date: '19 December 2026',
    sortDate: '2026-12-19',
    alt: 'Fetch.ai Build With ASI:one Certificate of Completion awarded to Pranav Mathur for completing the ASI:One Workshop at ABES Engineering College',
  },
  '/Portfolio-v2/Workshops/_Microsoft Al Lab(American center).jpg': {
    id: 'ws-ms-ai-lab',
    category: 'workshops',
    title: 'Microsoft AI Lab: From Generative AI to Agentic AI',
    assetType: 'workshop_certificate',
    issuer: 'American Center New Delhi & Microsoft Fabric User Group: Uttar Pradesh Power BI Club',
    date: '18 September 2026',
    sortDate: '2026-09-18',
    alt: 'Certificate of Participation awarded to Pranav Mathur for Microsoft AI Lab: From Generative AI to Agentic AI workshop',
  },
  '/Portfolio-v2/Workshops/AI Workshop (Paytm).png': {
    id: 'ws-agent-arena',
    category: 'workshops',
    title: 'AI Agent Arena — AI Workshop',
    assetType: 'workshop_certificate',
    issuer: 'HackBriven, Notion & Paytm AI',
    date: '30 August 2026',
    sortDate: '2026-08-30',
    alt: 'Certificate of Completion awarded to Pranav Mathur for completing the AI workshop at AI Agent Arena',
  },
  '/Portfolio-v2/Workshops/PowerBI.pdf': {
    id: 'ws-powerbi-25',
    category: 'workshops',
    title: 'One Day Workshop on RealTime Dashboards with PowerBI & Power Automate',
    assetType: 'workshop_certificate',
    issuer: 'CETPA (held at ABES Engineering College, Ghaziabad)',
    date: '11 November 2025',
    sortDate: '2025-11-11',
    alt: 'CETPA Certificate of Participation for One Day Workshop on RealTime Dashboards with PowerBI & Power Automate',
  },
  '/Portfolio-v2/Workshops/circuit craft.pdf': {
    id: 'ws-circuitcraft-24',
    category: 'workshops',
    title: "Certificate of Participation — Workshop of CircuitCraft'24",
    assetType: 'workshop_certificate',
    issuer: 'Department of ELCE & EN, ABES Engineering College, Ghaziabad (Vibhav & Orbits)',
    date: '9 November 2024',
    sortDate: '2024-11-09',
    alt: "Certificate of Participation awarded to Pranav Mathur for the Workshop of CircuitCraft'24 at ABES Engineering College",
  },

  // ===== COURSES & CERTIFICATIONS (10) =====
  '/Portfolio-v2/Courses/HCL AWS Cloud Practitioner Essentials_FSP.pdf': {
    id: 'course-hcl-aws',
    category: 'courses',
    title: 'AWS Cloud Practitioner Essentials — Gold Certificate',
    assetType: 'course_certificate',
    issuer: 'FutureSkills Prime (MeitY & NASSCOM IT-ITeS SSC)',
    date: '27 October 2026',
    sortDate: '2026-10-27',
    alt: 'FutureSkills Prime Gold Certificate awarded to Pranav Mathur for AWS Cloud Practitioner Essentials_FSP',
  },
  '/Portfolio-v2/Courses/MicroSoft Intersecon of AI and Environmental Sustainability.pdf': {
    id: 'course-ms-sustainability',
    category: 'courses',
    title: 'Intersection of AI and Environmental Sustainability',
    assetType: 'course_certificate',
    issuer: 'EY and Microsoft',
    date: '23 October 2026',
    sortDate: '2026-10-23',
    alt: 'EY and Microsoft Certificate of Completion awarded to Pranav Mathur for Intersection of AI and Environmental Sustainability',
  },
  '/Portfolio-v2/Courses/HCL Exploratory Data Analysis.pdf': {
    id: 'course-hcl-eda-completion',
    category: 'courses',
    title: 'Exploratory Data Analysis — Certificate of Completion',
    assetType: 'course_certificate',
    issuer: 'FutureSkills Prime · NASSCOM IT-ITeS SSC',
    date: '16 October 2026',
    sortDate: '2026-10-16',
    alt: 'FutureSkills Prime Certificate of Completion awarded to Pranav Mathur for Exploratory Data Analysis',
  },
  '/Portfolio-v2/Courses/HCL Exploratory Data Analysis -Marks.pdf': {
    id: 'course-hcl-eda-bronze',
    category: 'courses',
    title: 'Exploratory Data Analysis — Bronze Assessment Certificate',
    assetType: 'course_certificate',
    issuer: 'FutureSkills Prime (MeitY & NASSCOM IT-ITeS SSC)',
    date: '16 October 2026',
    sortDate: '2026-10-16',
    alt: 'FutureSkills Prime Bronze Assessment Certificate awarded to Pranav Mathur for Exploratory Data Analysis',
  },
  '/Portfolio-v2/Courses/Oracle Agentic AI Certified Foundations Associate.pdf': {
    id: 'course-oracle-agentic-ai',
    category: 'courses',
    title: 'Oracle Certified Foundations Associate — Agentic AI',
    assetType: 'course_certificate',
    issuer: 'Oracle University (Oracle Corporation)',
    date: '11 October 2026',
    sortDate: '2026-10-11',
    alt: 'Oracle University Certificate of Recognition for Agentic AI Certified Foundations Associate awarded to Pranav Mathur',
  },
  '/Portfolio-v2/Courses/DSA certificate.pdf': {
    id: 'course-dsa',
    category: 'courses',
    title: 'Basics of Data Structures and Algorithms',
    assetType: 'course_certificate',
    issuer: 'Simplilearn | SkillUP',
    date: '5 February 2026',
    sortDate: '2026-02-05',
    alt: 'Simplilearn SkillUP Certificate of Completion for Basics of Data Structures and Algorithms',
  },
  '/Portfolio-v2/Courses/Python For Data Analysis.pdf': {
    id: 'course-python-da',
    category: 'courses',
    title: 'Python for Data Analysis',
    assetType: 'course_certificate',
    issuer: 'Simplilearn | SkillUP',
    date: '1 February 2026',
    sortDate: '2026-02-01',
    alt: 'Simplilearn SkillUP Certificate of Completion for Python for Data Analysis',
  },
  '/Portfolio-v2/Courses/sql_basic certificate.pdf': {
    id: 'course-sql-basic',
    category: 'courses',
    title: 'SQL (Basic) — Certificate of Accomplishment',
    assetType: 'course_certificate',
    issuer: 'HackerRank',
    date: '22 December 2025',
    sortDate: '2025-12-22',
    alt: 'HackerRank Certificate of Accomplishment for SQL (Basic) skill certification',
    reviewNotes: 'Original PDF is 7.68 MB; preview renders rasterized page-1 ik-thumbnail.jpg and loads PDF only on user click.',
  },
  '/Portfolio-v2/certificate/C Programing Certificete.jpeg': {
    id: 'course-c-programming',
    category: 'courses',
    title: 'C-Programming Course Certificate',
    assetType: 'course_certificate',
    issuer: 'IICL (IICL Educational & Welfare Society), Lucknow',
    date: '9 September 2024',
    sortDate: '2024-09-09',
    alt: 'IICL Certificate of Course Completion for C-Programming awarded to Pranav Mathur',
    privacyStatus: 'pending_privacy_review',
    privacyNote:
      'Contains enrollment number, serial number, father name, and ID photo; upload a privacy-masked derivative before final public deployment.',
  },
  '/Portfolio-v2/Courses/MicroSoft AI Skill Passport.pdf': {
    id: 'course-ms-ai-passport',
    category: 'courses',
    title: 'AI Skills Passport',
    assetType: 'course_certificate',
    issuer: 'EY and Microsoft',
    date: 'Date not printed',
    sortDate: null,
    alt: 'EY and Microsoft Certificate of Completion for AI Skills Passport awarded to Pranav Mathur',
  },

  // ===== HACKATHON ASSETS: Cognitive Chaos =====
  '/Portfolio-v2/Achievements/Cognitive Chaos/WhatsApp Image 2026-08-01 at 12.59.35 AM.jpeg': {
    id: 'cc-01',
    title: 'Team with 2nd Position Trophy & Certificates',
    photoType: 'team_photograph',
    isRecommendedCover: true,
    alt: 'Pranav Mathur and teammates sitting with the Cognitive Chaos 2nd Position trophy, laptop, and certificates',
  },
  '/Portfolio-v2/Achievements/Cognitive Chaos/WhatsApp Image 2026-08-01 at 12.59.36 AM.jpeg': {
    id: 'cc-02',
    title: 'Award Ceremony Group Photo with Trophy & Certificates',
    photoType: 'award_photograph',
    alt: 'Award ceremony group photograph holding Cognitive Chaos Hackathon certificates and 2nd Position trophy',
  },
  '/Portfolio-v2/Achievements/Cognitive Chaos/WhatsApp Image 2026-08-01 at 1.58.42 AM.jpeg': {
    id: 'cc-03',
    title: 'Project Workspace & 2nd Position Trophy',
    photoType: 'award_photograph',
    alt: 'Laptop displaying project code alongside the Cognitive Chaos 2nd Position trophy and Azure badge',
  },
  '/Portfolio-v2/Achievements/Cognitive Chaos/WhatsApp Image 2026-08-01 at 1.07.27 AM (3).jpeg': {
    id: 'cc-04',
    title: '2nd Position Trophy, Certificate & Event Swag',
    photoType: 'award_photograph',
    alt: 'Cognitive Chaos 2nd Position trophy arranged with certificate of appreciation, stickers, and t-shirts',
  },
  '/Portfolio-v2/Achievements/Cognitive Chaos/WhatsApp Image 2026-08-01 at 12.59.32 AM.jpeg': {
    id: 'cc-05',
    title: 'Live Project Demonstration to Judges',
    photoType: 'project_demonstration_photograph',
    alt: 'Pranav Mathur demonstrating the hackathon project on laptop to evaluators in a conference room',
  },
  '/Portfolio-v2/Achievements/Cognitive Chaos/WhatsApp Image 2026-08-01 at 12.59.33 AM.jpeg': {
    id: 'cc-06',
    title: 'Team Pitch Presentation on Display Monitor',
    photoType: 'project_demonstration_photograph',
    alt: 'Team pitching their project architecture on a conference monitor during Cognitive Chaos Hackathon',
  },
  '/Portfolio-v2/Achievements/Cognitive Chaos/WhatsApp Image 2026-08-01 at 12.59.32 AM (1).jpeg': {
    id: 'cc-07',
    title: 'Team Pitch Presentation (Alternate Angle)',
    photoType: 'project_demonstration_photograph',
    alt: 'Alternate angle of the team presenting their project in the Microsoft conference room',
  },
  '/Portfolio-v2/Achievements/Cognitive Chaos/WhatsApp Image 2026-08-01 at 12.59.34 AM (1).jpeg': {
    id: 'cc-08',
    title: 'At Cognitive Chaos Event Banner',
    photoType: 'event_photograph',
    alt: 'Pranav Mathur standing beside the Cognitive Chaos Hackathon event standee banner',
  },
  '/Portfolio-v2/Achievements/Cognitive Chaos/WhatsApp Image 2026-08-01 at 12.59.35 AM (1).jpeg': {
    id: 'cc-09',
    title: 'Development Sprint at Venue',
    photoType: 'event_photograph',
    alt: 'Pranav Mathur coding on his MacBook during the Cognitive Chaos Hackathon sprint',
  },
  '/Portfolio-v2/Achievements/Cognitive Chaos/WhatsApp Image 2026-08-01 at 12.59.35 AM (2).jpeg': {
    id: 'cc-10',
    title: 'Hackathon Floor & Participants',
    photoType: 'event_photograph',
    alt: 'Participants collaborating on laptops inside the Cognitive Chaos Hackathon venue',
  },
  '/Portfolio-v2/Achievements/Cognitive Chaos/WhatsApp Image 2026-08-01 at 12.59.34 AM (2).jpeg': {
    id: 'cc-11',
    title: 'Participant Wristband & Visitor Pass',
    photoType: 'casual_memory_photograph',
    alt: 'Cognitive Chaos participant wristband and Microsoft Visitor pass badge',
    privacyStatus: 'pending_privacy_review',
    privacyNote: 'Shows temporary Microsoft visitor badge number ("Visitor 142"). Low privacy risk.',
  },
  '/Portfolio-v2/Achievements/Cognitive Chaos/WhatsApp Image 2026-08-01 at 12.59.34 AM.jpeg': {
    id: 'cc-12',
    title: 'Event Moments Collage',
    photoType: 'casual_memory_photograph',
    alt: 'Four-panel collage showing Microsoft Noida office, Cognitive Chaos standee, laptop, and refreshments',
  },
  '/Portfolio-v2/Achievements/Cognitive Chaos/WhatsApp Image 2026-08-01 at 12.59.33 AM (1).jpeg': {
    id: 'cc-13',
    title: 'Venue Mirror Selfie with Event Pass',
    photoType: 'casual_memory_photograph',
    alt: 'Selfie wearing the Microsoft visitor lanyard during the hackathon',
  },
  '/Portfolio-v2/Achievements/Cognitive Chaos/WhatsApp Image 2026-08-01 at 1.07.27 AM (2).jpeg': {
    id: 'cc-cert-01',
    isCertificate: true,
    certificateType: 'achievement_certificate',
    title: 'Certificate of Appreciation — Second Prize (Open Innovation Track)',
    issuer: 'HackBriven (Supported by Microsoft Azure Developer Community, Enter Pro, Convex)',
    date: '25 July 2026',
    alt: 'Certificate of Appreciation presented to Pranav for securing Second Prize in the Open Innovation Track at Cognitive Chaos Hackathon 2026',
  },

  // ===== HACKATHON ASSETS: Dron-Pratibimb 4.0 =====
  '/Portfolio-v2/Achievements/DronePratibimb/WhatsApp Image 2026-07-31 at 1.06.52 PM (2).jpeg': {
    id: 'dp-01',
    title: 'Team at Dronacharya Group of Institutions',
    photoType: 'team_photograph',
    isRecommendedCover: true,
    alt: 'Pranav Mathur and teammates holding certificates outside Dronacharya Group of Institutions during Dron-Pratibimb 4.0',
  },
  '/Portfolio-v2/Achievements/DronePratibimb/WhatsApp Image 2026-07-31 at 1.06.57 PM.jpeg': {
    id: 'dp-02',
    title: 'Hackathon Laptops & Presentation Deck',
    photoType: 'project_demonstration_photograph',
    alt: 'Dual laptop setup showing code editor and project slide deck during Dron-Pratibimb 4.0',
  },
  '/Portfolio-v2/Achievements/DronePratibimb/WhatsApp Image 2026-07-31 at 1.06.52 PM.jpeg': {
    id: 'dp-03',
    title: 'Standing Beside Dron-Pratibimb 4.0 Banner',
    photoType: 'event_photograph',
    alt: 'Pranav Mathur standing beside the Dron-Pratibimb 4.0 National Level Hybrid Hackathon banner',
  },
  '/Portfolio-v2/Achievements/DronePratibimb/WhatsApp Image 2026-07-31 at 1.06.52 PM (1).jpeg': {
    id: 'dp-04',
    title: 'Holding Participation Certificate on Campus',
    photoType: 'event_photograph',
    alt: 'Pranav Mathur holding the Dron-Pratibimb 4.0 participation certificate in campus colonnade',
  },
  '/Portfolio-v2/Achievements/DronePratibimb/WhatsApp Image 2026-07-31 at 1.06.55 PM (1).jpeg': {
    id: 'dp-05',
    title: 'Team DRON OVERFLOW Participant Badges',
    photoType: 'casual_memory_photograph',
    alt: 'Dron-Pratibimb 4.0 participant ID cards for Team DRON OVERFLOW',
    privacyStatus: 'pending_privacy_review',
    privacyNote: 'Displays third-party teammate names on participant badges; confirm visibility or blur names before public deployment.',
  },
  '/Portfolio-v2/Achievements/DronePratibimb/WhatsApp Image 2026-07-31 at 1.06.55 PM.jpeg': {
    id: 'dp-06',
    title: 'Hackathon Meal Break Memory',
    photoType: 'casual_memory_photograph',
    alt: 'Meal break memory captured during the Dron-Pratibimb hackathon',
  },
  '/Portfolio-v2/Achievements/DronePratibimb/WhatsApp Image 2026-08-01 at 1.07.27 AM (1).jpeg': {
    id: 'dp-cert-01',
    isCertificate: true,
    certificateType: 'participation_certificate',
    title: 'Certificate of Participation — Dron-Pratibimb 4.0 Hackathon',
    issuer: 'Dronacharya Group of Institutions, Greater Noida (with Genesis & IIC)',
    date: '22 April 2026',
    alt: 'Certificate of Participation awarded to Pranav Mathur for Dron-Pratibimb 4.0 Hackathon on 22 April 2026',
  },

  // ===== HACKATHON ASSETS: SIH Internal 2025 =====
  '/Portfolio-v2/Achievements/SIH/IMG-20251111-WA0044.jpg.jpeg': {
    id: 'sih-01',
    title: 'Team GENESIS_abesec with SIH Certificates & Prototype',
    photoType: 'team_photograph',
    isRecommendedCover: true,
    alt: 'Team GENESIS_abesec holding Smart India Hackathon Internal 2025 certificates behind their project laptop',
  },
  '/Portfolio-v2/Achievements/SIH/Screenshot 2026-08-01 at 7.48.13 PM.png': {
    id: 'sih-02',
    title: 'Internal Smart India Hackathon 2025 Event Banner',
    photoType: 'event_photograph',
    alt: 'Standee banner for Internal Smart India Hackathon 2025 (25–26 Sept., 2025) hosted at ABES Engineering College',
  },
  '/Portfolio-v2/Achievements/SIH/SIH certificate.pdf': {
    id: 'sih-cert-01',
    isCertificate: true,
    certificateType: 'achievement_certificate',
    title: 'Certificate of Appreciation — Smart India Hackathon (Internal) 2025',
    issuer: 'Institutions Innovation Council (IIC-ABESEC), Dept. of ECE, ABES Engineering College',
    date: '25–26 September 2025',
    alt: 'Certificate of Appreciation presented to Pranav Mathur (Team GENESIS_abesec) for being shortlisted in Smart India Hackathon (Internal) 2025',
  },

  // ===== HACKATHON ASSETS: Grand Hack IPEC =====
  '/Portfolio-v2/Achievements/Grand Hack IPC/Photos/1790569930832.jpg': {
    id: 'gh-01',
    title: 'Team ByteFusion Holding Grand Hack IPEC Certificates',
    photoType: 'team_photograph',
    isRecommendedCover: true,
    alt: 'Team ByteFusion holding Grand Hack IPEC certificates on the Inderprastha Engineering College campus lawn',
  },
  '/Portfolio-v2/Achievements/Grand Hack IPC/Photos/1790569930800.jpg': {
    id: 'gh-02',
    title: 'Team Coding Session at Grand Hack IPEC',
    photoType: 'team_photograph',
    alt: 'Pranav Mathur and teammates working side-by-side on laptops during Grand Hack IPEC',
  },
  '/Portfolio-v2/Achievements/Grand Hack IPC/Photos/1790569930892.jpg': {
    id: 'gh-03',
    title: 'Verifi Project Setup & Team ByteFusion Passes',
    photoType: 'project_demonstration_photograph',
    alt: 'Laptops displaying Grand Hack IPEC Verifi presentation slides, code editor, and Team ByteFusion passes',
  },
  '/Portfolio-v2/Achievements/Grand Hack IPC/Photos/1790569930878.jpg': {
    id: 'gh-04',
    title: 'Hackathon Lab & Development Sprint',
    photoType: 'event_photograph',
    alt: 'Participants coding across rows of workstations inside the Grand Hack IPEC lab',
  },
  '/Portfolio-v2/Achievements/Grand Hack IPC/Photos/1790569930984.jpg': {
    id: 'gh-05',
    title: 'Grand Hack IPEC 24-Hour Schedule Poster',
    photoType: 'event_photograph',
    alt: 'Official Grand Hack IPEC 26–27 September event timeline poster at Inderprastha Engineering College',
  },
  '/Portfolio-v2/Achievements/Grand Hack IPC/Photos/1790569930818.jpg': {
    id: 'gh-06',
    title: 'Team ByteFusion Participant Badges',
    photoType: 'casual_memory_photograph',
    alt: 'Three Grand Hack IPEC participant passes for Team ByteFusion inside the hackathon hall',
    privacyStatus: 'pending_privacy_review',
    privacyNote: 'Displays teammates first names (Tajalli, Tanushree, Pranav) on event passes; confirm consent or blur before public deployment.',
  },
  '/Portfolio-v2/Achievements/Grand Hack IPC/Certificates/1790569930843.jpg': {
    id: 'gh-cert-01',
    isCertificate: true,
    certificateType: 'participation_certificate',
    title: 'Certificate of Participation — Grand Hack IPEC',
    issuer: 'Inderprastha Engineering College (IPEC), Ghaziabad',
    date: '26–27 September',
    alt: 'Certificate of Participation awarded to Pranav Mathur for participating in Grand Hack IPEC 24-hour offline hackathon',
  },
};

async function fetchImageKitPage(folderPath, skip = 0, limit = 100) {
  const url = new URL('https://api.imagekit.io/v1/files');
  url.searchParams.set('path', folderPath);
  url.searchParams.set('type', 'all');
  url.searchParams.set('limit', String(limit));
  url.searchParams.set('skip', String(skip));

  const res = await fetch(url, {
    method: 'GET',
    headers: { Authorization: AUTH_HEADER, Accept: 'application/json' },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`ImageKit API HTTP ${res.status} on "${folderPath}": ${text}`);
  }
  return res.json();
}

async function listFolderAllPages(folderPath) {
  const items = [];
  const limit = 100;
  let skip = 0;

  while (true) {
    const batch = await fetchImageKitPage(folderPath, skip, limit);
    if (!Array.isArray(batch) || batch.length === 0) break;
    items.push(...batch);
    if (batch.length < limit) break;
    skip += limit;
  }
  return items;
}

async function discoverRecursively(rootFolder = '/') {
  const visited = new Set();
  const queue = [rootFolder];
  const folders = [];
  const files = [];

  while (queue.length > 0) {
    const current = queue.shift();
    if (visited.has(current)) continue;
    visited.add(current);
    folders.push(current);

    const entries = await listFolderAllPages(current);
    for (const entry of entries) {
      if (entry.type === 'folder') {
        const nextPath =
          entry.folderPath || (current === '/' ? `/${entry.name}` : `${current}/${entry.name}`);
        if (!visited.has(nextPath)) queue.push(nextPath);
      } else {
        files.push(entry);
      }
    }
  }

  return { folders: folders.sort(), files };
}

function encodeImageKitPath(filePath) {
  return filePath
    .split('/')
    .map((seg, idx) => (idx === 0 ? '' : encodeURIComponent(seg)))
    .join('/');
}

function buildTransformedUrl(filePath, transformation, isPdf) {
  const encodedPath = encodeImageKitPath(filePath);
  if (isPdf) {
    return `${URL_ENDPOINT}/tr:pg-1,${transformation}${encodedPath}/ik-thumbnail.jpg`;
  }
  return `${URL_ENDPOINT}/tr:${transformation}${encodedPath}`;
}

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function cleanDisplayTitle(fileName) {
  return fileName
    .replace(/\.[a-z0-9]+$/i, '')
    .replace(/^_+/, '')
    .replace(/[_-]+/g, ' ')
    .trim();
}

function isLegacySampleOrRootFile(filePath) {
  return filePath === '/default-image.jpg' || filePath === '/sample-video.mp4';
}

function classifyCanonicalPath(filePath) {
  const meta = VERIFIED_FILE_META[filePath] || {};
  const parts = filePath.split('/').filter(Boolean); // ['Portfolio-v2', ...]
  const section = parts[1];

  if (section === 'Intern') {
    return { kind: 'excluded_internship', meta };
  }
  if (section === 'Competitive-Programming' || filePath.toLowerCase().includes('codechef')) {
    return { kind: 'excluded_competitive_programming', meta };
  }
  if (section === 'Workshops') {
    return { kind: 'workshop', meta };
  }
  if (section === 'Courses' || meta.category === 'courses') {
    return { kind: 'course', meta };
  }
  if (section === 'Achievements') {
    const eventFolder = parts[2];
    const isCert =
      Boolean(meta.isCertificate) ||
      parts[3] === 'Certificates' ||
      filePath.toLowerCase().includes('certificate');
    return { kind: isCert ? 'hackathon_certificate' : 'hackathon_photo', eventFolder, meta };
  }

  return { kind: 'unclassified', meta };
}

function buildCertificateRecord(file, category, meta) {
  const filePath = file.filePath;
  const isPdf = file.name.toLowerCase().endsWith('.pdf') || file.mime === 'application/pdf';
  const id = meta.id || `${category}-${slugify(cleanDisplayTitle(file.name))}`;

  return {
    id,
    title: meta.title || cleanDisplayTitle(file.name),
    category,
    certificateType:
      meta.assetType ||
      meta.certificateType ||
      (category === 'workshops'
        ? 'workshop_certificate'
        : category === 'courses'
          ? 'course_certificate'
          : 'participation_certificate'),
    issuer: meta.issuer || 'Verified Certificate',
    date: meta.date || 'Date not printed',
    sortDate: meta.sortDate ?? null,
    isPdf,
    previewUrl: buildTransformedUrl(filePath, 'w-640,c-at_max,f-auto,q-auto', isPdf),
    fullPreviewUrl: buildTransformedUrl(filePath, 'w-1600,c-at_max,f-auto,q-auto', isPdf),
    ...(isPdf ? { originalPdfUrl: file.url } : {}),
    alt: meta.alt || `${meta.title || cleanDisplayTitle(file.name)} certificate`,
    width: typeof file.width === 'number' ? file.width : null,
    height: typeof file.height === 'number' ? file.height : null,
    privacyStatus: meta.privacyStatus || 'clear',
    ...(meta.privacyNote ? { privacyNote: meta.privacyNote } : {}),
    filePath,
    fileId: file.fileId,
    sizeBytes: file.size || 0,
  };
}

function buildPhotoRecord(file, eventFolder, meta) {
  const filePath = file.filePath;
  const photoType = meta.photoType || 'event_photograph';

  return {
    id: meta.id || `${slugify(eventFolder)}-${file.fileId.slice(-6)}`,
    title: meta.title || cleanDisplayTitle(file.name),
    photoType,
    typeLabel: PHOTO_TYPE_LABELS[photoType] || 'Event',
    thumbUrl: buildTransformedUrl(filePath, 'w-400,c-at_max,f-auto,q-auto', false),
    coverUrl: buildTransformedUrl(filePath, 'w-640,c-at_max,f-auto,q-auto', false),
    fullUrl: buildTransformedUrl(filePath, 'w-1600,c-at_max,f-auto,q-auto', false),
    alt: meta.alt || `${eventFolder} photograph`,
    width: typeof file.width === 'number' ? file.width : 1200,
    height: typeof file.height === 'number' ? file.height : 900,
    ...(meta.isRecommendedCover ? { isRecommendedCover: true } : {}),
    privacyStatus: meta.privacyStatus || 'clear',
    ...(meta.privacyNote ? { privacyNote: meta.privacyNote } : {}),
    filePath,
    fileId: file.fileId,
    sizeBytes: file.size || 0,
  };
}

function sortReverseChronological(items) {
  return [...items].sort((a, b) => {
    if (a.sortDate && b.sortDate) {
      if (b.sortDate !== a.sortDate) return b.sortDate.localeCompare(a.sortDate);
      return a.title.localeCompare(b.title);
    }
    if (a.sortDate && !b.sortDate) return -1;
    if (!a.sortDate && b.sortDate) return 1;
    return a.title.localeCompare(b.title);
  });
}

function stripInternalKeysForFrontend(record) {
  const { filePath: _fp, fileId: _fid, sizeBytes: _sb, sortDate: _sd, ...frontendFields } = record;
  return frontendFields;
}

function formatBytes(bytes) {
  return `${bytes.toLocaleString('en-US')} bytes (${(bytes / (1024 * 1024)).toFixed(2)} MB)`;
}

async function main() {
  const { folders, files } = await discoverRecursively('/');

  const v2Files = files.filter((f) => f.filePath.startsWith(`${PRIMARY_MEDIA_ROOT}/`));
  const legacyPortfolioFiles = files.filter((f) => f.filePath.startsWith('/Portfolio/'));

  const v2Signatures = new Set(v2Files.map((f) => `${f.name}|${f.size}`));
  const legacyDuplicates = [];
  const legacyOnlyFiles = [];

  for (const lf of legacyPortfolioFiles) {
    const sig = `${lf.name}|${lf.size}`;
    if (v2Signatures.has(sig)) {
      legacyDuplicates.push(lf.filePath);
    } else {
      legacyOnlyFiles.push(lf);
    }
  }

  // Merge canonical /Portfolio-v2 files plus any non-duplicated legacy files
  const activeCandidateFiles = [...v2Files, ...legacyOnlyFiles].filter(
    (f) => !isLegacySampleOrRootFile(f.filePath)
  );

  const workshopsRaw = [];
  const coursesRaw = [];
  const excludedCompetitive = [];
  const excludedInternship = [];
  const hackathonBuckets = new Map();

  for (const file of activeCandidateFiles) {
    const { kind, eventFolder, meta } = classifyCanonicalPath(file.filePath);

    if (kind === 'excluded_internship') {
      excludedInternship.push({
        fileName: file.name,
        filePath: file.filePath,
        fileId: file.fileId,
        publicUrl: file.url,
        sizeBytes: file.size || 0,
      });
      continue;
    }

    if (kind === 'excluded_competitive_programming') {
      excludedCompetitive.push({
        fileName: file.name,
        filePath: file.filePath,
        fileId: file.fileId,
        publicUrl: file.url,
        sizeBytes: file.size || 0,
      });
      continue;
    }

    if (kind === 'workshop') {
      workshopsRaw.push(buildCertificateRecord(file, 'workshops', meta));
      continue;
    }

    if (kind === 'course') {
      coursesRaw.push(buildCertificateRecord(file, 'courses', meta));
      continue;
    }

    if (kind === 'hackathon_photo' || kind === 'hackathon_certificate') {
      if (!hackathonBuckets.has(eventFolder)) {
        const baseMeta = HACKATHON_EVENTS_META[eventFolder] || {
          id: slugify(eventFolder),
          title: eventFolder,
          shortTitle: eventFolder,
          featured: false,
          date: 'Verified Event',
          location: 'Event Venue',
          organizer: 'Event Organizer',
          statusLabel: 'Participant',
          summary: `Hackathon album for ${eventFolder}.`,
          displayOrder: 99,
        };
        hackathonBuckets.set(eventFolder, { ...baseMeta, photos: [], certificates: [] });
      }

      const bucket = hackathonBuckets.get(eventFolder);
      if (kind === 'hackathon_certificate') {
        bucket.certificates.push(buildCertificateRecord(file, 'hackathons', meta));
      } else {
        bucket.photos.push(buildPhotoRecord(file, eventFolder, meta));
      }
      continue;
    }
  }

  const workshopsSorted = sortReverseChronological(workshopsRaw);
  const coursesSorted = sortReverseChronological(coursesRaw);

  const hackathonEvents = Array.from(hackathonBuckets.values())
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((ev) => {
      const photos = [...ev.photos].sort((a, b) => {
        const diff = (PHOTO_TIER_RANK[a.photoType] || 99) - (PHOTO_TIER_RANK[b.photoType] || 99);
        return diff !== 0 ? diff : a.id.localeCompare(b.id);
      });
      const coverPhoto = photos.find((p) => p.isRecommendedCover) || photos[0];
      return {
        ...ev,
        coverPhoto,
        photos,
      };
    });

  const allAchievementRecords = [
    ...workshopsSorted,
    ...coursesSorted,
    ...hackathonEvents.flatMap((e) => [...e.photos, ...e.certificates]),
  ];

  const privacyReviewItems = allAchievementRecords
    .filter((r) => r.privacyStatus === 'pending_privacy_review')
    .map((r) => ({
      id: r.id,
      title: r.title,
      filePath: r.filePath,
      privacyNote: r.privacyNote || null,
    }));

  const totalPhotos = hackathonEvents.reduce((sum, ev) => sum + ev.photos.length, 0);
  const totalHackathonCertificates = hackathonEvents.reduce(
    (sum, ev) => sum + ev.certificates.length,
    0
  );
  const totalActiveBytes = allAchievementRecords.reduce((sum, r) => sum + (r.sizeBytes || 0), 0);

  const inventory = {
    schemaVersion: '26C',
    generatedAt: new Date().toISOString(),
    source: {
      imageKitId: 'pranav31',
      urlEndpoint: URL_ENDPOINT,
      primaryMediaRoot: PRIMARY_MEDIA_ROOT,
      scannedFoldersCount: folders.length,
      totalFilesAcrossAccount: files.length,
    },
    summary: {
      totalHackathonEvents: hackathonEvents.length,
      totalEventPhotographs: totalPhotos,
      totalHackathonCertificates,
      totalWorkshopCertificates: workshopsSorted.length,
      totalCourseCertificates: coursesSorted.length,
      totalIntendedAchievementsAssets:
        totalPhotos + totalHackathonCertificates + workshopsSorted.length + coursesSorted.length,
      totalExcludedAssets: excludedCompetitive.length + excludedInternship.length,
      totalLegacyDuplicateFilesSkipped: legacyDuplicates.length,
      totalPrivacyReviewItems: privacyReviewItems.length,
      totalActiveOriginalSizeBytes: totalActiveBytes,
      totalActiveOriginalSizeReadable: formatBytes(totalActiveBytes),
    },
    folderStructure: folders,
    categories: {
      hackathonsAndEvents: hackathonEvents,
      workshopsAndTraining: workshopsSorted,
      coursesAndCertifications: coursesSorted,
    },
    excludedAssets: {
      competitiveProgramming: excludedCompetitive,
      internshipForExperienceSection: excludedInternship,
    },
    legacyDuplicatesSkipped: legacyDuplicates,
    privacyReviewItems,
  };

  fs.writeFileSync(OUTPUT_JSON_PATH, `${JSON.stringify(inventory, null, 2)}\n`, 'utf8');

  // Generate sanitized frontend TypeScript dataset without internal IDs or legacy extraction fields
  const frontendEvents = hackathonEvents.map((ev) => ({
    id: ev.id,
    title: ev.title,
    shortTitle: ev.shortTitle,
    featured: ev.featured,
    date: ev.date,
    location: ev.location,
    organizer: ev.organizer,
    ...(ev.teamName ? { teamName: ev.teamName } : {}),
    statusLabel: ev.statusLabel,
    summary: ev.summary,
    coverPhoto: stripInternalKeysForFrontend(ev.coverPhoto),
    photos: ev.photos.map(stripInternalKeysForFrontend),
    certificates: ev.certificates.map(stripInternalKeysForFrontend),
  }));

  const frontendWorkshops = workshopsSorted.map(stripInternalKeysForFrontend);
  const frontendCourses = coursesSorted.map(stripInternalKeysForFrontend);

  const frontendSource = `// AUTO-GENERATED from ImageKit Media Library via: npm --prefix backend run sync:achievements
// Do not add IMAGEKIT_PRIVATE_KEY or private credentials here; public CDN delivery URLs only.

import type {
  AchievementCategoryTab,
  AchievementSummaryCounts,
  CertificateAsset,
  HackathonEventAlbum,
} from '../types/achievement.types';

export const IMAGEKIT_ENDPOINT = '${URL_ENDPOINT}';

export const ACHIEVEMENT_TABS: ReadonlyArray<{
  id: AchievementCategoryTab;
  label: string;
  shortLabel: string;
}> = [
  { id: 'hackathons', label: 'Hackathons & Events', shortLabel: 'Hackathons' },
  { id: 'workshops', label: 'Workshops & Training', shortLabel: 'Workshops' },
  { id: 'courses', label: 'Courses & Certifications', shortLabel: 'Courses' },
];

export const HACKATHON_EVENTS: HackathonEventAlbum[] = ${JSON.stringify(frontendEvents, null, 2)};

export const WORKSHOP_CERTIFICATES: CertificateAsset[] = ${JSON.stringify(frontendWorkshops, null, 2)};

export const COURSE_CERTIFICATES: CertificateAsset[] = ${JSON.stringify(frontendCourses, null, 2)};

export const ACHIEVEMENT_SUMMARY_COUNTS: AchievementSummaryCounts = {
  hackathons: HACKATHON_EVENTS.length,
  workshops: WORKSHOP_CERTIFICATES.length,
  courses: COURSE_CERTIFICATES.length,
  totalPhotos: HACKATHON_EVENTS.reduce((sum, ev) => sum + ev.photos.length, 0),
  totalCertificates:
    HACKATHON_EVENTS.reduce((sum, ev) => sum + ev.certificates.length, 0) +
    WORKSHOP_CERTIFICATES.length +
    COURSE_CERTIFICATES.length,
  totalAssets:
    HACKATHON_EVENTS.reduce((sum, ev) => sum + ev.photos.length + ev.certificates.length, 0) +
    WORKSHOP_CERTIFICATES.length +
    COURSE_CERTIFICATES.length,
};
`;

  fs.writeFileSync(OUTPUT_FRONTEND_TS_PATH, frontendSource, 'utf8');

  console.log(`Inventory updated: ${OUTPUT_JSON_PATH}`);
  console.log(`Frontend dataset regenerated: ${OUTPUT_FRONTEND_TS_PATH}`);
  console.log(JSON.stringify(inventory.summary, null, 2));
}

main().catch((err) => {
  console.error('Sync failed:', err.message);
  process.exit(1);
});
