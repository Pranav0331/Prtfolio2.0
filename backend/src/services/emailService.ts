import { Resend } from 'resend';
import config from '../config/env.js';
import logger from '../utils/logger.js';
import {
  renderOwnerNotificationTemplate,
  renderSenderConfirmationTemplate,
} from '../templates/emailTemplates.js';

export interface EmailPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt?: Date;
}

export interface EmailSendResult {
  success: boolean;
  messageId?: string;
  skipped?: boolean;
  error?: string;
}

export interface ContactEmailDispatchResult {
  ownerNotification: EmailSendResult;
  senderConfirmation: EmailSendResult;
}

export class EmailService {
  private static resendClient: Resend | null = null;

  /**
   * Lazily initializes and returns the Resend client instance.
   * Returns null if RESEND_API_KEY is unset or blank.
   */
  private static getClient(): Resend | null {
    if (this.resendClient) {
      return this.resendClient;
    }

    if (!config.resendApiKey) {
      return null;
    }

    this.resendClient = new Resend(config.resendApiKey);
    return this.resendClient;
  }

  /**
   * Strips CR/LF characters from single-line email headers to prevent SMTP/header injection.
   */
  private static sanitizeHeader(value: string): string {
    return value.replace(/[\r\n]+/g, ' ').trim();
  }

  /**
   * Formats a Date object into human-readable UTC & local string.
   */
  private static formatTimestamp(date: Date = new Date()): string {
    return date.toLocaleString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short',
    });
  }

  /**
   * Sends an email notification to the portfolio owner with the sender's details and message.
   * Never throws; returns structured result.
   */
  public static async sendOwnerNotification(payload: EmailPayload): Promise<EmailSendResult> {
    const client = this.getClient();

    if (!client) {
      logger.info('Email notification skipped: RESEND_API_KEY is not configured in backend.');
      return { success: false, skipped: true, error: 'RESEND_API_KEY not configured' };
    }

    const formattedDate = this.formatTimestamp(payload.createdAt);
    const html = renderOwnerNotificationTemplate({
      name: payload.name,
      email: payload.email,
      subject: payload.subject,
      message: payload.message,
      formattedDate,
    });

    const safeHeaderSubject = this.sanitizeHeader(payload.subject);
    const safeHeaderName = this.sanitizeHeader(payload.name);
    const safeReplyTo = this.sanitizeHeader(payload.email);

    try {
      logger.info(`Attempting to dispatch owner notification to [${config.contactEmail}] for message from [${safeReplyTo}]...`);

      const { data, error } = await client.emails.send({
        from: config.emailFrom,
        to: config.contactEmail,
        replyTo: safeReplyTo,
        subject: `New Message: [${safeHeaderSubject}] from ${safeHeaderName}`,
        html,
      });

      if (error) {
        logger.warn(`Resend failed to deliver owner notification: ${error.message} (code: ${error.name})`);
        return {
          success: false,
          error: error.message,
        };
      }

      logger.info(`Owner notification delivered successfully via Resend. Message ID: [${data?.id}]`);
      return {
        success: true,
        messageId: data?.id,
      };
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error during email dispatch';
      logger.warn(`Unexpected exception while dispatching owner notification via Resend: ${errorMessage}`);
      return {
        success: false,
        error: errorMessage,
      };
    }
  }

  /**
   * Sends an acknowledgement/receipt confirmation email to the person who submitted the form.
   * Never throws; returns structured result.
   */
  public static async sendSenderConfirmation(payload: EmailPayload): Promise<EmailSendResult> {
    const client = this.getClient();

    if (!client) {
      return { success: false, skipped: true, error: 'RESEND_API_KEY not configured' };
    }

    const formattedDate = this.formatTimestamp(payload.createdAt);
    const html = renderSenderConfirmationTemplate({
      name: payload.name,
      subject: payload.subject,
      formattedDate,
      portfolioUrl: config.frontendUrl,
    });

    const safeRecipient = this.sanitizeHeader(payload.email);
    const safeHeaderSubject = this.sanitizeHeader(payload.subject);

    try {
      logger.info(`Attempting to dispatch confirmation receipt to [${safeRecipient}]...`);

      const { data, error } = await client.emails.send({
        from: config.emailFrom,
        to: safeRecipient,
        subject: `Message Received: ${safeHeaderSubject}`,
        html,
      });

      if (error) {
        logger.warn(`Resend failed to deliver sender confirmation: ${error.message} (code: ${error.name})`);
        return {
          success: false,
          error: error.message,
        };
      }

      logger.info(`Sender confirmation receipt delivered successfully via Resend. Message ID: [${data?.id}]`);
      return {
        success: true,
        messageId: data?.id,
      };
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error during email confirmation dispatch';
      logger.warn(`Unexpected exception while dispatching confirmation receipt via Resend: ${errorMessage}`);
      return {
        success: false,
        error: errorMessage,
      };
    }
  }

  /**
   * Orchestrates both owner notification and sender confirmation.
   * Runs sequentially or concurrently after database save, capturing status for both.
   */
  public static async dispatchContactEmails(payload: EmailPayload): Promise<ContactEmailDispatchResult> {
    const [ownerNotification, senderConfirmation] = await Promise.all([
      this.sendOwnerNotification(payload),
      this.sendSenderConfirmation(payload),
    ]);

    return {
      ownerNotification,
      senderConfirmation,
    };
  }
}

export default EmailService;

