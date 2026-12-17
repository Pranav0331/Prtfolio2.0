import React from 'react';
import {
  Activity,
  ArrowDown,
  ArrowRight,
  BellRing,
  Cpu,
  Database,
  Globe,
  Layers,
  Radio,
  Server,
  ShieldCheck,
} from 'lucide-react';

/**
 * Lightweight, responsive architecture diagram verified against Portfolio_StockMarket.
 */
export const PortfolioProArchitectureDiagram: React.FC = () => {
  return (
    <div
      className="rounded-lg border border-black/10 dark:border-white/10 bg-[#FFFFFF] dark:bg-[#181818] p-5 sm:p-7 space-y-6"
      aria-label="Portfolio Pro system architecture diagram"
    >
      {/* Core Request & Execution Pipeline: Client -> Spring Boot -> MySQL */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.28fr)_auto_minmax(0,1fr)] gap-3.5 items-stretch">
        {/* 1. Client Layer */}
        <div className="min-w-0 rounded-md border border-teal-900/15 dark:border-teal-400/20 bg-[#EDF3F7]/70 dark:bg-[#0D1623] p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-teal-300">
            <Globe className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400" />
            <span>Angular 22.2 Client (Vercel)</span>
          </div>
          <div className="space-y-2 text-xs text-[#525252] dark:text-[#C4C4C4]">
            <div className="rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#121212] px-3 py-2">
              Angular Signals (<code className="font-mono">signal()</code>,{' '}
              <code className="font-mono">computed()</code>)
            </div>
            <div className="rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#121212] px-3 py-2">
              RxJS <code className="font-mono">shareReplay(1)</code> + 60s TTL Client Cache
            </div>
            <div className="rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#121212] px-3 py-2">
              TradingView Lightweight Charts (v5.2.1 Canvas) &amp; Drawing Suite
            </div>
            <div className="rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#121212] px-3 py-2">
              <code className="font-mono">AuthInterceptor</code> (JWT) &amp; WS Client (
              <code className="font-mono">/ws/market-feed</code>)
            </div>
          </div>
        </div>

        {/* Arrow 1 */}
        <div className="flex items-center justify-center text-[#737373] dark:text-[#8E8E8E] py-1 lg:py-0">
          <ArrowDown className="h-4 w-4 lg:hidden" />
          <ArrowRight className="hidden lg:block h-4 w-4" />
        </div>

        {/* 2. Spring Boot Backend Layer */}
        <div className="min-w-0 rounded-md border border-black/[0.08] dark:border-white/[0.08] bg-[#F8F8F7] dark:bg-[#141414] p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#171717] dark:text-[#F5F5F5]">
            <Server className="h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
            <span>Spring Boot 3.4 REST &amp; WebSocket Server (Java 21)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#525252] dark:text-[#C4C4C4]">
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2 flex items-start gap-2">
              <ShieldCheck className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
              <span className="min-w-0">Spring Security 6 (JJWT + Google OAuth 2.0 + RBAC)</span>
            </div>
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2 flex items-start gap-2">
              <Radio className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
              <span className="min-w-0">
                <code className="font-mono break-all">MarketDataService</code> (Routing + 60s TTL Cache)
              </span>
            </div>
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2 flex items-start gap-2">
              <Layers className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
              <span className="min-w-0">
                <code className="font-mono break-all">TradingService</code> (Per-user mutex + 1x–100x margin)
              </span>
            </div>
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2 flex items-start gap-2">
              <Activity className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
              <span className="min-w-0">
                <code className="font-mono break-all">RiskManagementService</code> (VaR 95%, Beta, MDD, HHI)
              </span>
            </div>
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2 flex items-start gap-2">
              <Cpu className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
              <span className="min-w-0">
                <code className="font-mono break-all">AlgoTradingService</code> (EMA, RSI, MACD, BB)
              </span>
            </div>
            <div className="min-w-0 break-words rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2 flex items-start gap-2">
              <BellRing className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
              <span className="min-w-0">
                Watchlist, Price Alerts &amp; Admin Governance
              </span>
            </div>
          </div>
        </div>

        {/* Arrow 2 */}
        <div className="flex items-center justify-center text-[#737373] dark:text-[#8E8E8E] py-1 lg:py-0">
          <ArrowDown className="h-4 w-4 lg:hidden" />
          <ArrowRight className="hidden lg:block h-4 w-4" />
        </div>

        {/* 3. Relational Persistence Tier */}
        <div className="min-w-0 rounded-md border border-black/[0.08] dark:border-white/[0.08] bg-[#F8F8F7] dark:bg-[#141414] p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#171717] dark:text-[#F5F5F5]">
            <Database className="h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
            <span>MySQL 8 · Flyway V1–V10 · HikariCP</span>
          </div>
          <div className="space-y-2 text-xs text-[#525252] dark:text-[#C4C4C4]">
            <div className="rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2">
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">users</strong>,{' '}
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">stocks</strong> &amp;{' '}
              <code className="font-mono">upstox_sessions</code>
            </div>
            <div className="rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2">
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">positions</strong>,{' '}
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">orders</strong>,{' '}
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">holdings</strong>,{' '}
              <strong className="font-semibold text-[#171717] dark:text-[#F5F5F5]">transactions</strong>
            </div>
            <div className="rounded border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#181818] px-3 py-2">
              <code className="font-mono">algo_strategies</code>,{' '}
              <code className="font-mono">algo_trade_logs</code>,{' '}
              <code className="font-mono">watchlist</code>,{' '}
              <code className="font-mono">alerts</code>
            </div>
          </div>
        </div>
      </div>

      {/* External Provider Matrix */}
      <div className="border-t border-black/[0.08] dark:border-white/[0.08] pt-5 space-y-3">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#737373] dark:text-[#8E8E8E]">
          Dual-Provider Market Data &amp; Identity Integrations
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-md border border-black/[0.07] dark:border-white/[0.08] bg-[#F8F8F7] dark:bg-[#141414] p-3.5 space-y-1.5">
            <div className="text-xs font-semibold text-[#171717] dark:text-[#F5F5F5]">
              Upstox API v2 &amp; WebSocket V3
            </div>
            <p className="text-xs text-[#525252] dark:text-[#A3A3A3] leading-relaxed">
              Serves NSE/BSE equities &amp; indices (<code className="font-mono">NIFTY 50</code>,{' '}
              <code className="font-mono">SENSEX</code>, <code className="font-mono">RELIANCE</code>)
              with daily OAuth session management and <code className="font-mono">protobuf-java</code>{' '}
              V3 binary decoding.
            </p>
          </div>

          <div className="rounded-md border border-black/[0.07] dark:border-white/[0.08] bg-[#F8F8F7] dark:bg-[#141414] p-3.5 space-y-1.5">
            <div className="text-xs font-semibold text-[#171717] dark:text-[#F5F5F5]">
              Twelve Data REST API
            </div>
            <p className="text-xs text-[#525252] dark:text-[#A3A3A3] leading-relaxed">
              Routes US equities (<code className="font-mono">AAPL</code>,{' '}
              <code className="font-mono">GOOGL</code>), Forex pairs, and Crypto assets through unified
              quote, fundamental, and candle series adapters.
            </p>
          </div>

          <div className="rounded-md border border-black/[0.07] dark:border-white/[0.08] bg-[#F8F8F7] dark:bg-[#141414] p-3.5 space-y-1.5">
            <div className="text-xs font-semibold text-[#171717] dark:text-[#F5F5F5]">
              Google OAuth 2.0 &amp; Stateless JWT
            </div>
            <p className="text-xs text-[#525252] dark:text-[#A3A3A3] leading-relaxed">
              Federated SSO via cookie-tracked OAuth2 redirects paired with BCrypt password hashing and
              role-guarded endpoints (<code className="font-mono">ROLE_USER</code> /{' '}
              <code className="font-mono">ROLE_ADMIN</code>).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioProArchitectureDiagram;
