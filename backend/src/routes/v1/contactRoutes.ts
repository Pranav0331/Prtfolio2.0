import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { submitContact } from '../../controllers/contactController.js';
import { validateContactRequest } from '../../validators/contactValidator.js';

const contactRouter = Router();

// Stricter rate limiter specifically for contact message submissions to prevent spam abuse
// Note: In serverless deployments, in-memory counters apply per warm instance (use an external Redis store for global limits).
const contactSubmissionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // max 5 messages per 15 minutes per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many message submissions from this IP. Please try again after 15 minutes.',
    error: {
      message: 'Too many message submissions from this IP. Please try again after 15 minutes.',
      statusCode: 429,
    },
    timestamp: new Date().toISOString(),
  },
});

// POST /api/v1/contact (and /api/contact)
contactRouter.post(
  '/',
  contactSubmissionLimiter,
  validateContactRequest,
  submitContact
);

export default contactRouter;

