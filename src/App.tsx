import { useEffect, useState } from 'react';
import { BookOpen, ExternalLink, Moon, Sun, Sunset } from 'lucide-react';
import {
  COPY,
  PROFILE,
  THEME_OPTIONS,
  type Lang,
  type ProjectItem,
  type ThemeId,
} from './data/portfolio';
import { playPaperRustle, playWaveSplash, startOceanAmbience, stopOceanAmbience } from './utils/oceanAudio';
import { HarborFooter } from './components/HarborFooter';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { OceanBanner } from './components/OceanBanner';
import { type FoldStage } from './components/PaperShip';
import { ProfileBubble } from './components/ProfileBubble';
import { ContactModal, ProjectModal } from './components/ProjectModal';
import { ReadmeSections } from './components/ReadmeSections';

const THEME_STORAGE_KEY = 'umutships_theme';

export default function App() {
  const [lang, setLang] = useState<Lang>('tr');
  const [theme, setTheme] = useState<ThemeId>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'abyss' || saved === 'daylight' || saved === 'sunset') return saved;
    } catch {
      // ignore storage errors
    }
    return 'abyss';
  });
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [foldStage, setFoldStage] = useState<FoldStage>(5);
  const [sailProgress, setSailProgress] = useState<number>(15);
  const [shipMode, setShipMode] = useState<'fold' | 'sail'>('fold');
  const [bubbleKey, setBubbleKey] = useState<number>(1);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [contactOpen, setContactOpen] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    if (theme === 'daylight') {
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    return () => {
      stopOceanAmbience();
    };
  }, []);

  const handleToggleSound = () => {
    setIsMuted((prev) => {
      const nextMuted = !prev;
      if (!nextMuted) {
        startOceanAmbience();
        playWaveSplash(false, 0.7);
      } else {
        stopOceanAmbience();
      }
      return nextMuted;
    });
  };

  const navCopy = COPY[lang].nav;

  const handleAdvanceSail = (targetPercent?: number) => {
    setFoldStage(5);
    setShipMode('sail');
    setSailProgress((prev) => {
      if (prev >= 100) return 100;
      if (typeof targetPercent === 'number') {
        return Math.min(100, Math.max(prev + 12, targetPercent));
      }
      return Math.min(100, prev + 22);
    });
  };

  const handleResetVoyage = () => {
    setSailProgress(0);
    setFoldStage(5);
  };

  const handleAnchorToEnd = () => {
    setFoldStage(5);
    setShipMode('sail');
    setSailProgress(100);
  };

  const handleSailToPageEnd = () => {
    setFoldStage(5);
    setShipMode('sail');
    setSailProgress(100);
    const harborEl = document.getElementById('harbor-end');
    if (harborEl) {
      harborEl.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  };

  const renderThemeIcon = (id: ThemeId) => {
    if (id === 'daylight') return <Sun className="h-3 w-3" aria-hidden="true" />;
    if (id === 'sunset') return <Sunset className="h-3 w-3" aria-hidden="true" />;
    return <Moon className="h-3 w-3" aria-hidden="true" />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-body)] transition-colors duration-300">
      {/* Strict 3-Zone Top Bar Contract */}
      <header
        style={{ backgroundColor: 'var(--bg-header)' }}
        className="sticky top-0 z-40 border-b border-[var(--border-color)] backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-[1220px] items-center justify-between gap-8 px-4 py-3.5 sm:px-8">
          <a
            href="#top"
            className="font-mono text-base font-bold tracking-tight text-[var(--text-heading)] hover:text-[var(--accent-color)] transition-colors whitespace-nowrap shrink-0"
          >
            umutships
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--text-muted)]"
          >
            <a
              href="#about"
              className="hover:text-[var(--text-heading)] transition-colors whitespace-nowrap shrink-0"
            >
              {navCopy.about}
            </a>
            <a
              href="#interests"
              className="hover:text-[var(--text-heading)] transition-colors whitespace-nowrap shrink-0"
            >
              {navCopy.interests}
            </a>
            <a
              href="#projects"
              className="hover:text-[var(--text-heading)] transition-colors whitespace-nowrap shrink-0"
            >
              {navCopy.projects}
            </a>
            <a
              href="#terminal"
              className="hover:text-[var(--text-heading)] transition-colors whitespace-nowrap shrink-0"
            >
              {navCopy.terminal}
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="rounded-lg bg-[var(--accent-color)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {navCopy.contact}
            </button>
          </div>
        </div>
      </header>

      {/* Main GitHub-inspired 2-Column Workspace */}
      <main id="top" className="mx-auto w-full max-w-[1220px] flex-1 px-4 pt-8 sm:px-8 lg:pt-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[310px_minmax(0,1fr)] items-start">
          {/* Left Column: Transparent Floating Sea-Bubble Profile */}
          <div className="lg:sticky lg:top-20">
            <ProfileBubble
              lang={lang}
              bubbleKey={bubbleKey}
              onReplayBubble={() => setBubbleKey((k) => k + 1)}
              onOpenContact={() => setContactOpen(true)}
            />
          </div>

          {/* Right Column: umutships / README.md Container */}
          <div className="min-w-0 rounded-xl border border-[var(--border-color)] bg-[var(--bg-canvas)]">
            {/* README.md File Header Bar with Theme Switcher & TR/EN Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-3 rounded-t-xl sm:px-6">
              <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-body)] min-w-0">
                <BookOpen className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 truncate hover:text-[var(--link-color)] transition-colors"
                >
                  <span className="text-[var(--text-muted)]">umutships</span>
                  <span className="text-[var(--text-faint)]">/</span>
                  <span className="font-semibold text-[var(--text-heading)]">README.md</span>
                  <ExternalLink className="h-3 w-3 shrink-0 opacity-70" aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {/* 3-Theme Selector */}
                <div
                  role="group"
                  aria-label={lang === 'tr' ? 'Tema seçimi' : 'Theme selection'}
                  className="flex items-center gap-1 rounded-md border border-[var(--border-color)] bg-[var(--bg-canvas)] p-0.5"
                >
                  {(Object.keys(THEME_OPTIONS) as ThemeId[]).map((id) => {
                    const active = theme === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setTheme(id)}
                        className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[var(--bg-button)] text-[var(--accent-color)]'
                            : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
                        }`}
                      >
                        {renderThemeIcon(id)}
                        <span>{THEME_OPTIONS[id][lang]}</span>
                      </button>
                    );
                  })}
                </div>

                {/* TR / EN Language Switcher */}
                <div
                  role="group"
                  aria-label="Language switch"
                  className="flex items-center gap-1 rounded-md border border-[var(--border-color)] bg-[var(--bg-canvas)] p-0.5 shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => setLang('tr')}
                    className={`rounded px-2 py-0.5 font-mono text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      lang === 'tr'
                        ? 'bg-[var(--bg-button)] text-[var(--accent-color)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
                    }`}
                  >
                    TR
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`rounded px-2 py-0.5 font-mono text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      lang === 'en'
                        ? 'bg-[var(--bg-button)] text-[var(--accent-color)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>
            </div>

            {/* README Body */}
            <div className="p-4 sm:p-6 lg:p-8 space-y-10">
              <OceanBanner
                lang={lang}
                foldStage={foldStage}
                setFoldStage={setFoldStage}
                sailProgress={sailProgress}
                onAdvanceSail={handleAdvanceSail}
                onSetSailProgress={setSailProgress}
                onSailToPageEnd={handleSailToPageEnd}
                onResetVoyage={handleResetVoyage}
                mode={shipMode}
                setMode={setShipMode}
                isMuted={isMuted}
                onToggleMute={handleToggleSound}
              />

              <ReadmeSections
                lang={lang}
                onSelectProject={(project) => setSelectedProject(project)}
              />

              <InteractiveTerminal
                lang={lang}
                onFoldCommand={() => {
                  setShipMode('fold');
                  playPaperRustle(isMuted);
                  setFoldStage((prev) => (((prev + 1) % 6) as FoldStage));
                }}
                onSailCommand={() => {
                  playWaveSplash(isMuted, 1);
                  handleAdvanceSail();
                }}
                onAnchorCommand={() => {
                  playWaveSplash(isMuted, 1);
                  handleAnchorToEnd();
                }}
                onResetCommand={() => {
                  playWaveSplash(isMuted, 0.5);
                  handleResetVoyage();
                }}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Page-End Harbor Footer */}
      <HarborFooter
        lang={lang}
        theme={theme}
        foldStage={foldStage}
        sailProgress={sailProgress}
        isMuted={isMuted}
        onAdvanceSail={() => handleAdvanceSail()}
        onSetSailProgress={setSailProgress}
        onAnchorToEnd={handleAnchorToEnd}
      />

      {/* Modals */}
      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />
      <ContactModal
        isOpen={contactOpen}
        lang={lang}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
