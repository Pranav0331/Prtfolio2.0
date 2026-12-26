import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, User, FolderGit2, ArrowUpRight } from 'lucide-react';
import { SuggestedQuestions } from './SuggestedQuestions';
import { SUGGESTED_QUESTIONS, PROJECT_LINK_TARGETS } from '../../data/assistantData';
import type { ChatMessage, AssistantAction } from './assistant.types';

interface ChatMessagesProps {
  messages: ChatMessage[];
  isReplying: boolean;
  onSelectQuestion: (question: string) => void;
  onAction?: (action: AssistantAction) => void;
}

export const ChatMessages: React.FC<ChatMessagesProps> = ({
  messages,
  isReplying,
  onSelectQuestion,
  onAction,
}) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isReplying]);

  const findProjectTarget = (boldContent: string) => {
    const normalized = boldContent.trim().toLowerCase();
    return PROJECT_LINK_TARGETS.find(
      (target) => target.label.toLowerCase() === normalized
    );
  };

  // Helper to format markdown-style bold (with interactive project links) and bullets cleanly
  const renderFormattedText = (text: string) => {
    return text.split('\n').map((line, idx) => {
      const trimmed = line.trim();
      const isBullet =
        trimmed.startsWith('•') || trimmed.startsWith('* ') || /^\d+\./.test(trimmed);

      const parts = line.split(/(\*\*.*?\*\*|`[^`]+`)/g);
      const parsedLine = parts.map((part, pIdx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          const inner = part.slice(2, -2);
          const projectTarget = onAction ? findProjectTarget(inner) : undefined;

          if (projectTarget && onAction) {
            return (
              <button
                key={pIdx}
                type="button"
                onClick={() =>
                  onAction({
                    type: 'open-case-study',
                    label: `Open ${inner}`,
                    projectId: projectTarget.projectId,
                  })
                }
                title={`Open ${projectTarget.label} Case Study`}
                className="inline-flex items-center gap-0.5 font-semibold text-blue-600 dark:text-[#0A84FF] hover:underline cursor-pointer text-left"
              >
                <span>{inner}</span>
              </button>
            );
          }

          return (
            <strong key={pIdx} className="font-semibold text-slate-900 dark:text-white">
              {inner}
            </strong>
          );
        }
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code
              key={pIdx}
              className="rounded bg-slate-100 dark:bg-[#2C2C2E] px-1 py-0.5 font-mono text-[11px] text-slate-800 dark:text-slate-200"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return part;
      });

      if (!trimmed) {
        return <div key={idx} className="h-2" />;
      }

      return (
        <p
          key={idx}
          className={`leading-relaxed ${
            isBullet
              ? 'pl-2 text-slate-800 dark:text-slate-200'
              : 'text-slate-700 dark:text-slate-300'
          }`}
        >
          {parsedLine}
        </p>
      );
    });
  };

  return (
    <div
      role="log"
      aria-live="polite"
      aria-label="Chat messages"
      className="flex-1 overflow-y-auto px-4 py-4 space-y-4 [scrollbar-width:thin] [scrollbar-color:rgba(15,23,42,0.18)_transparent] dark:[scrollbar-color:rgba(255,255,255,0.1)_transparent]"
    >
      <AnimatePresence initial={false}>
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';

          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className={`flex items-start gap-2.5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar Icon */}
              <div
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl select-none ${
                  isUser
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-blue-500/12 dark:bg-cyan-950/80 border border-blue-500/25 dark:border-cyan-500/30 text-blue-600 dark:text-cyan-300 shadow-xs'
                }`}
              >
                {isUser ? <User className="h-3.5 w-3.5" /> : <Bot className="h-4 w-4" />}
              </div>

              {/* Message Bubble */}
              <div
                className={`group relative max-w-[85%] sm:max-w-[78%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] shadow-sm ${
                  isUser
                    ? 'bg-blue-600 text-white rounded-tr-xs'
                    : 'bg-white dark:bg-[#1C1C1E] border border-black/[0.08] dark:border-[#383838] text-slate-800 dark:text-[#F5F5F5] backdrop-blur-md rounded-tl-xs ring-1 ring-black/[0.03] dark:ring-white/[0.04]'
                }`}
              >
                <div className="space-y-1">
                  {isUser ? (
                    <p className="leading-relaxed">{msg.text}</p>
                  ) : (
                    renderFormattedText(msg.text)
                  )}
                </div>

                {/* Contextual Desktop Window Actions */}
                {!isUser && msg.actions && msg.actions.length > 0 && onAction && (
                  <div className="mt-2.5 pt-2 border-t border-black/[0.06] dark:border-[#2A2A2A] flex flex-wrap gap-1.5">
                    {msg.actions.map((action, aIdx) => {
                      const isPrimary = aIdx === 0;
                      return (
                        <button
                          key={`${msg.id}-action-${aIdx}`}
                          type="button"
                          onClick={() => onAction(action)}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                            isPrimary
                              ? 'bg-blue-600 hover:bg-blue-500 dark:bg-[#0A84FF] dark:hover:bg-[#0071E3] text-white shadow-xs'
                              : 'bg-slate-100 hover:bg-slate-200 dark:bg-[#242424] dark:hover:bg-[#303030] text-slate-700 dark:text-[#F5F5F5] border border-black/[0.08] dark:border-[#383838]'
                          }`}
                        >
                          {action.type === 'open-projects' && (
                            <FolderGit2 className="h-3 w-3 shrink-0" />
                          )}
                          <span>{action.label}</span>
                          {action.type !== 'open-projects' && (
                            <ArrowUpRight className="h-3 w-3 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Timestamp */}
                <div
                  className={`mt-1.5 text-[10px] select-none ${
                    isUser
                      ? 'text-blue-100/90 text-right'
                      : 'text-slate-400 dark:text-slate-500 text-left'
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>

      {/* Typing Indicator */}
      {isReplying && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2.5"
        >
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-blue-500/12 dark:bg-cyan-950/80 border border-blue-500/25 dark:border-cyan-500/30 text-blue-600 dark:text-cyan-300">
            <Bot className="h-4 w-4" />
          </div>
          <div className="rounded-2xl rounded-tl-xs border border-black/[0.08] dark:border-[#383838] bg-white dark:bg-[#1C1C1E] px-4 py-2.5 text-xs text-slate-700 dark:text-[#A1A1AA]">
            <div className="flex items-center gap-1.5 py-0.5">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-500 dark:bg-cyan-400 [animation-delay:-0.3s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-500 dark:bg-cyan-400 [animation-delay:-0.15s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-500 dark:bg-cyan-400" />
            </div>
          </div>
        </motion.div>
      )}

      {/* Always show suggested prompt chips if there are 3 or fewer messages */}
      {messages.length <= 3 && !isReplying && (
        <div className="pt-2">
          <SuggestedQuestions
            questions={SUGGESTED_QUESTIONS}
            onSelect={onSelectQuestion}
          />
        </div>
      )}

      <div ref={bottomRef} aria-hidden="true" />
    </div>
  );
};

export default ChatMessages;
