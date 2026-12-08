import { useEffect, useRef, useState } from 'react';
import { Anchor, MoonStar, Sun, Sunset } from 'lucide-react';
import { COPY, PROFILE, type Lang, type ThemeId } from '../data/portfolio';
import { playThrottledWake, playWaveSplash } from '../utils/oceanAudio';
import { PaperShip, type FoldStage } from './PaperShip';

interface HarborFooterProps {
  lang: Lang;
  theme: ThemeId;
  foldStage: FoldStage;
  sailProgress: number;
  isMuted: boolean;
  onAdvanceSail: () => void;
  onSetSailProgress: (percent: number) => void;
  onAnchorToEnd: () => void;
}

const WEATHER_COPY: Record<ThemeId, { tr: string; en: string }> = {
  abyss: { tr: 'Yıldızlı Gece · Sakin Deniz', en: 'Starlight · Calm Seas' },
  daylight: { tr: 'Güneşli · Tatlı Rüzgar', en: 'Clear Sun · Fair Breeze' },
  sunset: { tr: 'Kızıl Alacakaranlık · Akşam Gelgiti', en: 'Amber Twilight · Dusk Tide' },
};

const STAR_COORDS = [
  { left: '12%', top: '18%', size: 2, opacity: 0.7 },
  { left: '24%', top: '34%', size: 1.5, opacity: 0.5 },
  { left: '38%', top: '14%', size: 2, opacity: 0.8 },
  { left: '52%', top: '26%', size: 1.5, opacity: 0.55 },
  { left: '66%', top: '16%', size: 2.5, opacity: 0.85 },
  { left: '78%', top: '32%', size: 1.5, opacity: 0.6 },
  { left: '88%', top: '12%', size: 2, opacity: 0.75 },
];

