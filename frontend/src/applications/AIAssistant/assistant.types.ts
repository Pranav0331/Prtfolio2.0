import type { AppId } from '../../types/window.types';

export type MessageSender = 'user' | 'assistant' | 'system';

export interface AssistantAction {
  type: 'open-projects' | 'open-case-study' | 'open-app';
  label: string;
  projectId?: string;
  appId?: AppId;
}

export interface ChatMessage {
  id: string;
  sender: MessageSender;
  text: string;
  timestamp: string;
  isTyping?: boolean;
  actions?: AssistantAction[];
}

export interface SuggestedQuestion {
  id: string;
  question: string;
  shortLabel: string;
  iconName?: 'user' | 'code' | 'folder' | 'briefcase' | 'award' | 'mail';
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
