import { useState } from 'react';
import { Compass } from 'lucide-react';
import { type Lang } from '../data/portfolio';

interface TechCompassSectionProps {
  lang: Lang;
}

type BearingId = 'linux' | 'game' | 'web' | 'ai';

interface CompassBearing {
  id: BearingId;
  cardinal: string;
  angle: number;
  label: Record<Lang, string>;
  title: Record<Lang, string>;
  tools: string;
  summary: Record<Lang, string>;
  projects: string[];
}

const BEARINGS: CompassBearing[] = [
  {
    id: 'linux',
    cardinal: 'N',
    angle: 0,
    label: { tr: 'Kuzey · Linux', en: 'North · Linux' },
    title: { tr: 'Linux & Terminal Ortamı', en: 'Linux & Terminal Craft' },
    tools: 'Ubuntu · GNOME · Bash · Dotfiles · Fastfetch',
    summary: {
      tr: 'Günlük geliştirme ortamımı Ubuntu üzerinde sade, klavye odaklı ve taşınabilir yapılandırmalarla kurguluyorum.',
      en: 'I shape my daily workspace on Ubuntu with reproducible dotfiles, GNOME theming, and keyboard-first terminal workflows.',
    },
    projects: ['SpiderVerse-Ubuntu', 'dotfiles', 'KLU Shell'],
  },
  {
    id: 'game',
    cardinal: 'E',
    angle: 90,
    label: { tr: 'Doğu · Oyun', en: 'East · Game Dev' },
    title: { tr: '2D Oyun & Fizik Sistemleri', en: '2D Game & Physics Systems' },
    tools: 'Godot Engine · GDScript · 2D RigidBody',
    summary: {
      tr: 'Oynanış hissiyatına odaklanan 2D fizik mekanikleri, modüler sahne yapıları ve ekip koordinasyonu üzerine çalışıyorum.',
      en: 'I focus on tactile 2D physics mechanics, modular scene architectures, and team-led game development in Godot.',
    },
    projects: ['Tost Flip'],
  },
  {
    id: 'web',
    cardinal: 'S',
    angle: 180,
    label: { tr: 'Güney · Web', en: 'South · Web' },
    title: { tr: 'Pratik Web & Sistem Araçları', en: 'Practical Web & Systems' },
    tools: 'TypeScript · React · Python · Flask · Tailwind',
    summary: {
      tr: 'Fikirleri kurulum gerektirmeyen, doğrudan tarayıcıda çalışan hızlı ve kullanışlı web uygulamalarına dönüştürüyorum.',
      en: 'I turn ideas into fast, zero-friction web applications and backend prototypes ready to ship.',
    },
    projects: ['KLU Shell', 'QRCard', 'GEODurak', 'Pediatrik Klinik Asistan'],
  },
  {
    id: 'ai',
    cardinal: 'W',
    angle: 270,
    label: { tr: 'Batı · Yapay Zeka', en: 'West · AI' },
    title: { tr: 'Yapay Zeka Destekli Geliştirme', en: 'AI-Assisted & RAG Workflows' },
    tools: 'Antigravity · Codex · Cursor · RAG',
    summary: {
      tr: 'Hızlı prototipleme, kod mimarisi ve literatür temelli RAG akışlarıyla karmaşık problemleri yalın çözümlere indiriyorum.',
      en: 'I combine agentic coding workflows with retrieval-augmented generation (RAG) to prototype and ship faster.',
    },
    projects: ['Pediatrik Klinik Asistan'],
  },
];

