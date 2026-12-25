import React, { useState, useEffect } from 'react';
import { Mail, Menu, Sparkles } from 'lucide-react';
import { ContactSidebar } from './ContactSidebar';
import { ContactForm } from './ContactForm';
import { ContactInfo } from './ContactInfo';
import { ContactService } from '../../services/contactService';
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

// Module-level persistent draft store to guarantee that form data survives window minimization
let persistentDraft: ContactFormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export const ContactApp: React.FC<ContactAppProps> = ({ className = '' }) => {
  // Form State (supporting optional test parameters for deterministic screenshot verification)
  const [formData, setFormData] = useState<ContactFormData>(() => {
    if (typeof window !== 'undefined') {
      const p = new URLSearchParams(window.location.search);
      if (p.get('contactDemo') === 'filled' || p.get('contactDemo') === 'unconnected') {
        return {
          name: 'Sarah Jenkins',
          email: 'sarah.jenkins@techrecruiters.com',
          subject: 'Software Engineering Opportunity — Summer 2027',
          message:
            'Hello Pranav, I came across your impressive developer portfolio and would love to connect regarding an internship opportunity on our core engineering team.',
        };
      }
    }
    return persistentDraft;
  });

  const [formErrors, setFormErrors] = useState<ContactFormErrors>(() => {
    if (typeof window !== 'undefined') {
      const p = new URLSearchParams(window.location.search);
      if (p.get('contactDemo') === 'errors') {
        return {
          name: 'Full name is required.',
          email: 'Please enter a valid email address (e.g. name@domain.com).',
          subject: 'Subject line is required.',
          message: 'Message content is required.',
        };
      }
    }
    return {};
  });

  const [status, setStatus] = useState<ContactSubmissionStatus>(() => {
    if (typeof window !== 'undefined') {
      const p = new URLSearchParams(window.location.search);
      if (p.get('contactDemo') === 'errors') return 'error';
      if (p.get('contactDemo') === 'unconnected') return 'unconnected';
    }
    return 'idle';
  });

  const [statusMessage, setStatusMessage] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const p = new URLSearchParams(window.location.search);
      if (p.get('contactDemo') === 'errors') {
        return 'Please resolve the highlighted validation errors before sending.';
      }
      if (p.get('contactDemo') === 'unconnected') {
        return 'Backend API (/api/contact) is not yet connected (scheduled for a subsequent backend step). Your inputs have passed validation and are preserved.';
      }
    }
    return '';
  });

  // UI state
  const [activeMailbox, setActiveMailbox] = useState<string>('compose');
  const [mobileTab, setMobileTab] = useState<'compose' | 'info'>('compose');
  const [isSidebarVisible, setIsSidebarVisible] = useState<boolean>(true);

  // Sync draft to module store so minimize/restore never loses inputs
  useEffect(() => {
    persistentDraft = formData;
  }, [formData]);

  // Handle Input Changes
  const handleFieldChange = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Clear specific field error if user is actively typing
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }

    // If previously in error/unconnected state, revert to idle on edit
    if (status === 'error' || status === 'unconnected') {
      setStatus('idle');
      setStatusMessage('');
    }
  };

  // Handle Form Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (status === 'submitting') return;

    setStatus('validating');

    // Run client validation first
    const clientErrors = ContactService.validateForm(formData);
    if (Object.keys(clientErrors).length > 0) {
      setFormErrors(clientErrors);
      setStatus('error');
      setStatusMessage('Please fix the highlighted errors before transmitting your message.');
      return;
    }

    // Ready to submit
    setFormErrors({});
    setStatus('submitting');

    const result = await ContactService.submitMessage(formData);

    if (result.success && result.status === 'delivered') {
      setStatus('success');
      setStatusMessage(result.message);
      // Clear form only on genuine delivery
      const emptyForm = { name: '', email: '', subject: '', message: '' };
      setFormData(emptyForm);
      persistentDraft = emptyForm;
    } else if (result.status === 'unconnected') {
      setStatus('unconnected');
      setStatusMessage(result.message);
      // Form inputs remain preserved!
    } else {
      setStatus('error');
      setStatusMessage(result.message);
      if (result.fieldErrors) {
        setFormErrors(result.fieldErrors);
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

  return (
    <div
      className={`h-full w-full flex flex-col bg-white/95 dark:bg-[#121212] text-slate-800 dark:text-[#F5F5F5] overflow-hidden select-none font-sans ${className}`}
    >
      {/* Top macOS Mail Bar / Sub-header */}
      <header className="h-10 flex-shrink-0 flex items-center justify-between px-3 border-b border-black/10 dark:border-[#2A2A2A] bg-slate-100/80 dark:bg-[#181818] backdrop-blur-md">
        <div className="flex items-center gap-2">
          {/* Toggle sidebar button on medium screens */}
          <button
            type="button"
            onClick={() => setIsSidebarVisible((prev) => !prev)}
            className="p-1 rounded hover:bg-black/5 dark:hover:bg-[#303030] text-slate-500 dark:text-[#8E8E93] hover:text-slate-700 dark:hover:text-[#F5F5F5] transition-colors hidden md:block cursor-pointer"
            title="Toggle Sidebar"
            aria-label="Toggle Sidebar"
          >
            <Menu className="h-3.5 w-3.5" />
          </button>

          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-[#F5F5F5]">
            <Mail className="h-3.5 w-3.5 text-blue-500 dark:text-[#0A84FF]" />
            <span>Compose Message</span>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-[#0A84FF] font-mono text-[10px]">
            <Sparkles className="h-2.5 w-2.5" />
            <span>Apple Mail Style</span>
          </span>
        </div>

        {/* Mobile View Switcher (Compose vs Info) */}
        <div className="flex md:hidden items-center bg-black/5 dark:bg-[#242424] rounded-lg p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setMobileTab('compose')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
              mobileTab === 'compose'
                ? 'bg-white dark:bg-[#1C1C1E] text-blue-600 dark:text-[#0A84FF] shadow-sm'
                : 'text-slate-500 dark:text-[#8E8E93]'
            }`}
          >
            Compose
          </button>
          <button
            type="button"
            onClick={() => setMobileTab('info')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
              mobileTab === 'info'
                ? 'bg-white dark:bg-[#1C1C1E] text-blue-600 dark:text-[#0A84FF] shadow-sm'
                : 'text-slate-500 dark:text-[#8E8E93]'
            }`}
          >
            Info & Socials
          </button>
        </div>
      </header>

      {/* Main Multi-Pane Viewport */}
      <div className="flex-1 flex overflow-hidden">
        {/* 1. Left Sidebar (Visible on desktop when toggled) */}
        {isSidebarVisible && (
          <ContactSidebar
            activeTab={activeMailbox}
            onSelectTab={(tabId) => {
              setActiveMailbox(tabId);
              if (tabId !== 'compose') {
                // If opportunities or inbox selected, switch to info panel on mobile
                setMobileTab('info');
              }
            }}
            className="hidden md:flex"
          />
        )}

        {/* 2. Center Compose Form (Visible on desktop, or mobile when mobileTab === 'compose') */}
        <main
          className={`flex-1 flex flex-col min-w-0 bg-white/60 dark:bg-[#121212] ${
            mobileTab === 'compose' ? 'flex' : 'hidden md:flex'
          }`}
        >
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

        {/* 3. Right Information & Socials Panel (Visible on large screens, or mobile when mobileTab === 'info') */}
        <div
          className={`${
            mobileTab === 'info' ? 'flex flex-1' : 'hidden lg:flex'
          }`}
        >
          <ContactInfo className="w-full lg:w-72" />
        </div>
      </div>
    </div>
  );
};
