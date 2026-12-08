import { memo, useRef, useState } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import { COPY, PROFILE, PROJECTS, type Lang } from '../data/portfolio';

interface TerminalLine {
  id: number;
  type: 'cmd' | 'out';
  text: string;
}

interface InteractiveTerminalProps {
  lang: Lang;
  onFoldCommand: () => void;
  onSailCommand: () => void;
  onAnchorCommand: () => void;
  onResetCommand: () => void;
}

const QUICK_COMMANDS = ['help', 'whoami', 'sail', 'fold', 'anchor', 'projects', 'clear'] as const;

export const InteractiveTerminal = memo(function InteractiveTerminal({
  lang,
  onFoldCommand,
  onSailCommand,
  onAnchorCommand,
  onResetCommand,
}: InteractiveTerminalProps) {
  const t = COPY[lang].readme;
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      id: 1,
      type: 'out',
      text:
        lang === 'tr'
          ? 'umutships güverte kabuğuna hoş geldiniz. Komutlar için "help" yazın.'
          : 'Welcome to umutships deck shell. Type "help" for available commands.',
    },
  ]);
  const nextId = useRef(2);
  const scrollRef = useRef<HTMLDivElement>(null);

  const pushLines = (cmdText: string, outputs: string[]) => {
    setHistory((prev) => {
      const next = [
        ...prev,
        { id: nextId.current++, type: 'cmd' as const, text: cmdText },
        ...outputs.map((line) => ({ id: nextId.current++, type: 'out' as const, text: line })),
      ];
      return next;
    });
    window.requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    });
  };

  const runCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;
    const cmd = trimmed.toLowerCase();

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    if (cmd === 'help') {
      pushLines(trimmed, [
        lang === 'tr'
          ? 'Komutlar: whoami · projects · git status · fold · sail · anchor · reset · clear'
          : 'Commands: whoami · projects · git status · fold · sail · anchor · reset · clear',
      ]);
      return;
    }

    if (cmd === 'whoami') {
      pushLines(trimmed, [
        `${PROFILE.name} (${PROFILE.handle}) — ${PROFILE.university[lang]}`,
        `${PROFILE.email} · ${PROFILE.website}`,
      ]);
      return;
    }

    if (cmd === 'projects' || cmd === 'ls') {
      pushLines(
        trimmed,
        PROJECTS.map((p) => `${p.repoSlug} — ${p.description[lang]} [${p.stack.join(', ')}]`)
      );
      return;
    }

    if (cmd === 'git status') {
      pushLines(trimmed, [
        'On branch main',
        'Your paper ship is seaworthy and ready to deploy.',
      ]);
      return;
    }

    if (cmd === 'fold') {
      onFoldCommand();
      pushLines(trimmed, [
        lang === 'tr'
          ? 'Kağıt bir sonraki origami aşamasına katlandı.'
          : 'Folded paper to the next origami stage.',
      ]);
      return;
    }

    if (cmd === 'sail') {
      onSailCommand();
      pushLines(trimmed, [
        lang === 'tr'
          ? 'Rüzgar yakalandı — kağıttan gemi okyanusta ilerliyor.'
          : 'Caught the wind — paper ship gliding forward across the ocean.',
      ]);
      return;
    }

    if (cmd === 'anchor') {
      onAnchorCommand();
      pushLines(trimmed, [
        lang === 'tr'
          ? 'Gemi sayfa sonu limanına demirledi ve dalgalarda salınıyor.'
          : 'Ship anchored at the page-end harbor with gentle wave motion.',
      ]);
      return;
    }

    if (cmd === 'reset') {
      onResetCommand();
      pushLines(trimmed, [
        lang === 'tr'
          ? 'Rota başlangıç noktasına sıfırlandı.'
          : 'Voyage reset to starting coordinates.',
      ]);
      return;
    }

    pushLines(trimmed, [
      lang === 'tr'
        ? `bash: ${trimmed}: komut bulunamadı ("help" deneyin)`
        : `bash: ${trimmed}: command not found (try "help")`,
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <section id="terminal" className="scroll-mt-24">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-[var(--border-color)]">
        <div className="flex items-center gap-2">
          <TerminalIcon className="h-4 w-4 text-[var(--accent-color)]" aria-hidden="true" />
          <h2 className="text-xl font-semibold tracking-tight text-[var(--text-heading)]">
            {t.terminalTitle}
          </h2>
        </div>
        <span className="font-mono text-xs text-[var(--text-muted)]">{t.terminalSubtitle}</span>
      </div>

      <div className="mt-4 overflow-hidden rounded-lg border border-[var(--border-color)] bg-[var(--bg-inset)]">
        {/* Terminal window header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-2">
          <span className="font-mono text-xs text-[var(--text-muted)]">umutships@ocean: ~/README.md</span>
          <div className="flex flex-wrap items-center gap-1.5">
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => runCommand(cmd)}
                className="rounded border border-[var(--border-color)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-body)] hover:border-[var(--accent-color)]/60 hover:text-[var(--accent-color)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>

        {/* Output buffer */}
        <div
          ref={scrollRef}
          className="h-44 overflow-y-auto px-4 py-3 font-mono text-xs leading-relaxed space-y-1.5"
        >
          {history.map((line) => (
            <div key={line.id} className={line.type === 'cmd' ? 'text-[var(--text-heading)]' : 'text-[var(--text-muted)]'}>
              {line.type === 'cmd' ? (
                <span>
                  <span className="text-[var(--accent-color)]">umutships@ocean</span>
                  <span className="text-[var(--text-muted)]">:~$ </span>
                  {line.text}
                </span>
              ) : (
                <span>{line.text}</span>
              )}
            </div>
          ))}
        </div>

        {/* Interactive command prompt */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-[var(--border-color)] bg-[var(--bg-canvas)] px-4 py-2.5 font-mono text-xs"
        >
          <label htmlFor="deck-terminal-input" className="shrink-0 text-[var(--accent-color)]">
            umutships@ocean:~$
          </label>
          <input
            id="deck-terminal-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={lang === 'tr' ? 'komut yazın (ör. sail)...' : 'type command (e.g. sail)...'}
            autoComplete="off"
            spellCheck={false}
            className="w-full bg-transparent text-[var(--text-heading)] placeholder-[var(--text-faint)] focus:outline-none"
          />
        </form>
      </div>
    </section>
  );
});
