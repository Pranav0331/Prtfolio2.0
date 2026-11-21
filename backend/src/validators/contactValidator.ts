import type { Request, Response, NextFunction } from 'express';

// RFC 5322 regex for email validation
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export interface ValidatedContactData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/**
 * Basic sanitization helper to strip HTML tags and control characters.
 */
const sanitizeText = (text: unknown): string => {
  if (typeof text !== 'string') return '';
  return text
    .replace(/<[^>]*>?/gm, '') // Strip HTML tags
    .replace(/[\u0000-\u0008\u000B-\u000C\u000E-\u001F]/g, '') // Strip control chars
    .trim();
};

export const validateContactPayload = (
  body: unknown
): { isValid: boolean; errors: Record<string, string>; data: ValidatedContactData } => {
  const errors: Record<string, string> = {};

  if (!body || typeof body !== 'object') {
    return {
      isValid: false,
      errors: { form: 'Request body must be a valid JSON object' },
      data: { name: '', email: '', subject: '', message: '' },
    };
  }

  const raw = body as Record<string, unknown>;

  const name = sanitizeText(raw.name);
  const email = sanitizeText(raw.email).toLowerCase();
  const subject = sanitizeText(raw.subject);
  const message = sanitizeText(raw.message);

  // 1. Name Validation
  if (!name) {
    errors.name = 'Full name is required.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  } else if (name.length > 80) {
    errors.name = 'Name cannot exceed 80 characters.';
  }

  // 2. Email Validation
  if (!email) {
    errors.email = 'Email address is required.';
  } else if (email.length > 120) {
    errors.email = 'Email cannot exceed 120 characters.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please provide a valid email address (e.g. name@domain.com).';
  }

  // 3. Subject Validation
  if (!subject) {
    errors.subject = 'Subject line is required.';
  } else if (subject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  } else if (subject.length > 120) {
    errors.subject = 'Subject cannot exceed 120 characters.';
  }

  // 4. Message Validation
  if (!message) {
    errors.message = 'Message content is required.';
  } else if (message.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  } else if (message.length > 2000) {
    errors.message = 'Message cannot exceed 2000 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data: { name, email, subject, message },
  };
};

/**
 * Express middleware for Contact API validation.
 */
export const validateContactRequest = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { isValid, errors, data } = validateContactPayload(req.body);

  if (!isValid) {
    res.status(400).json({
      success: false,
      message: 'Validation failed on submitted fields',
      error: {
        message: 'Validation failed on submitted fields',
        statusCode: 400,
        fieldErrors: errors,
      },
      timestamp: new Date().toISOString(),
    });
    return;
  }

  // Replace request body with sanitized and validated data
  req.body = data;
  next();
};

export default validateContactRequest;