export function HarborFooter({
  lang,
  theme,
  foldStage,
  sailProgress,
  isMuted,
  onAdvanceSail,
  onSetSailProgress,
  onAnchorToEnd,
}: HarborFooterProps) {
  const t = COPY[lang].footer;
  const isDocked = sailProgress >= 100;
  const trackRef = useRef<HTMLDivElement>(null);
  const mutedRef = useRef(isMuted);
  mutedRef.current = isMuted;

  const [isDragging, setIsDragging] = useState(false);
  const [dragTilt, setDragTilt] = useState(0);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    lastX: number;
    didMove: boolean;
  }>({ active: false, startX: 0, lastX: 0, didMove: false });

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!dragStateRef.current.active || !trackRef.current) return;

      if (Math.abs(e.clientX - dragStateRef.current.startX) > 4) {
        dragStateRef.current.didMove = true;
        playThrottledWake(mutedRef.current);
      }

      const rect = trackRef.current.getBoundingClientRect();
      const usableWidth = Math.max(1, rect.width * 0.85);
      const relativeX = e.clientX - rect.left - rect.width * 0.08;
      const nextPercent = Math.round(Math.max(0, Math.min(100, (relativeX / usableWidth) * 100)));

      const velocityX = e.clientX - dragStateRef.current.lastX;
      dragStateRef.current.lastX = e.clientX;
      setDragTilt(Math.max(-14, Math.min(14, velocityX * 0.9)));
      onSetSailProgress(nextPercent);
    };

    const handlePointerUp = () => {
      if (!dragStateRef.current.active) return;
      dragStateRef.current.active = false;
      if (dragStateRef.current.didMove) {
        playWaveSplash(mutedRef.current, 0.7);
      }
      setIsDragging(false);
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
      lastX: e.clientX,
      didMove: false,
    };
    setIsDragging(true);
  };

  const harborLeftPercent = 3 + (sailProgress / 100) * 85;

  const skyBackground =
    theme === 'daylight'
      ? 'linear-gradient(180deg, #1b5c87 0%, #14496d 55%, #0c314d 100%)'
      : theme === 'sunset'
      ? 'linear-gradient(180deg, #27173f 0%, #6b2537 52%, #1d1636 100%)'
      : 'linear-gradient(180deg, var(--bg-canvas) 0%, var(--ocean-top) 55%, var(--ocean-bottom) 100%)';

  return (
    <footer
      id="harbor-end"
      className="relative mt-16 border-t border-[var(--border-color)] bg-[var(--bg-canvas)] overflow-hidden"
    >
      {/* Top Harbor Info & Dynamic Weather Readout */}
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8 py-5">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
          <span className="flex items-center gap-2">
            <Anchor
              className="h-3.5 w-3.5"
              style={{ color: isDocked ? 'var(--accent-color)' : 'var(--text-faint)' }}
              aria-hidden="true"
            />
            <span>{t.harborNote}</span>
          </span>

          <div className="flex flex-wrap items-center gap-4">
            {/* Dynamic Theme-Linked Weather Readout (unboxed clean metadata) */}
            <div
              aria-live="polite"
              className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-body)]"
            >
              {theme === 'abyss' && (
                <MoonStar className="h-3.5 w-3.5 text-[var(--accent-color)]" aria-hidden="true" />
              )}
              {theme === 'daylight' && (
                <Sun className="h-3.5 w-3.5 text-[#eab308]" aria-hidden="true" />
              )}
              {theme === 'sunset' && (
                <Sunset className="h-3.5 w-3.5 text-[#fb923c]" aria-hidden="true" />
              )}
              <span>{WEATHER_COPY[theme][lang]}</span>
            </div>

            {!isDocked && (
              <button
                type="button"
                onClick={() => {
                  playWaveSplash(isMuted, 1);
                  onAnchorToEnd();
                }}
                className="rounded-md border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--accent-color)] hover:border-[var(--accent-color)]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.sailHere}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Full-width Sky & Ocean Harbor Stage */}
      <div
        ref={trackRef}
        style={{ background: skyBackground }}
        onClick={
          !isDocked && !dragStateRef.current.didMove
            ? () => {
                playWaveSplash(isMuted, 0.9);
                onAdvanceSail();
              }
            : undefined
        }
        className={`relative h-36 w-full border-t border-[var(--border-color)]/60 ${
          isDragging ? 'cursor-grabbing' : !isDocked ? 'cursor-pointer' : 'cursor-default'
        }`}
      >
        {/* Theme-Based Dynamic Sky Layer */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {theme === 'abyss' && (
            <>
              {STAR_COORDS.map((star, idx) => (
                <span
                  key={idx}
                  style={{
                    left: star.left,
                    top: star.top,
                    width: `${star.size}px`,
                    height: `${star.size}px`,
                    opacity: star.opacity,
                  }}
                  className="absolute rounded-full bg-white"
                />
              ))}
              {/* Crescent Moon */}
              <svg
                viewBox="0 0 36 36"
                className="absolute right-[10%] top-4 h-7 w-7 text-[#e2e8f0]/85"
              >
                <path
                  d="M24 22.5A10.5 10.5 0 0 1 13.5 12c0-2.1.6-4 1.6-5.6A11 11 0 1 0 29.6 20.9c-1.6 1-3.5 1.6-5.6 1.6Z"
                  fill="currentColor"
                />
              </svg>
            </>
          )}

          {theme === 'daylight' && (
            <>
              {/* Sun Glow & Disc */}
              <div className="absolute right-[12%] top-2 h-16 w-16 rounded-full bg-[#fde047]/20 blur-md" />
              <div className="absolute right-[13%] top-4 h-10 w-10 rounded-full bg-gradient-to-br from-[#fef08a] to-[#facc15] shadow-[0_0_24px_rgba(250,204,21,0.5)]" />
              {/* Soft Drifting Daylight Clouds */}
              <div className="animate-wave-slow absolute left-[18%] top-6 h-4 w-16 rounded-full bg-white/20 blur-[1px]" />
              <div className="animate-wave-reverse absolute left-[52%] top-4 h-5 w-20 rounded-full bg-white/15 blur-[1px]" />
            </>
          )}

          {theme === 'sunset' && (
            <>
              {/* Twilight Stars appearing high in the dusk sky */}
              {STAR_COORDS.slice(0, 4).map((star, idx) => (
                <span
                  key={idx}
                  style={{
                    left: star.left,
                    top: star.top,
                    width: `${star.size}px`,
                    height: `${star.size}px`,
                    opacity: star.opacity * 0.65,
                  }}
                  className="absolute rounded-full bg-[#fde68a]"
                />
              ))}
              {/* Setting Coral-Amber Sun near the horizon */}
              <div className="absolute right-[16%] bottom-6 h-20 w-28 rounded-full bg-[#fb923c]/25 blur-lg" />
              <div className="absolute right-[18%] bottom-7 h-12 w-12 rounded-full bg-gradient-to-b from-[#fde047] via-[#fb923c] to-[#ea580c] opacity-90 shadow-[0_0_28px_rgba(251,146,60,0.45)]" />
            </>
          )}
        </div>

        {/* Paper Ship gliding & floating */}
        <div
          className={`${isDragging ? '' : 'origami-sail-transition'} absolute bottom-7 z-20`}
          style={{
            left: `${harborLeftPercent}%`,
            transition: isDragging ? 'none' : undefined,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <PaperShip
            foldStage={foldStage}
            isDocked={isDocked}
            isDragging={isDragging}
            dragTilt={dragTilt}
            size="md"
            onPointerDown={handleShipPointerDown}
            onClick={() => {
              if (dragStateRef.current.didMove) return;
              if (!isDocked) {
                playWaveSplash(isMuted, 0.9);
                onAdvanceSail();
              }
            }}
            ariaLabel={t.harborNote}
          />
        </div>

        {/* Bottom Harbor Pier / Buoy at the far right edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-6 bottom-6 z-10 flex items-end gap-1 opacity-75"
        >
          <div className="h-8 w-1 rounded-t bg-white/25" />
          <div className="h-5 w-6 rounded-t border-t border-x border-white/25 bg-black/30" />
        </div>

        {/* Continuous bottom waves */}
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="animate-wave-slow pointer-events-none absolute bottom-0 left-0 w-[108%] h-16"
        >
          <path
            d="M0,40 C240,18 480,62 720,40 C960,18 1200,58 1440,36 L1440,80 L0,80 Z"
            fill="var(--wave-fill)"
            fillOpacity="0.6"
          />
          <path
            d="M0,40 C240,18 480,62 720,40 C960,18 1200,58 1440,36"
            fill="none"
            stroke="var(--wave-stroke)"
            strokeWidth="2"
            strokeOpacity="0.75"
          />
        </svg>
      </div>

      {/* Quiet Footer Links */}
      <div className="border-t border-white/10 bg-[#071320]">
        <div className="mx-auto flex max-w-[1220px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-8 text-xs text-[#a5b8cc]">
          <span>{t.rights}</span>
          <div className="flex items-center gap-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a href={`mailto:${PROFILE.email}`} className="hover:text-white transition-colors">
              Email
            </a>
            <a
              href={PROFILE.website}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              KLU Shell
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
