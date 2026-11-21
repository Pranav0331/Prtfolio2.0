import mongoose from 'mongoose';
import { ContactMessage, type IContactMessage } from '../models/ContactMessage.js';
import type { ValidatedContactData } from '../validators/contactValidator.js';
import type { AppError } from '../middleware/errorHandler.js';
import logger from '../utils/logger.js';

export interface SavedContactResult {
  id: string;
  name: string;
  email: string;
  subject: string;
  createdAt: Date;
}

export class ContactService {
  /**
   * Persists a validated contact message to MongoDB Atlas.
   * Throws 503 Service Unavailable if MongoDB is disconnected.
   */
  public static async createContactMessage(
    data: ValidatedContactData
  ): Promise<SavedContactResult> {
    // 1. Verify database connectivity
    if (mongoose.connection.readyState !== 1) {
      const dbError: AppError = new Error(
        'Database service is currently unavailable. Please reach out directly via email or try again shortly.'
      );
      dbError.statusCode = 503;
      throw dbError;
    }

    try {
      // 2. Instantiate and persist Mongoose document
      const doc: IContactMessage = new ContactMessage({
        name: data.name,
        email: data.email,
        subject: data.subject,
        message: data.message,
      });

      const saved = await doc.save();

      logger.info(`Saved new contact message [id: ${saved._id}] from [${saved.email}]`);

      return {
        id: String(saved._id),
        name: saved.name,
        email: saved.email,
        subject: saved.subject,
        createdAt: saved.createdAt,
      };
    } catch (error: unknown) {
      logger.error('Failed to persist contact message to MongoDB:', error);
      const err: AppError = new Error(
        'Failed to save contact message. Please try again later.'
      );
      err.statusCode = 500;
      throw err;
    }
  }
}

export default ContactService;