export function TechCompassSection({ lang }: TechCompassSectionProps) {
  const [activeId, setActiveId] = useState<BearingId>('linux');
  const active = BEARINGS.find((b) => b.id === activeId) ?? BEARINGS[0];

  return (
    <section className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface-soft)] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border-color)]">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-[var(--accent-color)]" aria-hidden="true" />
          <h3 className="text-base font-semibold text-[var(--text-heading)]">
            {lang === 'tr' ? 'Kaptan Pusulası · Odak Alanlarım' : 'Captain’s Compass · Core Stack'}
          </h3>
        </div>
        <span className="font-mono text-xs text-[var(--text-muted)]">
          {lang === 'tr'
            ? 'Yön seçerek kullandığım teknolojileri keşfedin'
            : 'Select a bearing to explore my core stack'}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-[200px_minmax(0,1fr)] gap-6 items-center">
        {/* Interactive Nautical Compass Rose */}
        <div className="flex flex-col items-center">
          <div className="relative h-44 w-44 select-none">
            <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
              {/* Outer compass rings */}
              <circle
                cx="90"
                cy="90"
                r="74"
                fill="var(--bg-canvas)"
                stroke="var(--border-color)"
                strokeWidth="1.5"
              />
              <circle
                cx="90"
                cy="90"
                r="58"
                fill="none"
                stroke="var(--border-color)"
                strokeDasharray="3 4"
                strokeWidth="1"
              />
              {/* Crosshair bearings */}
              <line x1="90" y1="24" x2="90" y2="156" stroke="var(--border-color)" strokeWidth="1" />
              <line x1="24" y1="90" x2="156" y2="90" stroke="var(--border-color)" strokeWidth="1" />

              {/* Rotating Compass Needle */}
              <g
                style={{
                  transformOrigin: '90px 90px',
                  transform: `rotate(${active.angle}deg)`,
                  transition: 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {/* North / Active pointer */}
                <polygon points="90,34 98,90 90,82 82,90" fill="var(--accent-color)" />
                {/* South counterweight */}
                <polygon points="90,146 97,90 90,98 83,90" fill="var(--text-muted)" opacity="0.45" />
                <circle cx="90" cy="90" r="5" fill="var(--bg-canvas)" stroke="var(--accent-color)" strokeWidth="2" />
              </g>
            </svg>

            {/* Cardinal Bearing Buttons (N / E / S / W) */}
            {BEARINGS.map((b) => {
              const isSelected = b.id === active.id;
              const posClass =
                b.cardinal === 'N'
                  ? 'top-0 left-1/2 -translate-x-1/2'
                  : b.cardinal === 'E'
                  ? 'right-0 top-1/2 -translate-y-1/2'
                  : b.cardinal === 'S'
                  ? 'bottom-0 left-1/2 -translate-x-1/2'
                  : 'left-0 top-1/2 -translate-y-1/2';

              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setActiveId(b.id)}
                  aria-label={b.label[lang]}
                  className={`absolute ${posClass} flex h-8 w-8 items-center justify-center rounded-full border font-mono text-xs font-bold transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[var(--accent-color)] bg-[var(--accent-color)] text-[var(--accent-ink)]'
                      : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:border-[var(--accent-color)] hover:text-[var(--text-heading)]'
                  }`}
                >
                  {b.cardinal}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Bearing Details */}
        <div className="min-w-0 space-y-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {BEARINGS.map((b) => {
              const isSelected = b.id === active.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setActiveId(b.id)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'border-[var(--accent-color)] bg-[var(--accent-soft)] text-[var(--text-heading)]'
                      : 'border-[var(--border-color)] bg-[var(--bg-canvas)] text-[var(--text-muted)] hover:text-[var(--text-heading)]'
                  }`}
                >
                  {b.label[lang]}
                </button>
              );
            })}
          </div>

          <div>
            <h4 className="text-base font-semibold text-[var(--text-heading)]">
              {active.title[lang]}
            </h4>
            <p className="mt-1 font-mono text-xs text-[var(--accent-color)]">
              {active.tools}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-body)]">
              {active.summary[lang]}
            </p>
          </div>

          <div className="pt-2 border-t border-[var(--border-color)]/70 flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
            <span className="font-medium text-[var(--text-heading)]">
              {lang === 'tr' ? 'İlgili Projeler:' : 'Related Projects:'}
            </span>
            <span className="font-mono text-[var(--link-color)]">
              {active.projects.join(' · ')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
