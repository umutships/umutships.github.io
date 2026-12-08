import { useEffect, useRef, useState } from 'react';
import { Anchor, Compass, RotateCcw, Sparkles, Volume2, VolumeX, Wind } from 'lucide-react';
import { COPY, type Lang } from '../data/portfolio';
import { playPaperRustle, playThrottledWake, playWaveSplash } from '../utils/oceanAudio';
import { MiniKraken } from './MiniKraken';
import { PaperShip, type FoldStage } from './PaperShip';

interface OceanBannerProps {
  lang: Lang;
  foldStage: FoldStage;
  setFoldStage: (stage: FoldStage | ((prev: FoldStage) => FoldStage)) => void;
  sailProgress: number; // 0 to 100
  onAdvanceSail: (targetPercent?: number) => void;
  onSetSailProgress: (percent: number) => void;
  onSailToPageEnd: () => void;
  onResetVoyage: () => void;
  mode: 'fold' | 'sail';
  setMode: (mode: 'fold' | 'sail') => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export function OceanBanner({
  lang,
  foldStage,
  setFoldStage,
  sailProgress,
  onAdvanceSail,
  onSetSailProgress,
  onSailToPageEnd,
  onResetVoyage,
  mode,
  setMode,
  isMuted,
  onToggleMute,
}: OceanBannerProps) {
  const t = COPY[lang].banner;
  const [isAutoFolding, setIsAutoFolding] = useState(false);
  const [sailBurst, setSailBurst] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffsetY, setDragOffsetY] = useState(0);
  const [dragTilt, setDragTilt] = useState(0);

