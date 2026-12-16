import React from 'react';
import {
  ArrowDown,
  ArrowRight,
  BellRing,
  Clock,
  Database,
  Globe,
  Layers,
  Mail,
  Server,
  ShieldCheck,
} from 'lucide-react';

/**
 * Responsive system architecture diagram derived strictly from the TaskManager repository.
 */
export const TaskFlowArchitectureDiagram: React.FC = () => {
  return (
    <div
      className="rounded-lg border border-black/10 dark:border-white/10 bg-[#FFFFFF] dark:bg-[#181818] p-5 sm:p-7 space-y-6"
      aria-label="TaskFlow system architecture diagram"
    >
      {/* Core Request Pipeline: Client -> API -> Database */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-3.5 items-stretch">
        {/* 1. Client Layer */}
        <div className="rounded-md border border-emerald-200/80 dark:border-emerald-500/20 bg-emerald-50/40 dark:bg-[#121D19] p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
            <Globe className="h-4 w-4 shrink-0" />
            <span>React 18 Frontend</span>
          </div>
          <div className="space-y-2 text-xs text-[#525252] dark:text-[#C4C4C4]">
            <div className="rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#121212] px-3 py-2">
              SPA Pages &amp; Protected Routes
            </div>
            <div className="rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#121212] px-3 py-2">
              Axios API Layer (60s TTL &amp; Session Cache)
            </div>
            <div className="rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#121212] px-3 py-2">
              Service Worker (<code className="font-mono">/sw.js</code>) &amp; PushManager
            </div>
          </div>
        </div>

        {/* Arrow 1 */}
        <div className="flex items-center justify-center text-[#737373] dark:text-[#8E8E8E] py-1 md:py-0">
          <ArrowDown className="h-4 w-4 md:hidden" />
          <ArrowRight className="hidden md:block h-4 w-4" />
        </div>

        {/* 2. Express API Layer */}
        <div className="rounded-md border border-black/[0.08] dark:border-white/[0.08] bg-[#F8F8F7] dark:bg-[#141414] p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#171717] dark:text-[#F5F5F5]">
            <Server className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>Express REST API</span>
          </div>
          <div className="space-y-2 text-xs text-[#525252] dark:text-[#C4C4C4]">
            <div className="rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2 flex items-center gap-2">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>JWT Auth &amp; express-validator</span>
            </div>
            <div className="rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2 flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 text-[#737373] shrink-0" />
              <span>Controllers: auth, task, note, push</span>
            </div>
            <div className="rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2">
              Centralized Error &amp; 404 Middleware
            </div>
          </div>
        </div>

        {/* Arrow 2 */}
        <div className="flex items-center justify-center text-[#737373] dark:text-[#8E8E8E] py-1 md:py-0">
          <ArrowDown className="h-4 w-4 md:hidden" />
          <ArrowRight className="hidden md:block h-4 w-4" />
        </div>

        {/* 3. Database Layer */}
        <div className="rounded-md border border-black/[0.08] dark:border-white/[0.08] bg-[#F8F8F7] dark:bg-[#141414] p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#171717] dark:text-[#F5F5F5]">
            <Database className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>MongoDB Atlas + Mongoose</span>
          </div>
          <div className="space-y-2 text-xs text-[#525252] dark:text-[#C4C4C4]">
            <div className="rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2">
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">Task</strong> &amp; embedded <code className="font-mono">subtasks[]</code>
            </div>
            <div className="rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2">
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">User</strong>, <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">Note</strong>, <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">Otp</strong> (TTL)
            </div>
            <div className="rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2">
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">PushSubscription</strong> (multi-device)
            </div>
          </div>
        </div>
      </div>

      {/* Supporting Email & Background Reminder Integrations */}
      <div className="border-t border-black/[0.08] dark:border-white/[0.08] pt-5 space-y-3">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
          Supporting Email &amp; Background Reminder Services
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-md border border-black/[0.07] dark:border-white/[0.08] bg-[#F8F8F7] dark:bg-[#141414] p-3.5 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#171717] dark:text-[#F5F5F5]">
              <Mail className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Brevo Transactional API</span>
            </div>
            <p className="text-xs text-[#525252] dark:text-[#A3A3A3] leading-relaxed">
              Dispatches registration OTP codes and password reset emails over HTTPS (<code className="font-mono">v3/smtp/email</code>).
            </p>
          </div>

          <div className="rounded-md border border-black/[0.07] dark:border-white/[0.08] bg-[#F8F8F7] dark:bg-[#141414] p-3.5 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#171717] dark:text-[#F5F5F5]">
              <Clock className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Node Cron Reminder Job</span>
            </div>
            <p className="text-xs text-[#525252] dark:text-[#A3A3A3] leading-relaxed">
              Scans MongoDB every 15 minutes for tasks and subtasks due within 24h or overdue.
            </p>
          </div>

          <div className="rounded-md border border-black/[0.07] dark:border-white/[0.08] bg-[#F8F8F7] dark:bg-[#141414] p-3.5 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#171717] dark:text-[#F5F5F5]">
              <BellRing className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Web Push Service (VAPID)</span>
            </div>
            <p className="text-xs text-[#525252] dark:text-[#A3A3A3] leading-relaxed">
              Signs encrypted push payloads with <code className="font-mono">web-push</code> and removes expired <code className="font-mono">404/410</code> endpoints.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskFlowArchitectureDiagram;
