import React from 'react';
import { Mail, Edit3, Inbox, Briefcase, MapPin, CheckCircle2 } from 'lucide-react';
import { CONTACT_CONFIG, CONTACT_MAILBOXES } from '../../data/contact';

interface ContactSidebarProps {
  activeTab: string;
  onSelectTab: (tabId: string) => void;
  className?: string;
}

export const ContactSidebar: React.FC<ContactSidebarProps> = ({
  activeTab,
  onSelectTab,
  className = '',
}) => {
  return (
    <aside
      aria-label="Mailboxes Sidebar"
      className={`w-56 flex-shrink-0 flex flex-col justify-between border-r border-black/10 dark:border-[#2A2A2A] bg-slate-50/70 dark:bg-[#181818] backdrop-blur-md p-3 select-none text-xs ${className}`}
    >
      <div className="space-y-4">
        {/* App Title Header */}
        <div className="flex items-center gap-2.5 px-2 py-1.5">
          <div className="h-7 w-7 rounded-lg bg-blue-500/20 text-blue-500 dark:text-[#0A84FF] flex items-center justify-center ring-1 ring-blue-500/30">
            <Mail className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-semibold text-slate-800 dark:text-[#F5F5F5] text-xs">
              Mail Compose
            </h2>
            <p className="text-[10px] text-slate-400 dark:text-[#8E8E93]">macOS Mail</p>
          </div>
        </div>

        {/* Mailbox navigation */}
        <div className="space-y-1">
          <div className="px-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-[#8E8E93] mb-1">
            Mailboxes
          </div>
          {CONTACT_MAILBOXES.map((item) => {
            const isActive = activeTab === item.id;
            const Icon =
              item.icon === 'Edit3'
                ? Edit3
                : item.icon === 'Inbox'
                ? Inbox
                : Briefcase;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-blue-500 dark:bg-[#0A84FF] text-white font-medium shadow-sm'
                    : 'text-slate-600 dark:text-[#A1A1AA] hover:bg-black/5 dark:hover:bg-[#303030]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon
                    className={`h-3.5 w-3.5 ${
                      isActive ? 'text-white' : 'text-slate-400 dark:text-[#8E8E93]'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                {item.count !== undefined && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-black/5 dark:bg-[#242424] text-slate-500 dark:text-[#A1A1AA]'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Account Info Footprint */}
      <div className="pt-3 border-t border-black/5 dark:border-[#2A2A2A] space-y-2 px-1">
        <div className="flex items-center gap-2 text-slate-700 dark:text-[#F5F5F5]">
          <div className="h-6 w-6 rounded-full bg-blue-500/20 text-blue-500 dark:text-[#0A84FF] flex items-center justify-center font-bold text-[10px]">
            PM
          </div>
          <div className="min-w-0 flex-1">
            <div className="font-medium text-[11px] truncate">{CONTACT_CONFIG.recipientName}</div>
            <div className="text-[10px] text-slate-400 dark:text-[#8E8E93] flex items-center gap-1">
              <MapPin className="h-2.5 w-2.5" />
              <span>{CONTACT_CONFIG.location}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 text-[10px] text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-md border border-emerald-500/20">
          <CheckCircle2 className="h-3 w-3 flex-shrink-0" />
          <span className="truncate">Open for opportunities</span>
        </div>
      </div>
    </aside>
  );
};

