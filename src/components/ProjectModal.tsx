import { useEffect, useState } from 'react';
import { Check, ExternalLink, X } from 'lucide-react';
import { COPY, PROFILE, type Lang, type ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Lang;
  onClose: () => void;
}

export function ProjectModal({ project, lang, onClose }: ProjectModalProps) {
  const t = COPY[lang].modal;

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-color)] pb-4">
          <div>
            <p className="font-mono text-xs text-[var(--accent-color)]">
              {project.repoSlug} <span aria-hidden="true">·</span> {project.year}
            </p>
            <h3 id="project-modal-title" className="mt-1 text-xl font-bold text-[var(--text-heading)]">
              {project.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-button)] hover:text-[var(--text-heading)] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-4 text-sm text-[var(--text-body)]">
          <p className="leading-relaxed">{project.details[lang]}</p>

          <div className="grid gap-3 sm:grid-cols-2 border-t border-[var(--border-color)] pt-4">
            <div>
              <span className="block text-xs font-medium text-[var(--text-muted)]">{t.role}</span>
              <span className="mt-1 block text-xs text-[var(--text-heading)]">{project.role[lang]}</span>
            </div>
            <div>
              <span className="block text-xs font-medium text-[var(--text-muted)]">{t.stack}</span>
              <span className="mt-1 block font-mono text-xs text-[var(--accent-color)]">
                {project.stack.join(' · ')}
              </span>
            </div>
          </div>

          <div className="border-t border-[var(--border-color)] pt-4">
            <span className="block text-xs font-medium text-[var(--text-muted)] mb-2">{t.highlights}</span>
            <ul className="space-y-1.5 text-xs text-[var(--text-body)] list-disc pl-4">
              {project.highlights[lang].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[var(--border-color)] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-button)] px-4 py-2 text-xs font-medium text-[var(--text-heading)] hover:bg-[var(--bg-button-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.close}
          </button>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-medium text-[var(--text-heading)] hover:border-[var(--link-color)] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{t.visitRepo}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-color)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.visitLive}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

interface ContactModalProps {
  isOpen: boolean;
  lang: Lang;
  onClose: () => void;
}

export function ContactModal({ isOpen, lang, onClose }: ContactModalProps) {
  const t = COPY[lang].modal;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [copiedAddr, setCopiedAddr] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subjectText = `umutships Portfolio — ${name.trim() || 'İletişim'}`;
  const bodyText = `${message.trim()}\n\n— ${name.trim()} (${email.trim()})`;
  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
  const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    window.location.href = mailtoUrl;
    setSent(true);
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedAddr(true);
      window.setTimeout(() => setCopiedAddr(false), 2000);
    } catch {
      setCopiedAddr(false);
    }
  };

  const handleClose = () => {
    setSent(false);
    setCopiedAddr(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-color)] pb-4">
          <div>
            <h3 id="contact-modal-title" className="text-lg font-bold text-[var(--text-heading)]">
              {t.contactTitle}
            </h3>
            <p className="mt-1 text-xs text-[var(--text-muted)]">{t.contactSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label={t.close}
            className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-button)] hover:text-[var(--text-heading)] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {sent ? (
          <div className="py-6 text-center space-y-4">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-color)]">
              <Check className="h-5 w-5" />
            </div>
            <div className="space-y-1.5">
              <h4 className="text-base font-semibold text-[var(--text-heading)]">{t.sentTitle}</h4>
              <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                {lang === 'tr'
                  ? 'Göndermeyi tamamlayın. Uygulama açılmadıysa aşağıdaki düğmeyle doğrudan tarayıcıdan Gmail üzerinden gönderebilirsiniz.'
                  : 'Finish sending the message there. If the app did not open, send directly through Gmail in your browser below.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <a
                href={gmailWebUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-color)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{lang === 'tr' ? "Gmail'de Aç" : 'Open in Gmail'}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleCopyAddress}
                className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-medium text-[var(--text-heading)] hover:border-[var(--accent-color)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedAddr
                  ? lang === 'tr'
                    ? 'Adres Kopyalandı'
                    : 'Email Copied'
                  : PROFILE.email}
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-button)] px-3.5 py-2 text-xs font-medium text-[var(--text-heading)] hover:bg-[var(--bg-button-hover)] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.close}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.namePlaceholder}
              className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-heading)] placeholder-[var(--text-faint)] focus:border-[var(--accent-color)] focus:outline-none"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.emailPlaceholder}
              className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-heading)] placeholder-[var(--text-faint)] focus:border-[var(--accent-color)] focus:outline-none"
            />
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.messagePlaceholder}
              className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-heading)] placeholder-[var(--text-faint)] focus:border-[var(--accent-color)] focus:outline-none resize-none"
            />
            <div className="flex items-center justify-between gap-3 pt-2">
              <span className="font-mono text-[11px] text-[var(--text-muted)] truncate">
                {PROFILE.email}
              </span>
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-button)] px-4 py-2 text-xs font-medium text-[var(--text-heading)] hover:bg-[var(--bg-button-hover)] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.close}
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[var(--accent-color)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.sendButton}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
