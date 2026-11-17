import type {
  ContactFormData,
  ContactFormErrors,
  ContactSubmissionResult,
} from '../types/contact.types';
import { CONTACT_LIMITS } from '../data/contact';

// RFC 5322 compliant regex for robust email validation
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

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
   * Submits the contact message.
   * In Step 14 (Frontend UI only), this service checks for backend availability.
   * If the Express backend contact route is not yet connected (returning 404/503/network error),
   * it returns a distinct 'unconnected' status rather than falsifying message delivery.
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
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    try {
      const response = await fetch('/api/contact', {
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

      // Check if backend route is mounted and responded successfully
      if (response.ok) {
        const result = await response.json();
        return {
          success: true,
          status: 'delivered',
          message: result.message || 'Your message has been sent successfully.',
          timestamp: new Date().toISOString(),
        };
      }

      // Backend exists but returned an error or 404 (endpoint not implemented yet)
      if (response.status === 404) {
        return {
          success: false,
          status: 'unconnected',
          message:
            'Backend API (/api/contact) is not yet connected (scheduled for a subsequent backend step). Your inputs have passed validation and are preserved.',
          timestamp: new Date().toISOString(),
        };
      }

      const errorText = await response.text();
      return {
        success: false,
        status: 'error',
        message: errorText || `Submission failed with status ${response.status}`,
        timestamp: new Date().toISOString(),
      };
    } catch (err: unknown) {
      clearTimeout(timeoutId);
      // Network failure / endpoint unavailable
      return {
        success: false,
        status: 'unconnected',
        message:
          'Backend API is currently offline or not yet connected. Form validation passed successfully and your message is preserved.',
        timestamp: new Date().toISOString(),
      };
    }
  }
}

