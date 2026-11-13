export type MessageSender = 'user' | 'assistant' | 'system';

export interface ChatMessage {
  id: string;
  sender: MessageSender;
  text: string;
  timestamp: string;
  isTyping?: boolean;
}

export interface SuggestedQuestion {
  id: string;
  question: string;
  shortLabel: string;
  iconName?: 'user' | 'code' | 'folder' | 'award' | 'mail';
}

export interface AILabWindowProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
  embedded?: boolean;
}

export interface AIAssistantWidgetProps {
  onOpenLab: () => void;
  className?: string;
}

