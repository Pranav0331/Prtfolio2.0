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
  recipientEmail: 'pranavmathur36@gmail.com',
  location: 'India',
  availabilityStatus: 'Open to internships and development opportunities',
  limits: CONTACT_LIMITS,
};

