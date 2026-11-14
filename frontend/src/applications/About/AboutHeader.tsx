import React, { useState } from 'react';
import { ExternalLink, GraduationCap } from 'lucide-react';
import { PROFILE_DATA } from '../../data/profile';

export const AboutHeader: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 p-6 rounded-2xl bg-white/[0.03] border border-white/10 shadow-lg select-none">
      {/* Profile Photograph / Avatar */}
      <div className="relative shrink-0">
        <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl overflow-hidden shadow-2xl ring-2 ring-white/20 bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center">
          {!imgError ? (
            <img
              src={PROFILE_DATA.avatar.src}
              alt={PROFILE_DATA.avatar.alt}
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-3xl font-black text-white tracking-wider">
              {PROFILE_DATA.avatar.fallbackInitials}
            </span>
          )}
        </div>
        <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-emerald-500 ring-2 ring-slate-950 flex items-center justify-center">
          <span className="h-2 w-2 rounded-full bg-white animate-ping opacity-75" />
        </div>
      </div>

      {/* Profile Details */}
      <div className="flex-1 text-center sm:text-left space-y-2">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
          <h1 className="text-2xl font-bold tracking-tight text-white">
            {PROFILE_DATA.name}
          </h1>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Open to Opportunities
          </span>
        </div>

        <p className="text-sm font-medium text-blue-400">
          {PROFILE_DATA.designation}
        </p>

        <p className="text-xs text-slate-300 flex items-center justify-center sm:justify-start gap-1.5">
          <GraduationCap className="h-4 w-4 text-cyan-400" />
          <span>Engineering Student • {PROFILE_DATA.education.branch}</span>
        </p>

        {/* Social Profile Shortcuts */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-2">
          {PROFILE_DATA.socialLinks.map((link) => {
            if (link.disabled || !link.url || link.url === '#') return null;
            return (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                title={link.tooltip}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-xs font-medium text-slate-200 border border-white/10 transition-colors"
              >
                <span>{link.name}</span>
                <ExternalLink className="h-3 w-3 text-slate-400" />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AboutHeader;
