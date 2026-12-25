import React, { useState, useRef } from 'react';
import { Send, Sparkles } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  disabled?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  disabled = false,
}) => {
  const [inputText, setInputText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed || disabled) return;

    onSendMessage(trimmed);
    setInputText('');

    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Send on Enter without Shift
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputText(e.target.value);
    // Auto-adjust height up to 100px
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 100)}px`;
    }
  };

  return (
    <div className="border-t border-black/[0.08] dark:border-white/10 bg-white/85 dark:bg-slate-950/70 p-3 sm:p-4 backdrop-blur-md">
      <form onSubmit={handleSubmit} className="relative flex items-end gap-2">
        <div className="relative flex-1 rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-slate-900/80 shadow-inner focus-within:border-blue-500 dark:focus-within:border-cyan-500/70 focus-within:ring-2 focus-within:ring-blue-500/20 dark:focus-within:ring-cyan-500/20 transition-all">
          <label htmlFor="ai-chat-input" className="sr-only">
            Ask AI Assistant
          </label>
          <textarea
            id="ai-chat-input"
            ref={textareaRef}
            rows={1}
            value={inputText}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            placeholder="Ask about skills, projects, achievements..."
            className="w-full resize-none bg-transparent px-3.5 py-2.5 text-xs sm:text-[13px] text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none [scrollbar-width:none]"
          />
        </div>

        {/* Send Button */}
        <button
          type="submit"
          disabled={!inputText.trim() || disabled}
          aria-label="Send message"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-blue-600 hover:bg-blue-500 active:bg-blue-700 disabled:opacity-40 disabled:hover:bg-blue-600 text-white shadow-md shadow-blue-600/30 transition-all cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>

      {/* Demo Disclaimer */}
      <div className="mt-2 flex items-center justify-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400">
        <Sparkles className="h-3 w-3 text-blue-600 dark:text-cyan-400" />
        <span>Frontend Demo • Responses powered by verified portfolio knowledge base</span>
      </div>
    </div>
  );
};

export default ChatInput;

