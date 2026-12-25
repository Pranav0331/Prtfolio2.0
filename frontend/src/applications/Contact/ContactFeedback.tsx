import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Info, RefreshCw, X } from 'lucide-react';
import type { ContactSubmissionStatus } from '../../types/contact.types';

interface ContactFeedbackProps {
  status: ContactSubmissionStatus;
  message?: string;
  onDismiss?: () => void;
  onReset?: () => void;
}

export const ContactFeedback: React.FC<ContactFeedbackProps> = ({
  status,
  message,
  onDismiss,
  onReset,
}) => {
  if (status === 'idle' || status === 'validating') return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.2 }}
        role={status === 'error' ? 'alert' : 'status'}
        className="w-full mb-3"
      >
        {status === 'submitting' && (
          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs">
            <RefreshCw className="h-4 w-4 animate-spin flex-shrink-0" />
            <span>Validating inputs and transmitting message...</span>
          </div>
        )}

        {status === 'unconnected' && (
          <div className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs">
            <div className="flex items-start gap-2.5">
              <Info className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-amber-900 dark:text-amber-200">
                  Form Validated — Backend Integration Pending
                </p>
                <p className="mt-0.5 text-slate-600 dark:text-[#A1A1AA]">
                  {message ||
                    'All contact form inputs have passed strict client-side validation. Backend database delivery will be connected in a future update. Your entered details have been preserved.'}
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/20 font-medium text-[11px] text-amber-900 dark:text-amber-200">
                    Client Demo Mode Active
                  </span>
                </div>
              </div>
            </div>
            {onDismiss && (
              <button
                type="button"
                onClick={onDismiss}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1"
                aria-label="Dismiss message"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}

        {status === 'error' && (
          <div className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-800 dark:text-rose-300 text-xs">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="h-4 w-4 text-rose-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-rose-900 dark:text-rose-200">
                  Submission Notice
                </p>
                <p className="mt-0.5 text-slate-600 dark:text-[#A1A1AA]">
                  {message || 'Unable to submit your message at this time. Please check your connection and try again.'}
                </p>
              </div>
            </div>
            {onDismiss && (
              <button
                type="button"
                onClick={onDismiss}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1"
                aria-label="Dismiss message"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}

        {status === 'success' && (
          <div className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-emerald-900 dark:text-emerald-200">
                  Message Sent Successfully
                </p>
                <p className="mt-0.5 text-slate-600 dark:text-[#A1A1AA]">
                  {message || 'Thank you for reaching out! Pranav will get back to you shortly.'}
                </p>
                {onReset && (
                  <button
                    type="button"
                    onClick={onReset}
                    className="mt-2 text-blue-600 dark:text-[#0A84FF] hover:underline font-medium text-[11px] cursor-pointer"
                  >
                    Send another message
                  </button>
                )}
              </div>
            </div>
            {onDismiss && (
              <button
                type="button"
                onClick={onDismiss}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1"
                aria-label="Dismiss message"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

