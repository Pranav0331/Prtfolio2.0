import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChatHeader } from './ChatHeader';
import { ChatMessages } from './ChatMessages';
import { ChatInput } from './ChatInput';
import {
  INITIAL_WELCOME_MESSAGE,
  getAssistantResponse,
} from '../../data/assistantData';
import type { ChatMessage, AILabWindowProps } from './assistant.types';

export const AILabWindow: React.FC<AILabWindowProps> = ({
  isOpen,
  onClose,
  className = '',
  embedded = false,
}) => {
  const windowRef = useRef<HTMLDivElement>(null);

  const getFormattedTime = () => {
    return new Intl.DateTimeFormat([], {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  };

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('aiLab') === 'conversation') {
        return [
          {
            id: 'welcome-msg',
            sender: 'assistant',
            text: INITIAL_WELCOME_MESSAGE,
            timestamp: '1:32 AM',
          },
          {
            id: 'demo-user-1',
            sender: 'user',
            text: 'What technologies does he work with?',
            timestamp: '1:33 AM',
          },
          {
            id: 'demo-asst-1',
            sender: 'assistant',
            text: getAssistantResponse('What technologies does he work with?'),
            timestamp: '1:33 AM',
          },
        ];
      }
    }
    return [
      {
        id: 'welcome-msg',
        sender: 'assistant',
        text: INITIAL_WELCOME_MESSAGE,
        timestamp: getFormattedTime(),
      },
    ];
  });

  const [isReplying, setIsReplying] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Handle outside click dismissal
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Send message handler
  const handleSendMessage = (text: string) => {
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: getFormattedTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsReplying(true);

    // Simulate smart thinking delay (350ms) for natural responsiveness
    setTimeout(() => {
      const responseText = getAssistantResponse(text);
      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: responseText,
        timestamp: getFormattedTime(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsReplying(false);
    }, 380);
  };

  // Reset conversation handler
  const handleReset = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'assistant',
        text: INITIAL_WELCOME_MESSAGE,
        timestamp: getFormattedTime(),
      },
    ]);
  };

  if (embedded) {
    return (
      <div className={`flex flex-col h-full w-full bg-slate-50/95 dark:bg-slate-950/40 text-slate-900 dark:text-white overflow-hidden ${className}`}>
        <div className="flex items-center justify-between px-3 py-1.5 border-b border-black/[0.08] dark:border-white/10 bg-white/85 dark:bg-slate-900/40 text-xs">
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            {messages.length} message{messages.length === 1 ? '' : 's'}
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="text-[11px] text-blue-600 dark:text-cyan-400 hover:text-blue-500 dark:hover:text-cyan-300 transition-colors cursor-pointer"
          >
            Clear History
          </button>
        </div>
        <ChatMessages
          messages={messages}
          isReplying={isReplying}
          onSelectQuestion={handleSendMessage}
        />
        <ChatInput
          onSendMessage={handleSendMessage}
          disabled={isReplying}
        />
      </div>
    );
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="AI Lab Window"
          onClick={handleBackdropClick}
          className="fixed inset-0 z-modal flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-md"
        >
          <motion.div
            ref={windowRef}
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={`flex flex-col w-full max-w-[560px] h-[600px] max-h-[90vh] rounded-[24px] border border-black/10 dark:border-white/20 bg-white/95 dark:bg-slate-950/90 text-slate-900 dark:text-white shadow-2xl shadow-slate-900/20 dark:shadow-black/80 backdrop-blur-3xl ring-1 ring-black/5 dark:ring-white/10 overflow-hidden ${className}`}
          >
            {/* 1. macOS Header */}
            <ChatHeader
              onClose={onClose}
              onReset={handleReset}
              messageCount={messages.length}
            />

            {/* 2. Message History Area */}
            <ChatMessages
              messages={messages}
              isReplying={isReplying}
              onSelectQuestion={handleSendMessage}
            />

            {/* 3. Bottom Chat Input */}
            <ChatInput
              onSendMessage={handleSendMessage}
              disabled={isReplying}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AILabWindow;
