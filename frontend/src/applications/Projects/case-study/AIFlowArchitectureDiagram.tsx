import React from 'react';
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Bot,
  Database,
  FileCheck2,
  Globe,
  Server,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';

/**
 * Lightweight, responsive architecture diagram verified against the AIFlow-Enterprise-OS codebase.
 */
export const AIFlowArchitectureDiagram: React.FC = () => {
  return (
    <div
      className="rounded-lg border border-black/10 dark:border-white/10 bg-[#FFFFFF] dark:bg-[#181818] p-5 sm:p-7 space-y-6"
      aria-label="AIFlow Enterprise OS system architecture diagram"
    >
      {/* Core Flow: Client -> Convex Functions & AI Pipeline -> Convex DB */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.25fr)_auto_minmax(0,1fr)] gap-3.5 items-stretch">
        {/* 1. Browser Client Tier */}
        <div className="min-w-0 rounded-md border border-indigo-900/15 dark:border-violet-400/20 bg-[#EEF0FA]/80 dark:bg-[#111226] p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-950 dark:text-violet-300">
            <Globe className="h-4 w-4 shrink-0 text-violet-700 dark:text-violet-400" />
            <span>React 19 + Vite Client (Vercel)</span>
          </div>
          <div className="space-y-2 text-xs text-[#525252] dark:text-[#C4C4C4]">
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#121212] px-3 py-2">
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">
                Role Workspaces
              </strong>{' '}
              — Route guards for <code className="font-mono">/admin</code>,{' '}
              <code className="font-mono">/hr</code>, <code className="font-mono">/manager</code>,{' '}
              <code className="font-mono">/employee</code>
            </div>
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#121212] px-3 py-2">
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">
                shadcn/ui + Tailwind CSS
              </strong>{' '}
              interactive tables, forms, policies &amp; analytics views
            </div>
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#121212] px-3 py-2">
              Convex React real-time subscriptions (<code className="font-mono">useQuery</code> /{' '}
              <code className="font-mono">useMutation</code>)
            </div>
          </div>
        </div>

        {/* Arrow 1 */}
        <div className="flex items-center justify-center text-[#737373] dark:text-[#8E8E8E] py-1 lg:py-0">
          <ArrowDown className="h-4 w-4 lg:hidden" />
          <ArrowRight className="hidden lg:block h-4 w-4" />
        </div>

        {/* 2. Convex Backend, Tenant Isolation & AI Workflow */}
        <div className="min-w-0 rounded-md border border-black/[0.08] dark:border-white/[0.08] bg-[#F8F8F7] dark:bg-[#141414] p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#171717] dark:text-[#F5F5F5]">
            <Server className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
            <span>Convex Functions, Auth &amp; Scheduled AI Action</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#525252] dark:text-[#C4C4C4]">
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2 flex items-start gap-2">
              <ShieldCheck className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400 shrink-0 mt-0.5" />
              <span className="min-w-0">
                <code className="font-mono">@convex-dev/auth</code> + <code className="font-mono">tenantId</code> &amp; role guards
              </span>
            </div>
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2 flex items-start gap-2">
              <FileCheck2 className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400 shrink-0 mt-0.5" />
              <span className="min-w-0">Company Join Code, Users, Depts &amp; Policies CRUD</span>
            </div>
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2 flex items-start gap-2">
              <Bot className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400 shrink-0 mt-0.5" />
              <span className="min-w-0">
                <code className="font-mono">processRequestWorkflow</code> (Policy, IT, Finance, Synthesizer)
              </span>
            </div>
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2 flex items-start gap-2">
              <BarChart3 className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400 shrink-0 mt-0.5" />
              <span className="min-w-0">Admin Analytics, Audit Logs &amp; Manager Approvals</span>
            </div>
          </div>
          <div className="rounded border border-dashed border-black/15 dark:border-white/15 px-3 py-2 text-[11px] text-[#525252] dark:text-[#A3A3A3]">
            Calls external <strong className="font-medium">Gemini 1.5 Flash</strong> via REST when
            configured, falling back automatically to deterministic policy/budget checks before
            human <code className="font-mono">manager_review</code>.
          </div>
        </div>

        {/* Arrow 2 */}
        <div className="flex items-center justify-center text-[#737373] dark:text-[#8E8E8E] py-1 lg:py-0">
          <ArrowDown className="h-4 w-4 lg:hidden" />
          <ArrowRight className="hidden lg:block h-4 w-4" />
        </div>

        {/* 3. Convex Relational-Document Database */}
        <div className="min-w-0 rounded-md border border-black/[0.08] dark:border-white/[0.08] bg-[#F8F8F7] dark:bg-[#141414] p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#171717] dark:text-[#F5F5F5]">
            <Database className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
            <span>Convex Reactive Database</span>
          </div>
          <div className="space-y-2 text-xs text-[#525252] dark:text-[#C4C4C4]">
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2">
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">tenants</strong> &amp;{' '}
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">users</strong> (roles, dept, manager)
            </div>
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2">
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">departments</strong>,{' '}
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">policies</strong>,{' '}
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">budgets</strong>
            </div>
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2">
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">requests</strong> (+{' '}
              <code className="font-mono">reasoningLog[]</code>),{' '}
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">agents</strong>,{' '}
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">auditLogs</strong>
            </div>
          </div>
        </div>
      </div>

      {/* External AI Inference & Human-Gated Downstream Hooks */}
      <div className="border-t border-black/[0.08] dark:border-white/[0.08] pt-5 space-y-3">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
          AI Inference &amp; Human-Approved Downstream Integrations
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-md border border-black/[0.07] dark:border-white/[0.08] bg-[#F8F8F7] dark:bg-[#141414] p-3.5 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#171717] dark:text-[#F5F5F5]">
              <Bot className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400 shrink-0" />
              <span>Google Gemini 1.5 Flash</span>
            </div>
            <p className="text-xs text-[#525252] dark:text-[#A3A3A3] leading-relaxed">
              Evaluates policy, IT compliance, and budget prompts server-side via REST when{' '}
              <code className="font-mono">GEMINI_API_KEY</code> is set; falls back cleanly to rules.
            </p>
          </div>

          <div className="rounded-md border border-black/[0.07] dark:border-white/[0.08] bg-[#F8F8F7] dark:bg-[#141414] p-3.5 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#171717] dark:text-[#F5F5F5]">
              <UserCheck className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400 shrink-0" />
              <span>Human Approval Safety Gate</span>
            </div>
            <p className="text-xs text-[#525252] dark:text-[#A3A3A3] leading-relaxed">
              AI agents output recommendations only; requests wait in{' '}
              <code className="font-mono">manager_review</code> for an authorized Manager/HR/Admin decision.
            </p>
          </div>

          <div className="rounded-md border border-black/[0.07] dark:border-white/[0.08] bg-[#F8F8F7] dark:bg-[#141414] p-3.5 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#171717] dark:text-[#F5F5F5]">
              <FileCheck2 className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400 shrink-0" />
              <span>Notion Audit Sync &amp; Action Webhooks</span>
            </div>
            <p className="text-xs text-[#525252] dark:text-[#A3A3A3] leading-relaxed">
              Syncs request logs to Notion and triggers GitHub, Slack, or Calendar webhooks post-approval
              (simulated fallback links when webhook env vars are absent).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIFlowArchitectureDiagram;
