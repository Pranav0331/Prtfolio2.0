export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

export type ContactSubmissionStatus =
  | 'idle'
  | 'validating'
  | 'submitting'
  | 'success'
  | 'unconnected'
  | 'error';

export interface ContactSubmissionResult {
  success: boolean;
  status: 'delivered' | 'unconnected' | 'error';
  message: string;
  timestamp: string;
  fieldErrors?: ContactFormErrors;
  emailDelivered?: boolean;
  confirmationSent?: boolean;
}

export interface ContactLimits {
  nameMinLength: number;
  nameMaxLength: number;
  emailMaxLength: number;
  subjectMinLength: number;
  subjectMaxLength: number;
  messageMinLength: number;
  messageMaxLength: number;
}

export interface ContactConfig {
  recipientName: string;
  recipientEmail: string;
  location: string;
  availabilityStatus: string;
  limits: ContactLimits;
}

