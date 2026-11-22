import type { Request, Response, NextFunction } from 'express';
import { ContactService } from '../services/contactService.js';
import { EmailService } from '../services/emailService.js';
import type { ValidatedContactData } from '../validators/contactValidator.js';
import logger from '../utils/logger.js';

export const submitContact = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const payload = req.body as ValidatedContactData;

    // 1. Primary Requirement: Persist to MongoDB Atlas
    // If the database is unreachable, this throws a 503 and aborts early (zero false positives)
    const savedMessage = await ContactService.createContactMessage(payload);

    // 2. Email Notifications via Resend
    // Executed ONLY after successful database save.
    // Failures in email dispatch MUST NOT cause the contact form to fail.
    let emailStatus = {
      ownerDelivered: false,
      confirmationDelivered: false,
    };

    try {
      const dispatchResult = await EmailService.dispatchContactEmails({
        name: savedMessage.name,
        email: savedMessage.email,
        subject: savedMessage.subject,
        message: payload.message,
        createdAt: savedMessage.createdAt,
      });

      emailStatus = {
        ownerDelivered: dispatchResult.ownerNotification.success,
        confirmationDelivered: dispatchResult.senderConfirmation.success,
      };

      if (dispatchResult.ownerNotification.success) {
        logger.info(`Contact message [id: ${savedMessage.id}] successfully notified owner.`);
      } else if (!dispatchResult.ownerNotification.skipped) {
        logger.warn(
          `Contact message [id: ${savedMessage.id}] saved in DB, but owner email failed: ${dispatchResult.ownerNotification.error}`
        );
      }
    } catch (emailErr: unknown) {
      // Safe fallback logging: never expose Resend or network errors to the frontend
      logger.warn('Non-fatal error caught in email notification pipeline:', emailErr);
    }

    // 3. Return 201 Created to the frontend
    res.status(201).json({
      success: true,
      message: emailStatus.confirmationDelivered
        ? 'Your message has been sent and saved successfully. A confirmation receipt has been emailed to you!'
        : 'Your message has been received and saved successfully. Thank you for reaching out!',
      data: {
        id: savedMessage.id,
        createdAt: savedMessage.createdAt,
        emailDelivered: emailStatus.ownerDelivered,
        confirmationSent: emailStatus.confirmationDelivered,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error: unknown) {
    next(error);
  }
};

export default { submitContact };
