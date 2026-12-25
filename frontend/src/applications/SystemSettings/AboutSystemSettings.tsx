import React from 'react';
import { ExternalLink, FileText, FolderGit2, Mail } from 'lucide-react';
import { PROFILE_DATA } from '../../data/profile';
import { PROJECTS_DATA } from '../../data/projects';
import { ProfileAvatar } from '../../components/shared/ProfileAvatar';
import { SocialIcon } from '../../components/shared/SocialIcon';
import { useWindowManager } from '../../hooks/useWindowManager';

export const AboutSystemSettings: React.FC = () => {
  const { openWindow } = useWindowManager();

  const githubUrl =
    PROFILE_DATA.socialLinks.find((s) => s.id === 'github')?.url ||
    'https://github.com/Pranav0331';

  const systemRows = [
    { label: 'Developer', value: PROFILE_DATA.name },
    { label: 'Role', value: PROFILE_DATA.designation },
    {
      label: 'Education',
      value: `${PROFILE_DATA.education.institution} · ${PROFILE_DATA.education.branch}`,
    },
    { label: 'Platform', value: 'Web-based interactive portfolio' },
    { label: 'Portfolio Version', value: '2.0' },
    { label: 'Projects', value: `${PROJECTS_DATA.length} Case Studies` },
    {
      label: 'Technology Stack',
      value:
        'React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, Node.js, Express, MongoDB Atlas',
    },
  ];

  return (
    <div className="space-y-6 select-none">
      {/* Header Identity */}
      <section className="rounded-xl border border-black/[0.08] dark:border-white/[0.09] bg-white/80 dark:bg-white/[0.04] p-5 flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
        <ProfileAvatar
          src={PROFILE_DATA.avatar.src}
          alt={PROFILE_DATA.avatar.alt}
          fallbackInitials={PROFILE_DATA.avatar.fallbackInitials}
          className="h-20 w-20 shrink-0 rounded-2xl ring-1 ring-black/10 dark:ring-white/15 shadow-sm"
        />
        <div className="space-y-1">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h3 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
              Portfolio OS
            </h3>
            <span
              style={{
                backgroundColor: 'var(--system-accent-soft)',
                color: 'var(--system-accent)',
              }}
              className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
            >
              Version 2.0
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-neutral-300">
            Designed and developed by {PROFILE_DATA.name}.
          </p>
          <p className="text-[11px] text-slate-500 dark:text-neutral-400">
            Desktop-inspired developer portfolio featuring modular applications, full-screen
            project case studies, and customizable workspace preferences.
          </p>
        </div>
      </section>

      {/* Verified Portfolio Specifications */}
      <section className="rounded-xl border border-black/[0.08] dark:border-white/[0.09] bg-white/80 dark:bg-white/[0.04] divide-y divide-black/[0.06] dark:divide-white/[0.07]">
        {systemRows.map((row) => (
          <div
            key={row.label}
            className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 text-xs"
          >
            <span className="font-medium text-slate-500 dark:text-neutral-400 shrink-0">
              {row.label}
            </span>
            <span className="font-medium text-slate-900 dark:text-neutral-100 sm:text-right select-text">
              {row.value}
            </span>
          </div>
        ))}
      </section>

      {/* Quick Portfolio Actions */}
      <section className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => openWindow('resume')}
          style={{
            backgroundColor: 'var(--system-accent)',
            color: 'var(--system-accent-contrast)',
          }}
          className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium shadow-xs hover:opacity-90 transition-opacity cursor-pointer"
        >
          <FileText className="h-3.5 w-3.5" />
          <span>View Resume</span>
        </button>

        <button
          type="button"
          onClick={() => openWindow('projects')}
          className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 dark:border-white/15 bg-white/80 dark:bg-white/[0.06] hover:bg-slate-100 dark:hover:bg-white/[0.1] px-3.5 py-2 text-xs font-medium text-slate-800 dark:text-neutral-100 transition-colors cursor-pointer"
        >
          <FolderGit2 className="h-3.5 w-3.5" />
          <span>View Projects</span>
        </button>

        <button
          type="button"
          onClick={() => openWindow('contact')}
          className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 dark:border-white/15 bg-white/80 dark:bg-white/[0.06] hover:bg-slate-100 dark:hover:bg-white/[0.1] px-3.5 py-2 text-xs font-medium text-slate-800 dark:text-neutral-100 transition-colors cursor-pointer"
        >
          <Mail className="h-3.5 w-3.5" />
          <span>Contact Developer</span>
        </button>

        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 dark:border-white/15 bg-white/80 dark:bg-white/[0.06] hover:bg-slate-100 dark:hover:bg-white/[0.1] px-3.5 py-2 text-xs font-medium text-slate-800 dark:text-neutral-100 transition-colors"
        >
          <SocialIcon type="github" className="h-3.5 w-3.5" />
          <span>GitHub Profile</span>
          <ExternalLink className="h-3 w-3 text-slate-400" />
        </a>
      </section>
    </div>
  );
};

export default AboutSystemSettings;
