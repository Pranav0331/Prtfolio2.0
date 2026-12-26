import React, { useState, useEffect, useRef, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChatHeader } from './ChatHeader';
import { ChatMessages } from './ChatMessages';
import { ChatInput } from './ChatInput';
import { WindowContext } from '../../context/WindowContext';
import {
  INITIAL_WELCOME_MESSAGE,
  getAssistantReply,
} from '../../data/assistantData';
import type { ChatMessage, AILabWindowProps, AssistantAction } from './assistant.types';

export const AILabWindow: React.FC<AILabWindowProps> = ({
  isOpen,
  onClose,
  className = '',
  embedded = false,
}) => {
  const windowRef = useRef<HTMLDivElement>(null);
  const windowManager = useContext(WindowContext);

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
        const sampleReply = getAssistantReply('Show me his best projects.');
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
            text: 'Show me his best projects.',
            timestamp: '1:33 AM',
          },
          {
            id: 'demo-asst-1',
            sender: 'assistant',
            text: sampleReply.text,
            actions: sampleReply.actions,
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
      const reply = getAssistantReply(text);
      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: reply.text,
        actions: reply.actions,
        timestamp: getFormattedTime(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsReplying(false);
    }, 350);
  };

  // Navigate to desktop applications or project case studies via Window Manager
  const handleAssistantAction = (action: AssistantAction) => {
    if (!windowManager) return;

    if (action.type === 'open-projects') {
      windowManager.closeProjectCaseStudy();
      windowManager.openWindow('projects');
      return;
    }

    if (action.type === 'open-case-study' && action.projectId) {
      windowManager.openProjectCaseStudy(action.projectId);
      return;
    }

    if (action.type === 'open-app' && action.appId) {
      windowManager.openWindow(action.appId);
    }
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
      <div className={`flex flex-col h-full w-full bg-slate-50/95 dark:bg-[#121212] text-slate-900 dark:text-[#F5F5F5] overflow-hidden ${className}`}>
        <div className="flex items-center justify-between px-3 py-1.5 border-b border-black/[0.08] dark:border-[#2A2A2A] bg-white/85 dark:bg-[#181818] text-xs">
          <span className="text-[11px] text-slate-500 dark:text-[#A1A1AA]">
            {messages.length} message{messages.length === 1 ? '' : 's'}
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="text-[11px] text-blue-600 dark:text-[#0A84FF] hover:text-blue-500 transition-colors cursor-pointer"
          >
            Clear History
          </button>
        </div>
        <ChatMessages
          messages={messages}
          isReplying={isReplying}
          onSelectQuestion={handleSendMessage}
          onAction={windowManager ? handleAssistantAction : undefined}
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
            className={`flex flex-col w-full max-w-[560px] h-[600px] max-h-[90vh] rounded-[24px] border border-black/10 dark:border-[#383838] bg-white/95 dark:bg-[#121212] text-slate-900 dark:text-[#F5F5F5] shadow-2xl shadow-slate-900/20 dark:shadow-black/80 backdrop-blur-3xl ring-1 ring-black/5 dark:ring-white/[0.06] overflow-hidden ${className}`}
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
              onAction={windowManager ? handleAssistantAction : undefined}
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
