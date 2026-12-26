import React, { useRef } from 'react';
import { Send, AlertCircle } from 'lucide-react';
import type {
  ContactFormData,
  ContactFormErrors,
  ContactSubmissionStatus,
} from '../../types/contact.types';
import { CONTACT_LIMITS } from '../../data/contact';
import { ContactFeedback } from './ContactFeedback';

interface ContactFormProps {
  formData: ContactFormData;
  formErrors: ContactFormErrors;
  status: ContactSubmissionStatus;
  statusMessage?: string;
  onChange: (field: keyof ContactFormData, value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onDismissFeedback?: () => void;
  onResetFeedback?: () => void;
  className?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  formData,
  formErrors,
  status,
  statusMessage,
  onChange,
  onSubmit,
  onDismissFeedback,
  onResetFeedback,
  className = '',
}) => {
  const formRef = useRef<HTMLFormElement>(null);
  const isSubmitting = status === 'submitting';

  // Support Cmd/Ctrl + Enter keyboard shortcut while respecting IME composition
  const handleKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
    if (e.nativeEvent.isComposing) return;
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      if (!isSubmitting) {
        formRef.current?.requestSubmit();
      }
    }
  };

  const messageLength = formData.message.length;
  const isMessageNearLimit = messageLength > CONTACT_LIMITS.messageMaxLength * 0.9;
  const isMessageOverLimit = messageLength > CONTACT_LIMITS.messageMaxLength;

  const baseInputClasses =
    'w-full min-h-[42px] px-3.5 py-2 rounded-xl text-base sm:text-sm bg-white dark:bg-[#2C2C2E] text-slate-900 dark:text-[#F5F5F5] placeholder:text-slate-400 dark:placeholder:text-[#8E8E93] border transition-colors duration-150 outline-none focus-visible:ring-2';

  const getBorderClasses = (hasError: boolean) =>
    hasError
      ? 'border-rose-500 focus-visible:border-rose-500 focus-visible:ring-rose-500/25'
      : 'border-black/10 dark:border-[#383838] hover:border-black/20 dark:hover:border-[#4A4A4D] focus-visible:border-blue-600 dark:focus-visible:border-[#0A84FF] focus-visible:ring-blue-600/20 dark:focus-visible:ring-[#0A84FF]/25';

  return (
    <div className={`w-full select-text ${className}`}>
      <ContactFeedback
        status={status}
        message={statusMessage}
        onDismiss={onDismissFeedback}
        onReset={onResetFeedback}
      />

      <form
        ref={formRef}
        onSubmit={onSubmit}
        onKeyDown={handleKeyDown}
        noValidate
        className="flex flex-col gap-4"
      >
        {/* Full Name + Email Address (side-by-side on desktop, stacked on mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="min-w-0 space-y-1.5">
            <label
              htmlFor="contact-name"
              className="flex items-center gap-1 text-xs font-medium text-slate-700 dark:text-[#F5F5F5]"
            >
              <span>Full Name</span>
              <span className="text-rose-500" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              enterKeyHint="next"
              disabled={isSubmitting}
              minLength={CONTACT_LIMITS.nameMinLength}
              maxLength={CONTACT_LIMITS.nameMaxLength}
              placeholder="Your full name"
              value={formData.name}
              onChange={(e) => onChange('name', e.target.value)}
              aria-invalid={Boolean(formErrors.name)}
              aria-describedby={formErrors.name ? 'contact-name-error' : undefined}
              className={`${baseInputClasses} ${getBorderClasses(Boolean(formErrors.name))}`}
            />
            {formErrors.name && (
              <p
                id="contact-name-error"
                className="text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{formErrors.name}</span>
              </p>
            )}
          </div>

          <div className="min-w-0 space-y-1.5">
            <label
              htmlFor="contact-email"
              className="flex items-center gap-1 text-xs font-medium text-slate-700 dark:text-[#F5F5F5]"
            >
              <span>Email Address</span>
              <span className="text-rose-500" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              disabled={isSubmitting}
              maxLength={CONTACT_LIMITS.emailMaxLength}
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) => onChange('email', e.target.value)}
              aria-invalid={Boolean(formErrors.email)}
              aria-describedby={formErrors.email ? 'contact-email-error' : undefined}
              className={`${baseInputClasses} ${getBorderClasses(Boolean(formErrors.email))}`}
            />
            {formErrors.email && (
              <p
                id="contact-email-error"
                className="text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{formErrors.email}</span>
              </p>
            )}
          </div>
        </div>

        {/* Subject (Full Width) */}
        <div className="min-w-0 space-y-1.5">
          <label
            htmlFor="contact-subject"
            className="flex items-center gap-1 text-xs font-medium text-slate-700 dark:text-[#F5F5F5]"
          >
            <span>Subject</span>
            <span className="text-rose-500" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            enterKeyHint="next"
            disabled={isSubmitting}
            minLength={CONTACT_LIMITS.subjectMinLength}
            maxLength={CONTACT_LIMITS.subjectMaxLength}
            placeholder="What is this regarding?"
            value={formData.subject}
            onChange={(e) => onChange('subject', e.target.value)}
            aria-invalid={Boolean(formErrors.subject)}
            aria-describedby={formErrors.subject ? 'contact-subject-error' : undefined}
            className={`${baseInputClasses} ${getBorderClasses(Boolean(formErrors.subject))}`}
          />
          {formErrors.subject && (
            <p
              id="contact-subject-error"
              className="text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{formErrors.subject}</span>
            </p>
          )}
        </div>

        {/* Message (Full Width) */}
        <div className="min-w-0 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="contact-message"
              className="flex items-center gap-1 text-xs font-medium text-slate-700 dark:text-[#F5F5F5]"
            >
              <span>Message</span>
              <span className="text-rose-500" aria-hidden="true">*</span>
            </label>
            <span
              className={`text-[11px] font-mono tabular-nums ${
                isMessageOverLimit
                  ? 'text-rose-600 dark:text-rose-400 font-semibold'
                  : isMessageNearLimit
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-slate-400 dark:text-[#8E8E93]'
              }`}
            >
              {messageLength} / {CONTACT_LIMITS.messageMaxLength}
            </span>
          </div>

          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            disabled={isSubmitting}
            minLength={CONTACT_LIMITS.messageMinLength}
            maxLength={CONTACT_LIMITS.messageMaxLength}
            placeholder="Share details about your project, role, or message..."
            value={formData.message}
            onChange={(e) => onChange('message', e.target.value)}
            aria-invalid={Boolean(formErrors.message)}
            aria-describedby={formErrors.message ? 'contact-message-error' : undefined}
            className={`w-full min-h-[124px] px-3.5 py-2.5 rounded-xl text-base sm:text-sm bg-white dark:bg-[#2C2C2E] text-slate-900 dark:text-[#F5F5F5] placeholder:text-slate-400 dark:placeholder:text-[#8E8E93] border resize-y leading-relaxed transition-colors duration-150 outline-none focus-visible:ring-2 ${getBorderClasses(
              Boolean(formErrors.message)
            )}`}
          />
          {formErrors.message && (
            <p
              id="contact-message-error"
              className="text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{formErrors.message}</span>
            </p>
          )}
        </div>

        {/* Full-Width Primary Submit Button */}
        <div className="pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            aria-keyshortcuts="Meta+Enter Control+Enter"
            className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600 dark:focus-visible:ring-[#0A84FF] dark:focus-visible:ring-offset-[#121212] ${
              isSubmitting
                ? 'bg-blue-500/80 dark:bg-[#0A84FF]/70 cursor-wait'
                : 'bg-blue-600 hover:bg-blue-700 dark:bg-[#0A84FF] dark:hover:bg-[#0071E3] active:scale-[0.99] shadow-sm'
            }`}
          >
            <Send className={`h-4 w-4 ${isSubmitting ? 'animate-pulse' : ''}`} aria-hidden="true" />
            <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