  const oceanRef = useRef<HTMLDivElement>(null);
  const timerRefs = useRef<number[]>([]);
  const mutedRef = useRef(isMuted);
  mutedRef.current = isMuted;

  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    lastX: number;
    didMove: boolean;
  }>({ active: false, startX: 0, startY: 0, lastX: 0, didMove: false });

  const isDocked = sailProgress >= 100;

  useEffect(() => {
    return () => {
      timerRefs.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!dragStateRef.current.active || !oceanRef.current) return;

      const dxFromStart = Math.abs(e.clientX - dragStateRef.current.startX);
      const dyFromStart = Math.abs(e.clientY - dragStateRef.current.startY);
      if (dxFromStart > 4 || dyFromStart > 4) {
        dragStateRef.current.didMove = true;
        playThrottledWake(mutedRef.current);
      }

      const rect = oceanRef.current.getBoundingClientRect();
      const usableWidth = Math.max(1, rect.width * 0.8);
      const relativeX = e.clientX - rect.left - rect.width * 0.1;
      const nextPercent = Math.round(Math.max(0, Math.min(100, (relativeX / usableWidth) * 100)));

      const deltaY = Math.max(-36, Math.min(14, e.clientY - dragStateRef.current.startY));
      const velocityX = e.clientX - dragStateRef.current.lastX;
      dragStateRef.current.lastX = e.clientX;
      const nextTilt = Math.max(-14, Math.min(14, velocityX * 0.9));

      onSetSailProgress(nextPercent);
      setDragOffsetY(deltaY);
      setDragTilt(nextTilt);
    };

    const handlePointerUp = () => {
      if (!dragStateRef.current.active) return;
      dragStateRef.current.active = false;
      if (dragStateRef.current.didMove) {
        playWaveSplash(mutedRef.current, 0.7);
      }
      setIsDragging(false);
      setDragOffsetY(0);
      setDragTilt(0);
      window.setTimeout(() => {
        dragStateRef.current.didMove = false;
      }, 60);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [onSetSailProgress]);

  const handleShipPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      didMove: false,
    };
    setIsDragging(true);
  };

  const triggerFoldSequence = () => {
    timerRefs.current.forEach((id) => window.clearTimeout(id));
    timerRefs.current = [];
    setIsAutoFolding(true);
    setFoldStage(0);
    playPaperRustle(isMuted);

    const steps: FoldStage[] = [1, 2, 3, 4, 5];
    steps.forEach((stage, idx) => {
      const id = window.setTimeout(() => {
        setFoldStage(stage);
        playPaperRustle(mutedRef.current);
        if (stage === 5) {
          setIsAutoFolding(false);
        }
      }, (idx + 1) * 650);
      timerRefs.current.push(id);
    });
  };

  const handleShipClick = () => {
    if (dragStateRef.current.didMove) return;

    if (mode === 'fold') {
      playPaperRustle(isMuted);
      setFoldStage((prev) => (((prev + 1) % 6) as FoldStage));
      return;
    }

    if (foldStage < 5) {
      triggerFoldSequence();
      return;
    }

    if (!isDocked) {
      playWaveSplash(isMuted, 1);
      setSailBurst(true);
      window.setTimeout(() => setSailBurst(false), 500);
      onAdvanceSail();
    } else {
      playWaveSplash(isMuted, 0.55);
    }
  };

  const handleOceanClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragStateRef.current.didMove) return;
    if (mode !== 'sail') return;
    if (foldStage < 5) {
      playPaperRustle(isMuted);
      setFoldStage(5);
      return;
    }
    if (isDocked || !oceanRef.current) return;

    const rect = oceanRef.current.getBoundingClientRect();
    const clickRatio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const clickedPercent = Math.round(clickRatio * 100);

    playWaveSplash(isMuted, 0.9);
    setSailBurst(true);
    window.setTimeout(() => setSailBurst(false), 500);

    if (clickedPercent > sailProgress + 6) {
      onAdvanceSail(clickedPercent);
    } else {
      onAdvanceSail();
    }
  };

  const shipLeftPercent = 4 + (sailProgress / 100) * 80;

  return (
    <section
      aria-label="UMUTSHIPS interactive ocean banner"
      style={{
        background: 'linear-gradient(180deg, var(--ocean-top) 0%, var(--ocean-mid) 58%, var(--ocean-bottom) 100%)',
      }}
      className="relative overflow-hidden rounded-xl border border-[var(--border-color)]"
    >
      {/* Top interactive toolbar inside banner */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-black/25 px-4 py-2.5 backdrop-blur-sm sm:px-6">
        <div className="flex items-center gap-1 rounded-lg bg-black/35 p-1 border border-white/10">
          <button
            type="button"
            onClick={() => setMode('fold')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'fold'
                ? 'bg-white/15 text-white border border-white/25'
                : 'text-[#a5b8cc] hover:text-white'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.modeFold}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('sail');
              if (foldStage < 5) {
                playPaperRustle(isMuted);
                setFoldStage(5);
              }
            }}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'sail'
                ? 'bg-[var(--accent-color)]/20 text-[var(--accent-color)] border border-[var(--accent-color)]/45'
                : 'text-[#a5b8cc] hover:text-white'
            }`}
          >
            <Wind className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.modeSail}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? (lang === 'tr' ? 'Dalga ve rüzgar ambiyansını aç' : 'Enable ocean ambience & sound') : (lang === 'tr' ? 'Sesi kapat' : 'Mute sound')}
            title={isMuted ? (lang === 'tr' ? 'Dalga & Rüzgar Ambiyansını Aç' : 'Turn On Ambience') : (lang === 'tr' ? 'Sesi Kapat' : 'Mute')}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isMuted
                ? 'border-white/15 bg-black/25 text-[#9fb3c8] hover:text-white'
                : 'border-[var(--accent-color)]/50 bg-[var(--accent-color)]/15 text-[var(--accent-color)] hover:bg-[var(--accent-color)]/25'
            }`}
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>
              {isMuted
                ? lang === 'tr'
                  ? 'Ses'
                  : 'Sound'
                : lang === 'tr'
                ? 'Ambiyans Açık'
                : 'Ambience On'}
            </span>
          </button>
          <button
            type="button"
            onClick={triggerFoldSequence}
            disabled={isAutoFolding}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-black/30 px-3 py-1.5 text-xs font-medium text-white hover:border-white/35 transition-colors disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t.autoFold}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playWaveSplash(isMuted, 1);
              onSailToPageEnd();
            }}
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-color)]/45 bg-black/30 px-3 py-1.5 text-xs font-medium text-[var(--accent-color)] hover:bg-black/45 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Anchor className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === 'tr' ? 'Sayfa Sonuna Yüzdür' : 'Sail to Page End'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playWaveSplash(isMuted, 0.5);
              onResetVoyage();
            }}
            aria-label={t.resetShip}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-black/25 px-3 py-1.5 text-xs font-medium text-[#a5b8cc] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.resetShip}</span>
          </button>
        </div>
      </div>

      {/* Main Ocean Stage */}
      <div
        ref={oceanRef}
        onClick={handleOceanClick}
        className={`relative h-[270px] sm:h-[300px] w-full select-none ${
          isDragging
            ? 'cursor-grabbing'
            : mode === 'sail' && !isDocked
            ? 'cursor-pointer'
            : 'cursor-default'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_30%,rgba(255,255,255,0.08),transparent_48%)]"
        />

        <div className="relative z-10 flex flex-col justify-between h-full px-6 pt-7 pb-4 sm:px-10">
          <div className="max-w-xl">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[0.06em] text-white text-balance">
              UMUTSHIPS
            </h2>
            <p className="mt-2 text-sm text-[#c4d4e3] max-w-md">
              {t.subtitle}
            </p>
          </div>

          <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 text-xs text-[#a5b8cc]">
            <span className="font-mono">
              {mode === 'fold'
                ? `${t.foldStepLabel[foldStage]} · ${t.foldHint}`
                : isDocked
                ? t.dockedLabel
                : t.sailHint}
            </span>
            <span className="font-mono tabular-nums text-[var(--wave-dash)]">
              {sailProgress} / 100 {t.voyageUnit}
            </span>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-5 bottom-[54px] z-10 flex flex-col items-center opacity-80"
        >
          <Compass
            className="h-5 w-5 transition-colors duration-300"
            style={{ color: isDocked ? 'var(--wave-dash)' : '#5f7b96' }}
          />
          <div
            className="mt-1 h-6 w-px"
            style={{ background: 'linear-gradient(to bottom, var(--wave-stroke), transparent)' }}
          />
        </div>

        {/* Interactive Origami Paper Ship */}
        <div
          className={`${isDragging ? '' : 'origami-sail-transition'} absolute bottom-[46px] z-20`}
          style={{
            left: `${shipLeftPercent}%`,
            transform: `translate3d(0, ${dragOffsetY}px, 0)`,
            transition: isDragging
              ? 'none'
              : 'left 1.1s cubic-bezier(0.16, 1, 0.3, 1), transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <PaperShip
            foldStage={foldStage}
            isDocked={isDocked}
            isSailingBurst={sailBurst}
            isDragging={isDragging}
            dragTilt={dragTilt}
            size="lg"
            onClick={handleShipClick}
            onPointerDown={handleShipPointerDown}
            ariaLabel={mode === 'fold' ? t.foldHint : t.sailHint}
          />
        </div>

        {/* Little Kraken peeking out from behind the foreground ocean wave */}
        <div className="absolute right-[16%] bottom-[16px] z-10">
          <MiniKraken
            onClick={() => {
              playWaveSplash(isMuted, 1.1);
              if (mode === 'sail' && !isDocked) {
                setSailBurst(true);
                window.setTimeout(() => setSailBurst(false), 500);
                onAdvanceSail();
              }
            }}
            ariaLabel={lang === 'tr' ? 'Denizdeki küçük kraken' : 'Little ocean kraken'}
          />
        </div>

        {/* Animated Double Ocean Waves */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 overflow-hidden">
          <svg
            viewBox="0 0 1200 100"
            preserveAspectRatio="none"
            className="animate-wave-reverse absolute bottom-3 left-0 w-[112%] h-20"
          >
            <path
              d="M0,48 C150,24 300,68 450,46 C600,24 750,66 900,44 C1050,22 1140,54 1200,40"
              fill="none"
              stroke="var(--wave-dash)"
              strokeWidth="2.2"
              strokeDasharray="6 6"
              strokeOpacity="0.65"
            />
          </svg>

          <svg
            viewBox="0 0 1200 100"
            preserveAspectRatio="none"
            className="animate-wave-slow absolute bottom-0 left-0 z-10 w-[112%] h-20"
          >
            <path
              d="M0,56 C180,76 340,32 520,54 C700,76 860,34 1040,56 C1120,66 1170,54 1200,50 L1200,100 L0,100 Z"
              fill="var(--wave-fill)"
              fillOpacity="0.65"
            />
            <path
              d="M0,56 C180,76 340,32 520,54 C700,76 860,34 1040,56 C1120,66 1170,54 1200,50"
              fill="none"
              stroke="var(--wave-stroke)"
              strokeWidth="2.4"
              strokeOpacity="0.85"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
