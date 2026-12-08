import { memo, useState } from 'react';
import { Check, Copy, ExternalLink, Github, GraduationCap, Link2, Mail, RefreshCw, Users } from 'lucide-react';
import { COPY, PROFILE, type Lang } from '../data/portfolio';

interface ProfileBubbleProps {
  lang: Lang;
  bubbleKey: number;
  onReplayBubble: () => void;
  onOpenContact: () => void;
}

export const ProfileBubble = memo(function ProfileBubble({
  lang,
  bubbleKey,
  onReplayBubble,
  onOpenContact,
}: ProfileBubbleProps) {
  const t = COPY[lang].bubble;
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <aside aria-label="Profile bubble" className="relative">
      {/* Ambient tiny rising bubbles outside the main card */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 right-8 h-3 w-3 rounded-full border border-[var(--bubble-border)] bg-white/10 animate-bubble-rise"
      />
      <span
        aria-hidden="true"
        style={{ animationDelay: '1.6s' }}
        className="pointer-events-none absolute top-12 -left-3 h-2.5 w-2.5 rounded-full border border-[var(--accent-color)]/45 bg-[var(--accent-soft)] animate-bubble-rise"
      />

      {/* Transparent Sea-Bubble HTML/CSS Card slowly drifting down from above */}
      <div
        key={bubbleKey}
        style={{
          background: 'var(--bubble-bg)',
          borderColor: 'var(--bubble-border)',
        }}
        className="animate-bubble-descend relative overflow-hidden rounded-[34px] border p-6 backdrop-blur-xl shadow-[inset_0_2px_20px_rgba(255,255,255,0.22),inset_0_-14px_32px_rgba(45,212,191,0.14),0_20px_50px_rgba(3,14,28,0.28)]"
      >
        {/* Glossy Bubble Reflections */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -left-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.26)_0%,rgba(45,212,191,0.08)_50%,transparent_72%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 left-7 h-5 w-16 -rotate-[18deg] rounded-full bg-white/25 blur-[1px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-6 h-8 w-8 rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.2)_0%,transparent_70%)]"
        />

        {/* Avatar matching umutships vector emblem */}
        <div className="relative flex flex-col items-start">
          <div className="relative group">
            <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-full border border-[var(--bubble-border)] bg-[#0b1f33]/90 overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.35)] flex items-center justify-center">
              <svg
                viewBox="0 0 160 160"
                className="w-full h-full transition-transform duration-300 group-hover:-translate-y-1"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="avatarOcean" cx="50%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#133353" />
                    <stop offset="100%" stopColor="#091a2c" />
                  </radialGradient>
                </defs>
                <circle cx="80" cy="80" r="80" fill="url(#avatarOcean)" />
                <polygon points="80,38 64,74 80,82" fill="#ffffff" />
                <polygon points="80,38 96,74 80,82" fill="#dbe4ee" />
                <polygon points="36,64 64,74 56,92" fill="#e2e8f0" />
                <polygon points="124,64 96,74 104,92" fill="#cbd5e1" />
                <polygon points="36,64 80,82 80,98 50,96" fill="#ffffff" />
                <polygon points="124,64 80,82 80,98 110,96" fill="#e6edf3" />
                <path
                  d="M34,104 C54,90 74,108 98,100 C112,95 121,88 128,82 C121,98 106,109 86,110 C64,111 49,100 34,104 Z"
                  fill="#2dd4bf"
                />
              </svg>
            </div>
          </div>

          {/* Identity */}
          <div className="mt-4 w-full">
            <h1 className="text-2xl font-bold tracking-tight text-[var(--bubble-text-heading)]">
              {PROFILE.name}
            </h1>
            <p className="mt-0.5 font-mono text-sm text-[var(--bubble-text-muted)]">
              {PROFILE.handle} <span aria-hidden="true">·</span> {PROFILE.pronouns}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--bubble-text-body)]">
              {PROFILE.tagline[lang]}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="mt-4 flex w-full items-center gap-2">
            <button
              type="button"
              onClick={onOpenContact}
              className="flex-1 rounded-xl border border-[var(--bubble-border)] bg-[var(--bg-button)]/80 px-3.5 py-2 text-xs font-medium text-[var(--bubble-text-heading)] hover:border-[var(--accent-color)] hover:bg-[var(--bg-button-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.sendBottle}
            </button>
            <button
              type="button"
              onClick={onReplayBubble}
              title={t.replay}
              aria-label={t.replay}
              className="inline-flex items-center justify-center rounded-xl border border-[var(--bubble-border)] bg-[var(--bg-button)]/60 px-3 py-2 text-xs font-medium text-[var(--bubble-text-muted)] hover:text-[var(--accent-color)] hover:border-[var(--accent-color)] transition-colors shrink-0 cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Clean unboxed followers metadata */}
          <div className="mt-4 flex items-center gap-2 text-xs text-[var(--bubble-text-muted)] tabular-nums">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-[var(--bubble-text-heading)]">{PROFILE.followers}</strong> followers
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong className="font-semibold text-[var(--bubble-text-heading)]">{PROFILE.following}</strong> following
            </span>
          </div>

          {/* Hairline divider */}
          <div className="my-4 h-px w-full bg-[var(--bubble-border)]" />

          {/* Contact & Links including GitHub */}
          <ul className="w-full space-y-2.5 text-xs text-[var(--bubble-text-body)]">
            <li className="flex items-start gap-2.5">
              <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--bubble-text-muted)]" aria-hidden="true" />
              <span className="leading-snug text-[var(--bubble-text-muted)]">{PROFILE.university[lang]}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Github className="h-3.5 w-3.5 shrink-0 text-[var(--bubble-text-muted)]" aria-hidden="true" />
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 truncate hover:text-[var(--accent-color)] transition-colors"
              >
                <span className="truncate">github.com/{PROFILE.handle}</span>
                <ExternalLink className="h-3 w-3 shrink-0 opacity-70" aria-hidden="true" />
              </a>
            </li>
            <li className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--bubble-text-muted)]" aria-hidden="true" />
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="truncate hover:text-[var(--accent-color)] transition-colors"
                >
                  {PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={t.copyEmail}
                className="inline-flex items-center gap-1 rounded px-1.5 py-1 text-[11px] text-[var(--bubble-text-muted)] hover:text-[var(--accent-color)] transition-colors shrink-0 cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3 w-3 text-[var(--accent-color)]" aria-hidden="true" />
                    <span className="text-[var(--accent-color)]">{t.copied}</span>
                  </>
                ) : (
                  <Copy className="h-3 w-3" aria-hidden="true" />
                )}
              </button>
            </li>
            <li className="flex items-center gap-2.5">
              <Link2 className="h-3.5 w-3.5 shrink-0 text-[var(--bubble-text-muted)]" aria-hidden="true" />
              <a
                href={PROFILE.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 truncate hover:text-[var(--accent-color)] transition-colors"
              >
                <span className="truncate">{PROFILE.website}</span>
                <ExternalLink className="h-3 w-3 shrink-0 opacity-70" aria-hidden="true" />
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[2px] border border-[var(--bubble-text-muted)] font-mono text-[9px] font-semibold text-[var(--bubble-text-muted)]">
                in
              </span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 truncate hover:text-[var(--accent-color)] transition-colors"
              >
                <span className="truncate">{PROFILE.linkedinLabel}</span>
                <ExternalLink className="h-3 w-3 shrink-0 opacity-70" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </aside>
  );
});
