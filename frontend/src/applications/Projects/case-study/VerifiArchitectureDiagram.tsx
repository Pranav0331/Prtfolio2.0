import React from 'react';
import {
  ArrowDown,
  ArrowRight,
  Blocks,
  Database,
  Globe,
  KeyRound,
  Layers,
  Server,
  ShieldCheck,
} from 'lucide-react';

/**
 * Lightweight responsive architecture diagram strictly representing Verifi's
 * implemented internal layers (no external relying-party integrations).
 */
export const VerifiArchitectureDiagram: React.FC = () => {
  return (
    <div
      className="rounded-lg border border-black/10 dark:border-white/10 bg-[#FFFFFF] dark:bg-[#181818] p-5 sm:p-7 space-y-6"
      aria-label="Verifi system architecture diagram"
    >
      {/* Core 3-Tier Flow: Browser -> Next.js & Convex -> Data / Blockchain */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.2fr)_auto_minmax(0,1fr)] gap-3.5 items-stretch">
        {/* 1. Browser Client & Key Custody */}
        <div className="min-w-0 rounded-md border border-cyan-900/15 dark:border-cyan-400/20 bg-[#EEF4FA]/80 dark:bg-[#0B1322] p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-cyan-300">
            <Globe className="h-4 w-4 shrink-0 text-cyan-700 dark:text-cyan-400" />
            <span>Next.js 16 + React 19 Client</span>
          </div>
          <div className="space-y-2 text-xs text-[#525252] dark:text-[#C4C4C4]">
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#121212] px-3 py-2">
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">
                Web Crypto API
              </strong>{' '}
              — ECDSA P-256 key generation &amp; W3C <code className="font-mono">did:key</code>
            </div>
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#121212] px-3 py-2">
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">
                IndexedDB Key Vault
              </strong>{' '}
              — Non-extractable private key custody (<code className="font-mono">verifi_identity_vault</code>)
            </div>
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#121212] px-3 py-2">
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">
                WebAuthn Client
              </strong>{' '}
              (<code className="font-mono">@simplewebauthn/browser</code> Passkeys)
            </div>
          </div>
        </div>

        {/* Arrow 1 */}
        <div className="flex items-center justify-center text-[#737373] dark:text-[#8E8E8E] py-1 lg:py-0">
          <ArrowDown className="h-4 w-4 lg:hidden" />
          <ArrowRight className="hidden lg:block h-4 w-4" />
        </div>

        {/* 2. Next.js Server & Convex Application Services */}
        <div className="min-w-0 rounded-md border border-black/[0.08] dark:border-white/[0.08] bg-[#F8F8F7] dark:bg-[#141414] p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#171717] dark:text-[#F5F5F5]">
            <Server className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
            <span>Next.js Route Handlers &amp; Convex Server Functions</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#525252] dark:text-[#C4C4C4]">
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2 flex items-start gap-2">
              <ShieldCheck className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
              <span className="min-w-0">Clerk Middleware, RBAC &amp; WebAuthn Server</span>
            </div>
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2 flex items-start gap-2">
              <KeyRound className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
              <span className="min-w-0">Identity &amp; Role Approval Workflows</span>
            </div>
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2 flex items-start gap-2">
              <Layers className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
              <span className="min-w-0">Credential Issuance, Wallet &amp; Revocation</span>
            </div>
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2 flex items-start gap-2">
              <ShieldCheck className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
              <span className="min-w-0">Internal VC Signature &amp; QR Verifier</span>
            </div>
          </div>
          <div className="rounded border border-dashed border-black/15 dark:border-white/15 px-3 py-2 text-[11px] text-[#525252] dark:text-[#A3A3A3]">
            Server enclave (<code className="font-mono">convex/lib/vcVerifier.ts</code>) validates
            P-256 signatures, expiration &amp; revocation status.
          </div>
        </div>

        {/* Arrow 2 */}
        <div className="flex items-center justify-center text-[#737373] dark:text-[#8E8E8E] py-1 lg:py-0">
          <ArrowDown className="h-4 w-4 lg:hidden" />
          <ArrowRight className="hidden lg:block h-4 w-4" />
        </div>

        {/* 3. Off-Chain Persistence & Sepolia On-Chain Anchor */}
        <div className="min-w-0 flex flex-col gap-3">
          <div className="min-w-0 rounded-md border border-black/[0.08] dark:border-white/[0.08] bg-[#F8F8F7] dark:bg-[#141414] p-4 space-y-2.5 flex-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#171717] dark:text-[#F5F5F5]">
              <Database className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
              <span>Convex Reactive Database (Off-Chain)</span>
            </div>
            <p className="text-xs leading-relaxed text-[#525252] dark:text-[#B3B3B3]">
              Stores public DIDs, roles, signed JSON-LD credentials, QR share tokens, passkeys,
              and verification audit logs.
            </p>
          </div>

          <div className="min-w-0 rounded-md border border-cyan-900/15 dark:border-cyan-400/20 bg-[#EEF4FA]/80 dark:bg-[#0B1322] p-4 space-y-2 flex-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-cyan-300">
              <Blocks className="h-4 w-4 shrink-0 text-cyan-700 dark:text-cyan-400" />
              <span>Ethereum Sepolia Testnet (On-Chain)</span>
            </div>
            <p className="text-xs leading-relaxed text-[#525252] dark:text-[#B3B3B3]">
              <code className="font-mono">AnchorRegistry.sol</code> via Ethers.js v6 stores{' '}
              <strong className="font-medium text-[#171717] dark:text-[#E5E5E5]">only</strong>{' '}
              32-byte SHA-256 hashes &amp; block timestamps.
            </p>
          </div>
        </div>
      </div>

      {/* Explicit Separation Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 border-t border-black/[0.08] dark:border-white/[0.08] pt-4 text-xs">
        <div className="space-y-1">
          <div className="font-semibold text-[#171717] dark:text-[#F5F5F5]">
            1. Browser Custody
          </div>
          <p className="text-[#525252] dark:text-[#A3A3A3]">
            Private ECDSA keys remain in IndexedDB and sign locally.
          </p>
        </div>
        <div className="space-y-1">
          <div className="font-semibold text-[#171717] dark:text-[#F5F5F5]">
            2. App &amp; Auth Layer
          </div>
          <p className="text-[#525252] dark:text-[#A3A3A3]">
            Clerk sessions, WebAuthn passkeys &amp; RBAC enforce role boundaries.
          </p>
        </div>
        <div className="space-y-1">
          <div className="font-semibold text-[#171717] dark:text-[#F5F5F5]">
            3. Off-Chain Storage
          </div>
          <p className="text-[#525252] dark:text-[#A3A3A3]">
            Signed credentials, QR tokens &amp; audit logs live in Convex.
          </p>
        </div>
        <div className="space-y-1">
          <div className="font-semibold text-[#171717] dark:text-[#F5F5F5]">
            4. On-Chain Hashes
          </div>
          <p className="text-[#525252] dark:text-[#A3A3A3]">
            Sepolia records 32-byte SHA-256 integrity digests—zero PII.
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerifiArchitectureDiagram;
