import React, { useState, useEffect, useRef } from 'react';
import { Mail, Copy, Check } from 'lucide-react';
import { ContactForm } from './ContactForm';
import { ContactService } from '../../services/contactService';
import { CONTACT_CONFIG } from '../../data/contact';
import { PROFILE_DATA } from '../../data/profile';
import { SocialIcon } from '../../components/shared/SocialIcon';
import type {
  ContactFormData,
  ContactFormErrors,
  ContactSubmissionStatus,
} from '../../types/contact.types';

interface ContactAppProps {
  className?: string;
  isOpen?: boolean;
  onClose?: () => void;
  embedded?: boolean;
}

// Persistent draft ensures inputs survive theme changes and window minimize/restore
let persistentDraft: ContactFormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const FIELD_ORDER: Array<keyof ContactFormData> = ['name', 'email', 'subject', 'message'];

const FIELD_ELEMENT_IDS: Record<keyof ContactFormData, string> = {
  name: 'contact-name',
  email: 'contact-email',
  subject: 'contact-subject',
  message: 'contact-message',
};

export const ContactApp: React.FC<ContactAppProps> = ({ className = '' }) => {
  const [formData, setFormData] = useState<ContactFormData>(() => persistentDraft);
  const [formErrors, setFormErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<ContactSubmissionStatus>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    persistentDraft = formData;
  }, [formData]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const recipientEmail = CONTACT_CONFIG.recipientEmail.trim();

  const focusFirstInvalidField = (errors: ContactFormErrors) => {
    const firstKey = FIELD_ORDER.find((field) => Boolean(errors[field]));
    if (!firstKey) return;
    window.requestAnimationFrame(() => {
      document.getElementById(FIELD_ELEMENT_IDS[firstKey])?.focus();
    });
  };

  const handleCopyEmail = async () => {
    if (!recipientEmail) return;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(recipientEmail);
      } else {
        const helper = document.createElement('textarea');
        helper.value = recipientEmail;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }

      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleFieldChange = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (formErrors[field]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }

    if (status === 'error' || status === 'unconnected') {
      setStatus('idle');
      setStatusMessage('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;

    setStatus('validating');

    const clientErrors = ContactService.validateForm(formData);
    if (Object.keys(clientErrors).length > 0) {
      setFormErrors(clientErrors);
      setStatus('error');
      setStatusMessage('Please fix the highlighted fields before sending your message.');
      focusFirstInvalidField(clientErrors);
      return;
    }

    setFormErrors({});
    setStatus('submitting');

    const result = await ContactService.submitMessage(formData);

    if (result.success && result.status === 'delivered') {
      setStatus('success');
      setStatusMessage(result.message);
      const emptyForm: ContactFormData = { name: '', email: '', subject: '', message: '' };
      setFormData(emptyForm);
      persistentDraft = emptyForm;
    } else if (result.status === 'unconnected') {
      setStatus('unconnected');
      setStatusMessage(result.message);
    } else {
      setStatus('error');
      setStatusMessage(result.message);
      if (result.fieldErrors) {
        setFormErrors(result.fieldErrors);
        focusFirstInvalidField(result.fieldErrors);
      }
    }
  };

  const handleDismissFeedback = () => {
    setStatus('idle');
    setStatusMessage('');
  };

  const handleResetFeedback = () => {
    setStatus('idle');
    setStatusMessage('');
  };

  const activeSocialLinks = PROFILE_DATA.socialLinks.filter(
    (item) => item.url && item.url !== '#' && !item.disabled
  );

  return (
    <div
      className={`h-full w-full overflow-y-auto overflow-x-hidden bg-[#FBFBFD] dark:bg-[#121212] text-slate-900 dark:text-[#F5F5F5] font-sans transition-colors ${className}`}
    >
      <div className="mx-auto w-full max-w-[540px] px-4 py-5 sm:px-7 sm:py-6 flex flex-col gap-5">
        {/* 1. Contact Header & Compact Email Row */}
        <header className="space-y-3">
          <div className="space-y-1.5">
            <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 dark:text-[#F5F5F5]">
              Let&apos;s Connect
            </h1>
            <p className="text-sm text-slate-600 dark:text-[#A1A1AA] leading-relaxed">
              Have an opportunity, project idea, or just want to say hello? I&apos;d love to hear
              from you.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-black/[0.08] dark:border-[#383838] bg-white dark:bg-[#1C1C1E] px-3.5 py-2.5 shadow-xs">
            <a
              href={`mailto:${recipientEmail}`}
              className="inline-flex items-center gap-2.5 min-w-0 text-xs sm:text-sm font-medium text-slate-800 dark:text-[#F5F5F5] hover:text-blue-600 dark:hover:text-[#0A84FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/30 dark:focus-visible:ring-[#0A84FF]/30 rounded-md"
              aria-label={`Email ${recipientEmail}`}
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-[#0A84FF]">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="break-all sm:break-normal select-text">{recipientEmail}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={copied ? 'Email address copied' : `Copy email address ${recipientEmail}`}
              className="inline-flex items-center justify-center gap-1.5 min-h-[34px] px-3 py-1.5 rounded-lg border border-black/[0.08] dark:border-[#383838] bg-slate-50 hover:bg-slate-100 dark:bg-[#242424] dark:hover:bg-[#303030] text-xs font-medium text-slate-700 dark:text-[#F5F5F5] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/30 dark:focus-visible:ring-[#0A84FF]/30"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-slate-500 dark:text-[#A1A1AA]" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>

            <span className="sr-only" role="status" aria-live="polite">
              {copied ? `Copied ${recipientEmail} to clipboard.` : ''}
            </span>
          </div>
        </header>

        {/* 2. Contact Form */}
        <main className="min-w-0">
          <ContactForm
            formData={formData}
            formErrors={formErrors}
            status={status}
            statusMessage={statusMessage}
            onChange={handleFieldChange}
            onSubmit={handleSubmit}
            onDismissFeedback={handleDismissFeedback}
            onResetFeedback={handleResetFeedback}
          />
        </main>

        {/* 3. Compact Social Links Footer */}
        <footer className="pt-4 border-t border-black/[0.08] dark:border-[#2A2A2A] flex flex-col items-center gap-3 text-center">
          <nav aria-label="Social profiles" className="flex flex-wrap items-center justify-center gap-2">
            {activeSocialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                title={link.tooltip || link.name}
                aria-label={link.name}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/[0.08] dark:border-[#383838] bg-white dark:bg-[#1C1C1E] text-slate-600 dark:text-[#A1A1AA] hover:text-blue-600 dark:hover:text-[#0A84FF] hover:bg-slate-50 dark:hover:bg-[#303030] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/30 dark:focus-visible:ring-[#0A84FF]/30"
              >
                <SocialIcon type={link.id} className="h-4 w-4" />
              </a>
            ))}
          </nav>

          <p className="text-xs text-slate-500 dark:text-[#8E8E93]">
            Open to internships and development opportunities
          </p>
        </footer>
      </div>
    </div>
  );
};
