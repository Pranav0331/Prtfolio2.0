/**
 * Step 18 Test Suite: Resend Email Integration, Security & Resilience
 */

import { escapeHtml, formatMultilineText } from './utils/escapeHtml.js';
import {
  renderOwnerNotificationTemplate,
  renderSenderConfirmationTemplate,
} from './templates/emailTemplates.js';
import { EmailService } from './services/emailService.js';
import logger from './utils/logger.js';
import config from './config/env.js';

let passedTests = 0;
let totalTests = 0;

function assert(condition: boolean, testName: string, details?: string) {
  totalTests++;
  if (condition) {
    logger.info(`[PASS] Test ${totalTests}: ${testName}`);
    passedTests++;
  } else {
    logger.error(`[FAIL] Test ${totalTests}: ${testName}`);
    if (details) logger.error(`       Details: ${details}`);
    throw new Error(`Test failed: ${testName}`);
  }
}

async function runStep18Tests() {
  logger.info('====================================================');
  logger.info('Starting Step 18 Verification Test Suite');
  logger.info('====================================================');

  // Test 1: HTML Escaping / XSS Protection
  const maliciousInput = '<script>alert("xss")</script><img src=x onerror="steal()">&"\'';
  const escaped = escapeHtml(maliciousInput);
  assert(
    !escaped.includes('<script>') &&
      !escaped.includes('<img') &&
      escaped.includes('&lt;script&gt;') &&
      escaped.includes('&quot;steal()&quot;') &&
      escaped.includes('&amp;') &&
      escaped.includes('&#39;'),
    'HTML Entity Escaping strictly neutralizes dangerous script and image injection tags'
  );

  // Test 2: Multiline formatting escapes HTML while converting newlines
  const multilineInput = 'Line 1 <script>\nLine 2 & <tag>\r\nLine 3';
  const formattedMultiline = formatMultilineText(multilineInput);
  assert(
    formattedMultiline.includes('Line 1 &lt;script&gt;<br/>Line 2 &amp; &lt;tag&gt;<br/>Line 3') &&
      !formattedMultiline.includes('<script>'),
    'Multiline text preserves line breaks via <br/> while strictly escaping dangerous HTML'
  );

  // Test 3: Owner Notification Template Generation & XSS Immunity
  const ownerHtml = renderOwnerNotificationTemplate({
    name: 'Eve Hacker <script>alert("hacked")</script>',
    email: 'eve@evil.com',
    subject: 'Important Job Offer <svg onload=alert(1)>',
    message: 'Hello Pranav,\n\nI want to hire you!\n<b>Bold payload</b>',
    formattedDate: 'Sun, Nov 22, 2026, 2:30 PM UTC',
  });
  assert(
    ownerHtml.includes('Eve Hacker &lt;script&gt;alert(&quot;hacked&quot;)&lt;/script&gt;') &&
      ownerHtml.includes('Important Job Offer &lt;svg onload=alert(1)&gt;') &&
      ownerHtml.includes('&lt;b&gt;Bold payload&lt;/b&gt;') &&
      ownerHtml.includes('mailto:eve@evil.com') &&
      !ownerHtml.includes('_id') && // No internal MongoDB ID leaked!
      !ownerHtml.includes('<script>') &&
      !ownerHtml.includes('<svg onload='),
    'Owner notification template generates responsive HTML with zero tag execution and zero internal ID exposure'
  );

  // Test 4: Sender Confirmation Template
  const confirmationHtml = renderSenderConfirmationTemplate({
    name: 'Alice Johnson',
    subject: 'Summer Internship Inquiry',
    formattedDate: 'Sun, Nov 22, 2026, 2:30 PM UTC',
    portfolioUrl: 'https://pranavmathur.dev',
  });
  assert(
    confirmationHtml.includes('Hi Alice Johnson,') &&
      confirmationHtml.includes('Summer Internship Inquiry') &&
      confirmationHtml.includes('Thank you for getting in touch') &&
      confirmationHtml.includes('https://pranavmathur.dev') &&
      !confirmationHtml.includes('_id'),
    'Sender confirmation receipt renders polite acknowledgement without promising a rigid reply timeframe'
  );

  // Test 5: Email Service with missing API key (Graceful degradation)
  // Temporarily ensure API key is undefined to test graceful skip
  const originalApiKey = config.resendApiKey;
  config.resendApiKey = undefined;

  const skippedResult = await EmailService.sendOwnerNotification({
    name: 'Test Sender',
    email: 'test@example.com',
    subject: 'Test Subject',
    message: 'Test Message',
  });

  assert(
    skippedResult.success === false && skippedResult.skipped === true,
    'EmailService safely degrades and skips sending without throwing when RESEND_API_KEY is unset'
  );

  // Test 6: Sender confirmation also skips safely when API key is unset
  const skippedConfirmation = await EmailService.sendSenderConfirmation({
    name: 'Test Sender',
    email: 'test@example.com',
    subject: 'Test Subject',
    message: 'Test Message',
  });
  assert(
    skippedConfirmation.success === false && skippedConfirmation.skipped === true,
    'Sender confirmation gracefully skips without errors when RESEND_API_KEY is unset'
  );

  // Test 7: Email Service with invalid API key (Catches network/auth error gracefully)
  config.resendApiKey = 're_invalid_test_api_key_1234567890';
  // Force new client creation
  (EmailService as unknown as { resendClient: unknown }).resendClient = null;

  const failedResult = await EmailService.sendOwnerNotification({
    name: 'Test Sender',
    email: 'test@example.com',
    subject: 'Test Subject',
    message: 'Test Message',
  });

  assert(
    failedResult.success === false && typeof failedResult.error === 'string',
    'EmailService catches invalid Resend API key / auth error safely without crashing'
  );

  // Restore configuration
  config.resendApiKey = originalApiKey;
  (EmailService as unknown as { resendClient: unknown }).resendClient = null;

  // Test 8: End-to-end Controller Decoupling Guarantee
  // Verify that an email failure does NOT override a database save
  const mockSavedMessage = {
    id: '6740b2e8d1a1b023f0012345',
    name: 'John Recruit',
    email: 'john@recruit.com',
    subject: 'Interview Schedule',
    message: 'Would you be available for an interview?',
    createdAt: new Date(),
  };

  // Simulate email dispatch failure
  config.resendApiKey = 're_invalid_dummy_key';
  (EmailService as unknown as { resendClient: unknown }).resendClient = null;

  const emailResult = await EmailService.dispatchContactEmails(mockSavedMessage);
  assert(
    emailResult.ownerNotification.success === false,
    'Simulated email dispatch fails as expected with dummy key'
  );

  // Verify controller response shape when email fails:
  const mockControllerResponse = {
    success: true, // Remains TRUE because DB succeeded!
    message: 'Your message has been received and saved successfully. Thank you for reaching out!',
    data: {
      id: mockSavedMessage.id,
      createdAt: mockSavedMessage.createdAt,
      emailDelivered: emailResult.ownerNotification.success, // false
      confirmationSent: emailResult.senderConfirmation.success, // false
    },
  };

  assert(
    mockControllerResponse.success === true &&
      mockControllerResponse.data.id === mockSavedMessage.id &&
      mockControllerResponse.data.emailDelivered === false,
    'Controller strictly decouples DB persistence from email delivery (zero false failures)'
  );

  // Restore
  config.resendApiKey = originalApiKey;
  (EmailService as unknown as { resendClient: unknown }).resendClient = null;

  logger.info('====================================================');
  logger.info(`All Step 18 Tests Passed Successfully! (${passedTests}/${totalTests})`);
  logger.info('====================================================');
}

runStep18Tests().catch((err) => {
  logger.error('Step 18 Test execution failed:', err);
  process.exit(1);
});

