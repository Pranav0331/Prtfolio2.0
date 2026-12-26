import React from 'react';
import {
  Code,
  Terminal,
  Cpu,
  Database,
  Globe,
  Wrench,
  Binary,
  LineChart,
} from 'lucide-react';

interface SkillTechIconProps {
  iconName: string;
  className?: string;
}

/**
 * Shared technology icon renderer for Skills cards and inspector modal.
 */
export const SkillTechIcon: React.FC<SkillTechIconProps> = ({
  iconName,
  className = 'h-5 w-5 text-white',
}) => {
  switch (iconName) {
    case 'convex':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M12.02 3.2C8.08 3.2 4.74 5.78 3.63 9.35c-.12.39.26.74.63.57 1.72-.78 3.69-.92 5.56-.29 2.26.76 4.02 2.55 4.76 4.82.22.69.32 1.4.3 2.1-.01.41.48.62.79.35 2.05-1.8 3.21-4.53 2.91-7.47C18.14 5.83 15.42 3.2 12.02 3.2Z"
            fill="currentColor"
            fillOpacity="0.95"
          />
          <path
            d="M4.3 11.44c-1.15 3.77.57 7.89 4.09 9.57 2.95 1.4 6.45.82 8.8-1.36.3-.28.14-.79-.26-.86-1.82-.32-3.48-1.26-4.66-2.74-1.45-1.83-1.94-4.22-1.43-6.48.09-.4-.33-.72-.7-.54-2.17 1.07-3.98 2.91-4.84 5.41-.35-.99-.72-2.01-1-3Z"
            fill="currentColor"
            fillOpacity="0.72"
          />
        </svg>
      );
    case 'notion':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M4.75 5.4 15.3 4.35c.75-.07 1.05.05 1.5.4l2.25 1.6c.3.22.45.45.45.85v11.65c0 .75-.27 1.17-1.18 1.24l-11.2.67c-.76.04-1.12-.07-1.52-.58L3.7 17.7c-.27-.36-.4-.65-.4-1.08V6.62c0-.66.33-1.11 1.45-1.22Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M8.85 16.95V9.9l1.35-.1 3.7 5.2v-5.45l1.25-.08v7.1l-1.32.08-3.73-5.22v5.44l-1.25.08Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'c':
    case 'java':
    case 'python':
    case 'javascript':
    case 'typescript':
      return <Code className={className} />;
    case 'html':
    case 'css':
    case 'tailwind':
    case 'react':
    case 'framer':
      return <Globe className={className} />;
    case 'nodejs':
    case 'express':
    case 'api':
      return <Terminal className={className} />;
    case 'sql':
    case 'dbms':
    case 'mongodb':
    case 'supabase':
      return <Database className={className} />;
    case 'git':
    case 'github':
    case 'vscode':
    case 'vite':
    case 'vercel':
    case 'render':
      return <Wrench className={className} />;
    case 'dsa':
    case 'algorithms':
    case 'oop':
    case 'os':
      return <Binary className={className} />;
    case 'numpy':
    case 'pandas':
    case 'matplotlib':
    case 'eda':
      return <LineChart className={className} />;
    default:
      return <Cpu className={className} />;
  }
};

export default SkillTechIcon;
