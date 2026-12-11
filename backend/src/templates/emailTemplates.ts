import { escapeHtml, formatMultilineText } from '../utils/escapeHtml.js';

export interface OwnerNotificationParams {
  name: string;
  email: string;
  subject: string;
  message: string;
  formattedDate: string;
}

export interface SenderConfirmationParams {
  name: string;
  subject: string;
  formattedDate: string;
  portfolioUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
}

/**
 * Generates responsive, modern, macOS-inspired HTML template for owner notifications.
 * All dynamic parameters are strictly HTML-escaped. Internal IDs are never exposed.
 */
export const renderOwnerNotificationTemplate = (params: OwnerNotificationParams): string => {
  const safeName = escapeHtml(params.name);
  const safeEmail = escapeHtml(params.email);
  const safeSubject = escapeHtml(params.subject);
  const safeMessage = formatMultilineText(params.message);
  const safeDate = escapeHtml(params.formattedDate);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Portfolio Message</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      background-color: #0f172a;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      color: #334155;
      -webkit-font-smoothing: antialiased;
    }
    .email-wrapper {
      width: 100%;
      background-color: #0f172a;
      padding: 40px 16px;
      box-sizing: border-box;
    }
    .email-container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #ffffff;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3), 0 8px 10px -6px rgba(0, 0, 0, 0.2);
      border: 1px solid #1e293b;
    }
    .email-header {
      background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
      padding: 28px 32px;
      border-bottom: 1px solid #334155;
    }
    .badge {
      display: inline-block;
      padding: 4px 10px;
      background-color: rgba(59, 130, 246, 0.2);
      color: #60a5fa;
      border: 1px solid rgba(59, 130, 246, 0.4);
      border-radius: 9999px;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.5px;
      text-transform: uppercase;
      margin-bottom: 12px;
    }
    .email-title {
      margin: 0;
      color: #f8fafc;
      font-size: 20px;
      font-weight: 700;
      letter-spacing: -0.3px;
    }
    .email-subtitle {
      margin: 6px 0 0 0;
      color: #94a3b8;
      font-size: 13px;
    }
    .email-body {
      padding: 32px;
    }
    .meta-card {
      background-color: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 16px 20px;
      margin-bottom: 24px;
    }
    .meta-row {
      margin: 6px 0;
      font-size: 14px;
      line-height: 1.5;
    }
    .meta-label {
      color: #64748b;
      font-weight: 500;
      display: inline-block;
      width: 80px;
    }
    .meta-value {
      color: #0f172a;
      font-weight: 600;
    }
    .message-container {
      background-color: #ffffff;
      border: 1px solid #e2e8f0;
      border-left: 4px solid #3b82f6;
      border-radius: 8px;
      padding: 20px;
      margin: 20px 0;
    }
    .message-heading {
      margin: 0 0 10px 0;
      font-size: 12px;
      font-weight: 700;
      color: #64748b;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .message-text {
      color: #1e293b;
      font-size: 15px;
      line-height: 1.6;
      margin: 0;
      word-break: break-word;
    }
    .action-button {
      display: inline-block;
      background-color: #2563eb;
      color: #ffffff !important;
      text-decoration: none;
      font-weight: 600;
      font-size: 14px;
      padding: 12px 24px;
      border-radius: 8px;
      margin-top: 10px;
    }
    .email-footer {
      background-color: #f8fafc;
      padding: 20px 32px;
      border-top: 1px solid #e2e8f0;
      font-size: 12px;
      color: #64748b;
      text-align: center;
      line-height: 1.5;
    }
  </style>
</head>
<body>
  <div class="email-wrapper">
    <div class="email-container">
      <div class="email-header">
        <span class="badge">Portfolio Inbound</span>
        <h1 class="email-title">New Contact Message Received</h1>
        <p class="email-subtitle">Submitted via Pranav Mathur's macOS Developer Portfolio</p>
      </div>
      <div class="email-body">
        <div class="meta-card">
          <div class="meta-row">
            <span class="meta-label">From:</span>
            <span class="meta-value">${safeName}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Email:</span>
            <span class="meta-value"><a href="mailto:${safeEmail}" style="color: #2563eb; text-decoration: none;">${safeEmail}</a></span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Subject:</span>
            <span class="meta-value">${safeSubject}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Received:</span>
            <span class="meta-value" style="font-weight: 400; color: #475569;">${safeDate}</span>
          </div>
        </div>

        <div class="message-container">
          <div class="message-heading">Message Content</div>
          <p class="message-text">${safeMessage}</p>
        </div>

        <div style="text-align: center; margin-top: 28px;">
          <a href="mailto:${safeEmail}?subject=Re: ${encodeURIComponent(params.subject)}" class="action-button">Reply Directly to ${safeName}</a>
        </div>
      </div>
      <div class="email-footer">
        Automated notification sent from your developer portfolio backend.<br>
        Direct replies will be routed to ${safeEmail}.
      </div>
    </div>
  </div>
