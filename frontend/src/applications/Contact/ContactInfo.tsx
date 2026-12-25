import React, { useState } from 'react';
import { Copy, Check, MapPin, Briefcase, UserCheck } from 'lucide-react';
import { CONTACT_CONFIG } from '../../data/contact';
import { PROFILE_DATA } from '../../data/profile';
import { ProfileAvatar } from '../../components/shared/ProfileAvatar';
import { SocialProfiles } from './SocialProfiles';

interface ContactInfoProps {
  className?: string;
}

export const ContactInfo: React.FC<ContactInfoProps> = ({ className = '' }) => {
  const [copied, setCopied] = useState(false);
  const email = CONTACT_CONFIG.recipientEmail?.trim();
  const hasValidEmail = Boolean(email && email.includes('@'));

  const handleCopyEmail = async () => {
    if (!hasValidEmail) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback
      setCopied(false);
    }
  };

  return (
    <aside
      aria-label="Contact Coordinates and Information"
      className={`w-72 flex-shrink-0 flex flex-col justify-between border-l border-black/10 dark:border-[#2A2A2A] bg-slate-50/50 dark:bg-[#181818] p-4 select-none overflow-y-auto ${className}`}
    >
      <div className="space-y-4">
        {/* Recipient Card */}
        <div className="p-3.5 rounded-2xl bg-white/70 dark:bg-[#1C1C1E] border border-black/5 dark:border-[#383838] shadow-sm space-y-2.5">
          <div className="flex items-center gap-3">
            <ProfileAvatar
              fallbackInitials={PROFILE_DATA.avatar.fallbackInitials}
              className="h-10 w-10 rounded-xl shadow-md shrink-0 ring-1 ring-black/10 dark:ring-[#383838]"
              fallbackTextClassName="text-sm"
            />
            <div>
              <h3 className="font-semibold text-sm text-slate-800 dark:text-[#F5F5F5]">
                {CONTACT_CONFIG.recipientName}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-[#A1A1AA]">
                Software Developer
              </p>
            </div>
          </div>

          <div className="pt-2 border-t border-black/5 dark:border-[#2A2A2A] space-y-2 text-xs">
            <div className="flex items-center gap-2 text-slate-600 dark:text-[#A1A1AA]">
              <MapPin className="h-3.5 w-3.5 text-blue-500 dark:text-[#0A84FF] flex-shrink-0" />
              <span>Location: <strong className="font-medium text-slate-800 dark:text-[#F5F5F5]">{CONTACT_CONFIG.location}</strong></span>
            </div>

            <div className="flex items-start gap-2 text-slate-600 dark:text-[#A1A1AA]">
              <Briefcase className="h-3.5 w-3.5 text-blue-500 dark:text-[#0A84FF] flex-shrink-0 mt-0.5" />
              <span className="leading-snug">
                Status: <span className="font-medium text-emerald-600 dark:text-emerald-400">{CONTACT_CONFIG.availabilityStatus}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Direct Email Card */}
        <div className="p-3.5 rounded-2xl bg-white/70 dark:bg-[#1C1C1E] border border-black/5 dark:border-[#383838] shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 dark:text-[#8E8E93] font-medium">Direct Email</span>
            {hasValidEmail && (
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 font-medium">
                Verified
              </span>
            )}
          </div>

          {hasValidEmail ? (
            <>
              <div className="font-mono text-xs text-blue-600 dark:text-cyan-400 font-semibold break-all">
                {email}
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-blue-600/10 hover:bg-blue-600/20 text-blue-700 dark:text-blue-300 border border-blue-500/20 text-xs font-medium transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                      Email Copied!
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>
            </>
          ) : (
            <div className="text-xs text-slate-400 italic">
              Email address available upon request.
            </div>
          )}
        </div>

        {/* Social Profiles Section */}
        <SocialProfiles />
      </div>

      {/* Footer prompt */}
      <div className="pt-3 border-t border-black/5 dark:border-[#2A2A2A] text-[11px] text-slate-400 dark:text-[#8E8E93] flex items-center gap-1.5 justify-center">
        <UserCheck className="h-3.5 w-3.5 text-blue-500" />
        <span>Response expected within 24 hours</span>
      </div>
    </aside>
  );
};
