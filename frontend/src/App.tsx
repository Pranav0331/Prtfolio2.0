import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Terminal, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import apiService from './services/api';

export const App: React.FC = () => {
  const [healthStatus, setHealthStatus] = React.useState<string>('idle');
  const [backendLatency, setBackendLatency] = React.useState<number | null>(null);

  const testBackendConnection = async () => {
    setHealthStatus('checking');
    const startTime = performance.now();
    try {
      const result = await apiService.checkHealth();
      const duration = Math.round(performance.now() - startTime);
      setBackendLatency(duration);
      if (result.success && result.data?.status === 'ok') {
        setHealthStatus('connected');
      } else {
        setHealthStatus('degraded');
      }
    } catch {
      setHealthStatus('disconnected');
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0c0f1d] via-[#15132d] to-[#1f0e2b] px-4 text-white">
      {/* Ambient background glow accents */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-blue-600/20 blur-[128px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-purple-600/20 blur-[128px]" />

      <motion.main
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="macos-glass-dark relative z-10 w-full max-w-xl rounded-2xl p-8 shadow-2xl ring-1 ring-white/10"
      >
        {/* macOS Window Header Preview */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center space-x-2">
            <span className="h-3 w-3 rounded-full bg-[#ff5f56] inline-block shadow-sm" />
            <span className="h-3 w-3 rounded-full bg-[#ffbd2e] inline-block shadow-sm" />
            <span className="h-3 w-3 rounded-full bg-[#27c93f] inline-block shadow-sm" />
          </div>
          <span className="text-xs font-medium tracking-wide text-neutral-400">
            Step 01 — Project Foundation
          </span>
          <div className="w-12" />
        </div>

        {/* Content Body */}
        <div className="mt-6 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400 ring-1 ring-blue-500/20">
              <Sparkles className="h-3.5 w-3.5" />
              <span>macOS Developer Portfolio</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Foundation Initialized
            </h1>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Core frontend architecture, strict TypeScript configuration, Tailwind CSS, Framer Motion, and Lucide React are configured and ready.
            </p>
          </div>

          {/* Verification Checklist */}
          <div className="space-y-2.5 rounded-xl bg-white/[0.03] p-4 text-xs">
            <div className="flex items-center gap-2.5 text-neutral-300">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>React 19 + TypeScript (Strict Mode)</span>
            </div>
            <div className="flex items-center gap-2.5 text-neutral-300">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>Tailwind CSS v4 with Modern Theme Engine</span>
            </div>
            <div className="flex items-center gap-2.5 text-neutral-300">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>Framer Motion & Lucide React Icon System</span>
            </div>
            <div className="flex items-center gap-2.5 text-neutral-300">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>Clean Modular Directory Architecture</span>
            </div>
          </div>

          {/* Backend Connectivity Check */}
          <div className="rounded-xl border border-white/10 bg-black/30 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-neutral-400" />
                <span className="text-xs font-medium text-neutral-300">API Health Probe</span>
              </div>
              <button
                type="button"
                onClick={testBackendConnection}
                disabled={healthStatus === 'checking'}
                className="cursor-pointer rounded-lg bg-blue-600/80 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-600 disabled:opacity-50"
              >
                {healthStatus === 'checking' ? 'Pinging...' : 'Test Connection'}
              </button>
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs">
              <span className="text-neutral-400">Endpoint:</span>
              <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[11px] text-neutral-200">
                {apiService.getBaseUrl()}/health
              </code>
            </div>
            {healthStatus !== 'idle' && (
              <div className="mt-3 flex items-center gap-2 text-xs">
                <span className="text-neutral-400">Status:</span>
                {healthStatus === 'connected' && (
                  <span className="flex items-center gap-1.5 font-medium text-emerald-400">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Online ({backendLatency}ms)
                  </span>
                )}
                {healthStatus === 'disconnected' && (
                  <span className="font-medium text-amber-400">
                    Offline (Start backend server on port 5001)
                  </span>
                )}
                {healthStatus === 'degraded' && (
                  <span className="font-medium text-rose-400">Degraded response</span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer info */}
        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-[11px] text-neutral-500">
          <span className="flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5" />
            Vite + Express Monorepo Ready
          </span>
          <span>Awaiting Step 02 Approval</span>
        </div>
      </motion.main>
    </div>
  );
};

export default App;

