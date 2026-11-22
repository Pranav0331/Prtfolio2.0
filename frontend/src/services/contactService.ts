import type {
  ContactFormData,
  ContactFormErrors,
  ContactSubmissionResult,
} from '../types/contact.types';
import { CONTACT_LIMITS } from '../data/contact';

// RFC 5322 compliant regex for robust email validation
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

/**
 * Resolves the backend base URL dynamically from environment variables,
 * normalizing trailing slashes or subpaths.
 */
const getApiBaseUrl = (): string => {
  const envUrl = (import.meta.env.VITE_API_URL as string | undefined)?.trim();
  if (envUrl) {
    return envUrl
      .replace(/\/api\/v1\/?$/, '')
      .replace(/\/api\/?$/, '')
      .replace(/\/+$/, '');
  }
  return 'http://localhost:5001';
};

export class ContactService {
  /**
   * Validates contact form data according to configured limits and rules.
   */
  public static validateForm(data: ContactFormData): ContactFormErrors {
    const errors: ContactFormErrors = {};

    // 1. Name validation
    const trimmedName = data.name.trim();
    if (!trimmedName) {
      errors.name = 'Full name is required.';
    } else if (trimmedName.length < CONTACT_LIMITS.nameMinLength) {
      errors.name = `Name must be at least ${CONTACT_LIMITS.nameMinLength} characters.`;
    } else if (trimmedName.length > CONTACT_LIMITS.nameMaxLength) {
      errors.name = `Name cannot exceed ${CONTACT_LIMITS.nameMaxLength} characters.`;
    }

    // 2. Email validation
    const trimmedEmail = data.email.trim();
    if (!trimmedEmail) {
      errors.email = 'Email address is required.';
    } else if (trimmedEmail.length > CONTACT_LIMITS.emailMaxLength) {
      errors.email = `Email cannot exceed ${CONTACT_LIMITS.emailMaxLength} characters.`;
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address (e.g. name@domain.com).';
    }

    // 3. Subject validation
    const trimmedSubject = data.subject.trim();
    if (!trimmedSubject) {
      errors.subject = 'Subject line is required.';
    } else if (trimmedSubject.length < CONTACT_LIMITS.subjectMinLength) {
      errors.subject = `Subject must be at least ${CONTACT_LIMITS.subjectMinLength} characters.`;
    } else if (trimmedSubject.length > CONTACT_LIMITS.subjectMaxLength) {
      errors.subject = `Subject cannot exceed ${CONTACT_LIMITS.subjectMaxLength} characters.`;
    }

    // 4. Message validation
    const trimmedMessage = data.message.trim();
    if (!trimmedMessage) {
      errors.message = 'Message content is required.';
    } else if (trimmedMessage.length < CONTACT_LIMITS.messageMinLength) {
      errors.message = `Message must be at least ${CONTACT_LIMITS.messageMinLength} characters.`;
    } else if (trimmedMessage.length > CONTACT_LIMITS.messageMaxLength) {
      errors.message = `Message cannot exceed ${CONTACT_LIMITS.messageMaxLength} characters.`;
    }

    return errors;
  }

  /**
   * Submits the contact message to the Express REST API (POST /api/v1/contact).
   * Persists message to MongoDB Atlas and returns confirmed status.
   */
  public static async submitMessage(
    data: ContactFormData
  ): Promise<ContactSubmissionResult> {
    const validationErrors = this.validateForm(data);
    if (Object.keys(validationErrors).length > 0) {
      return {
        success: false,
        status: 'error',
        message: 'Please resolve the highlighted validation errors before sending.',
        timestamp: new Date().toISOString(),
        fieldErrors: validationErrors,
      };
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const endpoint = `${getApiBaseUrl()}/api/v1/contact`;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: data.name.trim(),
          email: data.email.trim(),
          subject: data.subject.trim(),
          message: data.message.trim(),
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      const jsonResult = await response.json().catch(() => null);

      // 1. Success State (HTTP 201 Created from MongoDB save)
      if (response.status === 201 && jsonResult?.success) {
        return {
          success: true,
          status: 'delivered',
          message: jsonResult.message || 'Your message has been sent and saved successfully.',
          timestamp: new Date().toISOString(),
          emailDelivered: Boolean(jsonResult.data?.emailDelivered),
          confirmationSent: Boolean(jsonResult.data?.confirmationSent),
        };
      }

      // 2. Validation Error (HTTP 400 Bad Request)
      if (response.status === 400) {
        return {
          success: false,
          status: 'error',
          message: jsonResult?.message || 'Invalid form input. Please verify all fields.',
          timestamp: new Date().toISOString(),
          fieldErrors: jsonResult?.error?.fieldErrors,
        };
      }

      // 3. Rate Limit Exceeded (HTTP 429)
      if (response.status === 429) {
        return {
          success: false,
          status: 'error',
          message:
            jsonResult?.message ||
            'Too many message submissions from this device. Please wait 15 minutes before submitting again.',
          timestamp: new Date().toISOString(),
        };
      }

      // 4. Database Unavailable / Degraded (HTTP 503)
      if (response.status === 503) {
        return {
          success: false,
          status: 'error',
          message:
            jsonResult?.message ||
            'Database service is temporarily unavailable. Your message could not be saved. Please reach out directly via email.',
          timestamp: new Date().toISOString(),
        };
      }

      // 5. Server or Fallback Error
      return {
        success: false,
        status: 'error',
        message:
          jsonResult?.message ||
          `Submission failed (${response.status}). Please try again or connect directly via email.`,
        timestamp: new Date().toISOString(),
      };
    } catch (err: unknown) {
      clearTimeout(timeoutId);

      // Connection timeout or network error (backend offline)
      return {
        success: false,
        status: 'error',
        message:
          'Unable to connect to the backend server. Please verify your connection or connect directly via email.',
        timestamp: new Date().toISOString(),
      };
    }
  }
}

export default ContactService;
