import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, X } from 'lucide-react';

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
  embedded?: boolean;
}

interface CommandHistoryItem {
  command: string;
  output: string | React.ReactNode;
}

export const TerminalModal: React.FC<TerminalModalProps> = ({
  isOpen,
  onClose,
  className = '',
  embedded = false,
}) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<CommandHistoryItem[]>([
    {
      command: 'welcome',
      output: (
        <div className="space-y-1 text-slate-300">
          <p className="text-emerald-400 font-bold">Welcome to Pranav Mathur's macOS Portfolio Terminal [v2.0.0]</p>
          <p className="text-slate-400">Type <span className="text-cyan-400 font-mono">help</span> to view available commands.</p>
        </div>
      ),
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  // Handle command execution
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const trimmed = inputVal.trim().toLowerCase();
      let output: string | React.ReactNode = '';

      switch (trimmed) {
        case 'help':
          output = (
            <div className="space-y-0.5 text-slate-300">
              <p className="text-amber-300 font-semibold mb-1">Available commands:</p>
              <p><span className="text-cyan-400 w-24 inline-block font-mono">about</span> Display biography and background</p>
              <p><span className="text-cyan-400 w-24 inline-block font-mono">skills</span> List technical competencies</p>
              <p><span className="text-cyan-400 w-24 inline-block font-mono">projects</span> Show featured software projects</p>
              <p><span className="text-cyan-400 w-24 inline-block font-mono">contact</span> Display contact coordinates</p>
              <p><span className="text-cyan-400 w-24 inline-block font-mono">whoami</span> Print user identity</p>
              <p><span className="text-cyan-400 w-24 inline-block font-mono">date</span> Display current local time</p>
              <p><span className="text-cyan-400 w-24 inline-block font-mono">clear</span> Clear terminal buffer</p>
              <p><span className="text-cyan-400 w-24 inline-block font-mono">exit</span> Close terminal window</p>
            </div>
          );
          break;
        case 'about':
          output = 'Pranav Mathur — Full Stack & Software Developer at ABES Engineering College (ELCE). Passionate about scalable web systems, AI platforms, and developer tooling.';
          break;
        case 'skills':
          output = 'Frontend: React, TypeScript, Vite, Tailwind CSS, Framer Motion\nBackend: Node.js, Express, MongoDB Atlas, REST APIs\nAI & Cloud: Convex, NLP, Python, Docker';
          break;
        case 'projects':
          output =
            '1. TaskFlow — Full stack productivity workspace (React + Express + MongoDB)\n2. Portfolio Pro — FinTech analytics & paper trading platform\n3. Verifi — Decentralized identity & verifiable credentials\n4. AIFlow Enterprise OS — Multi-tenant AI workflow platform\n5. eConsult AI — Sentiment Analysis for eConsultation Feedback (SIH 2025 prototype)';
          break;
        case 'contact':
          output = 'GitHub: https://github.com/Pranav0331 | LinkedIn: https://www.linkedin.com/in/pranavmathur31/ | LeetCode: https://leetcode.com/u/Pranavv31/';
          break;
        case 'whoami':
          output = 'guest@pranav-portfolio-macos';
          break;
        case 'date':
          output = new Date().toString();
          break;
        case 'clear':
          setHistory([]);
          setInputVal('');
          return;
        case 'exit':
          onClose();
          setInputVal('');
          return;
        case '':
          output = '';
          break;
        default:
          output = `zsh: command not found: ${trimmed}. Type "help" for a list of commands.`;
      }

      setHistory((prev) => [...prev, { command: inputVal, output }]);
      setInputVal('');
    }
  };

  if (embedded) {
    return (
      <div
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        className={`flex-1 h-full overflow-y-auto p-4 space-y-2.5 text-xs font-mono leading-relaxed cursor-text select-text bg-[#0A0A0A] text-[#F5F5F5] ${className}`}
      >
        {history.map((item, idx) => (
          <div key={idx} className="space-y-1">
            <div className="flex items-center gap-2 text-emerald-400">
              <span className="text-slate-500">➜</span>
              <span className="text-cyan-400">~</span>
              <span className="text-white">{item.command}</span>
            </div>
            {item.output && (
              <div className="text-slate-300 pl-4 whitespace-pre-wrap">
                {item.output}
              </div>
            )}
          </div>
        ))}

        {/* Live Prompt Line */}
        <div className="flex items-center gap-2 text-emerald-400">
          <span className="text-slate-500">➜</span>
          <span className="text-cyan-400">~</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Terminal command input"
            spellCheck={false}
            autoComplete="off"
            className="flex-1 bg-transparent text-white outline-none border-none font-mono text-xs focus:ring-0"
            autoFocus
          />
        </div>
      </div>
    );
  }

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="macOS Terminal"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        className="fixed inset-0 z-modal flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-md select-none"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className={`flex flex-col w-full max-w-[640px] h-[420px] rounded-[20px] border border-[#383838] bg-[#0A0A0A]/98 text-[#F5F5F5] shadow-2xl shadow-black/90 backdrop-blur-3xl ring-1 ring-white/[0.06] overflow-hidden font-mono ${className}`}
        >
          {/* 1. Terminal Window Chrome */}
          <div className="flex items-center justify-between border-b border-[#2A2A2A] bg-[#181818] px-4 py-2.5 select-none">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Terminal"
                className="group flex h-3 w-3 items-center justify-center rounded-full bg-rose-500 hover:bg-rose-600 transition-colors cursor-pointer"
              >
                <X className="h-2 w-2 text-rose-950 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <div className="h-3 w-3 rounded-full bg-amber-500/80 opacity-70" />
              <div className="h-3 w-3 rounded-full bg-emerald-500/80 opacity-70" />
            </div>

            <div className="flex items-center gap-1.5 text-xs text-slate-300 font-semibold tracking-tight">
              <TerminalIcon className="h-3.5 w-3.5 text-emerald-400" />
              <span>pranav@macbook-pro: ~ (zsh)</span>
            </div>

            <div className="w-8" />
          </div>

          {/* 2. Terminal Screen & Buffer */}
          <div
            ref={scrollRef}
            onClick={() => inputRef.current?.focus()}
            className="flex-1 overflow-y-auto p-4 space-y-2.5 text-xs font-mono leading-relaxed cursor-text select-text"
          >
            {history.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center gap-2 text-emerald-400">
                  <span className="text-slate-500">➜</span>
                  <span className="text-cyan-400">~</span>
                  <span className="text-white">{item.command}</span>
                </div>
                {item.output && (
                  <div className="text-slate-300 pl-4 whitespace-pre-wrap">
                    {item.output}
                  </div>
                )}
              </div>
            ))}

            {/* Live Prompt Line */}
            <div className="flex items-center gap-2 text-emerald-400">
              <span className="text-slate-500">➜</span>
              <span className="text-cyan-400">~</span>
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent text-white outline-hidden border-none font-mono caret-emerald-400"
                autoFocus
              />
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default TerminalModal;

