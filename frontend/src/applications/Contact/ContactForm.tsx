import React, { useRef } from 'react';
import { Send, User, Mail, Tag, MessageSquare, AlertCircle } from 'lucide-react';
import type {
  ContactFormData,
  ContactFormErrors,
  ContactSubmissionStatus,
} from '../../types/contact.types';
import { CONTACT_CONFIG, CONTACT_LIMITS } from '../../data/contact';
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

  // Handle Ctrl+Enter or Cmd+Enter to send
  const handleKeyDown = (e: React.KeyboardEvent) => {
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

  return (
    <div className={`flex flex-col h-full overflow-y-auto p-4 md:p-6 select-text ${className}`}>
      {/* Welcome & Intro */}
      <div className="mb-4">
        <h2 className="text-base md:text-lg font-bold text-slate-800 dark:text-[#F5F5F5] flex items-center gap-2">
          <span>New Message</span>
          <span className="text-xs font-normal text-slate-400 dark:text-[#8E8E93]">
            to {CONTACT_CONFIG.recipientName}
          </span>
        </h2>
        <p className="text-xs text-slate-500 dark:text-[#A1A1AA] mt-1">
          Have an internship inquiry, project collaboration, or just want to say hi? Fill out the fields below.
        </p>
      </div>

      {/* Inline Feedback Banner */}
      <ContactFeedback
        status={status}
        message={statusMessage}
        onDismiss={onDismissFeedback}
        onReset={onResetFeedback}
      />

      {/* macOS Mail Composition Form */}
      <form
        ref={formRef}
        onSubmit={onSubmit}
        onKeyDown={handleKeyDown}
        noValidate
        className="flex-1 flex flex-col space-y-3"
      >
        {/* Recipient Field (Read-only macOS Token) */}
        <div className="flex items-center gap-2 pb-2 border-b border-black/10 dark:border-[#2A2A2A] text-xs">
          <span className="w-14 text-slate-400 dark:text-[#8E8E93] font-medium">To:</span>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-[#0A84FF] border border-blue-500/20 font-medium text-xs">
            <User className="h-3 w-3" />
            <span>{CONTACT_CONFIG.recipientName}</span>
            {CONTACT_CONFIG.recipientEmail && (
              <span className="text-[10px] text-slate-400 dark:text-[#8E8E93] font-mono hidden sm:inline">
                &lt;{CONTACT_CONFIG.recipientEmail}&gt;
              </span>
            )}
          </div>
        </div>

        {/* Sender Name & Email Row (Grid on tablet/desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2 border-b border-black/10 dark:border-[#2A2A2A]">
          {/* Full Name */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="contact-name"
                className="flex items-center gap-1.5 font-medium text-slate-700 dark:text-[#F5F5F5]"
              >
                <User className="h-3.5 w-3.5 text-slate-400 dark:text-[#8E8E93]" />
                <span>Full Name</span>
                <span className="text-rose-500">*</span>
              </label>
              <span className="text-[10px] text-slate-400 dark:text-[#8E8E93]">
                {formData.name.length}/{CONTACT_LIMITS.nameMaxLength}
              </span>
            </div>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              disabled={isSubmitting}
              maxLength={CONTACT_LIMITS.nameMaxLength}
              placeholder="Your full name"
              value={formData.name}
              onChange={(e) => onChange('name', e.target.value)}
              aria-invalid={Boolean(formErrors.name)}
              aria-describedby={formErrors.name ? 'contact-name-error' : undefined}
              className={`w-full px-3 py-1.5 rounded-lg text-xs bg-white dark:bg-[#2C2C2E] text-slate-800 dark:text-[#F5F5F5] placeholder:text-slate-400 dark:placeholder:text-[#8E8E93] border transition-all duration-150 outline-none ${
                formErrors.name
                  ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/20'
                  : 'border-black/10 dark:border-[#383838] focus:border-blue-500 dark:focus:border-[#0A84FF] focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-[#0A84FF]/20'
              }`}
            />
            {formErrors.name && (
              <p
                id="contact-name-error"
                role="alert"
                className="text-[11px] text-rose-500 flex items-center gap-1 mt-0.5"
              >
                <AlertCircle className="h-3 w-3 flex-shrink-0" />
                <span>{formErrors.name}</span>
              </p>
            )}
          </div>

          {/* Email Address */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="contact-email"
                className="flex items-center gap-1.5 font-medium text-slate-700 dark:text-[#F5F5F5]"
              >
                <Mail className="h-3.5 w-3.5 text-slate-400 dark:text-[#8E8E93]" />
                <span>Email Address</span>
                <span className="text-rose-500">*</span>
              </label>
              <span className="text-[10px] text-slate-400 dark:text-[#8E8E93]">
                {formData.email.length}/{CONTACT_LIMITS.emailMaxLength}
              </span>
            </div>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              disabled={isSubmitting}
              maxLength={CONTACT_LIMITS.emailMaxLength}
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) => onChange('email', e.target.value)}
              aria-invalid={Boolean(formErrors.email)}
              aria-describedby={formErrors.email ? 'contact-email-error' : undefined}
              className={`w-full px-3 py-1.5 rounded-lg text-xs bg-white dark:bg-[#2C2C2E] text-slate-800 dark:text-[#F5F5F5] placeholder:text-slate-400 dark:placeholder:text-[#8E8E93] border transition-all duration-150 outline-none ${
                formErrors.email
                  ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/20'
                  : 'border-black/10 dark:border-[#383838] focus:border-blue-500 dark:focus:border-[#0A84FF] focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-[#0A84FF]/20'
              }`}
            />
            {formErrors.email && (
              <p
                id="contact-email-error"
                role="alert"
                className="text-[11px] text-rose-500 flex items-center gap-1 mt-0.5"
              >
                <AlertCircle className="h-3 w-3 flex-shrink-0" />
                <span>{formErrors.email}</span>
              </p>
            )}
          </div>
        </div>

        {/* Subject Line */}
        <div className="space-y-1 pb-2 border-b border-black/10 dark:border-[#2A2A2A]">
          <div className="flex items-center justify-between text-xs">
            <label
              htmlFor="contact-subject"
              className="flex items-center gap-1.5 font-medium text-slate-700 dark:text-[#F5F5F5]"
            >
              <Tag className="h-3.5 w-3.5 text-slate-400 dark:text-[#8E8E93]" />
              <span>Subject</span>
              <span className="text-rose-500">*</span>
            </label>
            <span className="text-[10px] text-slate-400 dark:text-[#8E8E93]">
              {formData.subject.length}/{CONTACT_LIMITS.subjectMaxLength}
            </span>
          </div>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            disabled={isSubmitting}
            maxLength={CONTACT_LIMITS.subjectMaxLength}
            placeholder="e.g. Internship Opportunity / Collaboration Proposal"
            value={formData.subject}
            onChange={(e) => onChange('subject', e.target.value)}
            aria-invalid={Boolean(formErrors.subject)}
            aria-describedby={formErrors.subject ? 'contact-subject-error' : undefined}
            className={`w-full px-3 py-1.5 rounded-lg text-xs bg-white dark:bg-[#2C2C2E] text-slate-800 dark:text-[#F5F5F5] placeholder:text-slate-400 dark:placeholder:text-[#8E8E93] border transition-all duration-150 outline-none ${
              formErrors.subject
                ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/20'
                : 'border-black/10 dark:border-[#383838] focus:border-blue-500 dark:focus:border-[#0A84FF] focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-[#0A84FF]/20'
            }`}
          />
          {formErrors.subject && (
            <p
              id="contact-subject-error"
              role="alert"
              className="text-[11px] text-rose-500 flex items-center gap-1 mt-0.5"
            >
              <AlertCircle className="h-3 w-3 flex-shrink-0" />
              <span>{formErrors.subject}</span>
            </p>
          )}
        </div>

        {/* Message Area */}
        <div className="flex-1 flex flex-col min-h-[140px] space-y-1">
          <div className="flex items-center justify-between text-xs">
            <label
              htmlFor="contact-message"
              className="flex items-center gap-1.5 font-medium text-slate-700 dark:text-[#F5F5F5]"
            >
              <MessageSquare className="h-3.5 w-3.5 text-slate-400 dark:text-[#8E8E93]" />
              <span>Message</span>
              <span className="text-rose-500">*</span>
            </label>
            <span
              className={`text-[10px] font-mono ${
                isMessageOverLimit
                  ? 'text-rose-500 font-bold'
                  : isMessageNearLimit
                  ? 'text-amber-500'
                  : 'text-slate-400 dark:text-[#8E8E93]'
              }`}
            >
              {messageLength} / {CONTACT_LIMITS.messageMaxLength}
            </span>
          </div>

          <textarea
            id="contact-message"
            name="message"
            rows={6}
            disabled={isSubmitting}
            maxLength={CONTACT_LIMITS.messageMaxLength}
            placeholder="Type your message here... Share details about the project, role, or inquiry."
            value={formData.message}
            onChange={(e) => onChange('message', e.target.value)}
            aria-invalid={Boolean(formErrors.message)}
            aria-describedby={formErrors.message ? 'contact-message-error' : undefined}
            className={`w-full flex-1 min-h-[130px] p-3 rounded-xl text-xs bg-white dark:bg-[#2C2C2E] text-slate-800 dark:text-[#F5F5F5] placeholder:text-slate-400 dark:placeholder:text-[#8E8E93] border resize-y transition-all duration-150 outline-none leading-relaxed ${
              formErrors.message
                ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/20'
                : 'border-black/10 dark:border-[#383838] focus:border-blue-500 dark:focus:border-[#0A84FF] focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-[#0A84FF]/20'
            }`}
          />
          {formErrors.message && (
            <p
              id="contact-message-error"
              role="alert"
              className="text-[11px] text-rose-500 flex items-center gap-1 mt-0.5"
            >
              <AlertCircle className="h-3 w-3 flex-shrink-0" />
              <span>{formErrors.message}</span>
            </p>
          )}
        </div>

        {/* Form Action Controls */}
        <div className="pt-2 flex items-center justify-between border-t border-black/10 dark:border-[#2A2A2A]">
          <div className="text-[11px] text-slate-400 dark:text-[#8E8E93] hidden sm:block">
            <span>Shortcut: </span>
            <kbd className="px-1.5 py-0.5 rounded bg-black/5 dark:bg-[#242424] text-slate-600 dark:text-[#A1A1AA] border border-transparent dark:border-[#383838] font-mono text-[10px]">
              ⌘ + Return
            </kbd>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-semibold text-white shadow-md transition-all duration-200 cursor-pointer ${
                isSubmitting
                  ? 'bg-blue-400 cursor-wait opacity-80'
                  : 'bg-blue-600 hover:bg-blue-500 dark:bg-[#0A84FF] dark:hover:bg-[#0071E3] active:scale-95 shadow-blue-500/25 hover:shadow-blue-500/40'
              }`}
            >
              <Send className={`h-3.5 w-3.5 ${isSubmitting ? 'animate-pulse' : ''}`} />
              <span>{isSubmitting ? 'Transmitting...' : 'Send Message'}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