</body>
</html>`;
};

/**
 * Generates responsive, modern HTML template for sender confirmation receipts.
 * Sets realistic expectations without promising a rigid reply timeframe.
 */
export const renderSenderConfirmationTemplate = (params: SenderConfirmationParams): string => {
  const safeName = escapeHtml(params.name);
  const safeSubject = escapeHtml(params.subject);
  const safeDate = escapeHtml(params.formattedDate);
  const portfolioUrl = escapeHtml(params.portfolioUrl || 'https://pranavmathur.dev');
  const githubUrl = escapeHtml(params.githubUrl || 'https://github.com/Pranav0331');
  const linkedinUrl = escapeHtml(params.linkedinUrl || 'https://linkedin.com/in/pranav-mathur');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Message Received — Pranav Mathur</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      background-color: #f1f5f9;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      color: #334155;
      -webkit-font-smoothing: antialiased;
    }
    .email-wrapper {
      width: 100%;
      background-color: #f1f5f9;
      padding: 40px 16px;
      box-sizing: border-box;
    }
    .email-container {
      max-width: 580px;
      margin: 0 auto;
      background-color: #ffffff;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
      border: 1px solid #e2e8f0;
    }
    .email-header {
      background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
      padding: 32px 36px;
      text-align: left;
    }
    .brand-mark {
      display: inline-block;
      width: 40px;
      height: 40px;
      line-height: 40px;
      text-align: center;
      background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
      color: #ffffff;
      border-radius: 10px;
      font-weight: 700;
      font-size: 16px;
      margin-bottom: 16px;
    }
    .email-title {
      margin: 0;
      color: #f8fafc;
      font-size: 22px;
      font-weight: 700;
      letter-spacing: -0.3px;
    }
    .email-subtitle {
      margin: 6px 0 0 0;
      color: #94a3b8;
      font-size: 14px;
    }
    .email-body {
      padding: 36px;
    }
    .greeting {
      font-size: 16px;
      font-weight: 600;
      color: #0f172a;
      margin-bottom: 16px;
    }
    .content-paragraph {
      font-size: 15px;
      line-height: 1.6;
      color: #334155;
      margin: 0 0 16px 0;
    }
    .summary-card {
      background-color: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 16px 20px;
      margin: 24px 0;
    }
    .summary-row {
      margin: 6px 0;
      font-size: 14px;
      line-height: 1.5;
    }
    .summary-label {
      color: #64748b;
      font-weight: 500;
      display: inline-block;
      width: 70px;
    }
    .summary-value {
      color: #0f172a;
      font-weight: 600;
    }
    .links-section {
      border-top: 1px solid #e2e8f0;
      padding-top: 24px;
      margin-top: 28px;
    }
    .links-heading {
      font-size: 12px;
      font-weight: 600;
      color: #64748b;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 12px;
    }
    .social-link {
      display: inline-block;
      margin-right: 16px;
      font-size: 13px;
      color: #2563eb;
      text-decoration: none;
      font-weight: 500;
    }
    .email-footer {
      background-color: #f8fafc;
      padding: 24px 36px;
      border-top: 1px solid #e2e8f0;
      font-size: 12px;
      color: #64748b;
      line-height: 1.5;
      text-align: center;
    }
  </style>
</head>
<body>
  <div class="email-wrapper">
    <div class="email-container">
      <div class="email-header">
        <div class="brand-mark">PM</div>
        <h1 class="email-title">Thank you for reaching out</h1>
        <p class="email-subtitle">Your message has been received</p>
      </div>
      <div class="email-body">
        <div class="greeting">Hi ${safeName},</div>
        <p class="content-paragraph">
          Thank you for getting in touch through my portfolio. I wanted to confirm that your message has been safely delivered and recorded.
        </p>
        <p class="content-paragraph">
          I review inquiries as soon as my development and academic schedule permits, and I look forward to reading your note.
        </p>

        <div class="summary-card">
          <div class="summary-row">
            <span class="summary-label">Subject:</span>
            <span class="summary-value">${safeSubject}</span>
          </div>
          <div class="summary-row">
            <span class="summary-label">Sent:</span>
            <span class="summary-value" style="font-weight: 400; color: #475569;">${safeDate}</span>
          </div>
        </div>

        <div class="links-section">
          <div class="links-heading">Connect with Pranav</div>
          <a href="${portfolioUrl}" class="social-link" target="_blank" rel="noopener noreferrer">Portfolio</a>
          <a href="${githubUrl}" class="social-link" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="${linkedinUrl}" class="social-link" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
      <div class="email-footer">
        &copy; ${new Date().getFullYear()} Pranav Mathur &middot; Software Developer &middot; macOS Portfolio<br>
        This is an automated confirmation receipt.
      </div>
    </div>
  </div>
</body>
</html>`;
};

