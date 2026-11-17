import { PROFILE_DATA } from './profile';
import type { ContactConfig } from '../types/contact.types';

export const CONTACT_LIMITS = {
  nameMinLength: 2,
  nameMaxLength: 80,
  emailMaxLength: 120,
  subjectMinLength: 3,
  subjectMaxLength: 120,
  messageMinLength: 10,
  messageMaxLength: 2000,
} as const;

export const CONTACT_CONFIG: ContactConfig = {
  recipientName: PROFILE_DATA.name,
  // Centralized email address (do not invent missing email)
  recipientEmail: 'pranavmathur0331@gmail.com',
  location: 'India',
  availabilityStatus: 'Open to relevant internships and development opportunities',
  limits: CONTACT_LIMITS,
};

export const CONTACT_MAILBOXES = [
  { id: 'compose', label: 'Compose Message', icon: 'Edit3', count: undefined },
  { id: 'inbox', label: 'Direct Channels', icon: 'Inbox', count: 3 },
  { id: 'opportunities', label: 'Opportunities', icon: 'Briefcase', count: 1 },
] as const;

