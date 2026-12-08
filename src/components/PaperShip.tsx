export type FoldStage = 0 | 1 | 2 | 3 | 4 | 5;

interface PaperShipProps {
  foldStage: FoldStage;
  isDocked?: boolean;
  isSailingBurst?: boolean;
  isDragging?: boolean;
  dragTilt?: number;
  size?: 'md' | 'lg';
  onClick?: () => void;
  onPointerDown?: (e: React.PointerEvent<HTMLButtonElement>) => void;
  ariaLabel?: string;
}

/**
 * Interactive 6-Stage Origami Paper Ship using pure CSS 3D transitions for folding,
 * continuous CSS keyframe 'float' animation, and a little Linux Penguin captain at the bow.
 */
export function PaperShip({
  foldStage,
  isDocked = false,
  isSailingBurst = false,
  isDragging = false,
  dragTilt = 0,
  size = 'lg',
  onClick,
  onPointerDown,
  ariaLabel = 'Interactive origami paper ship',
}: PaperShipProps) {
  const dimensions = size === 'lg' ? 'w-32 h-24 sm:w-36 sm:h-28' : 'w-20 h-16';

  return (
    <button
      type="button"
      onClick={onClick}
      onPointerDown={onPointerDown}
      aria-label={ariaLabel}
      style={
        isDragging
          ? { transform: `rotate(${dragTilt}deg) scale(1.06)`, touchAction: 'none' }
          : { touchAction: 'none' }
      }
      className={`origami-scene group relative select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2dd4bf] rounded-xl transition-transform duration-150 ${
        isDragging
          ? 'cursor-grabbing'
          : `cursor-grab hover:scale-105 active:scale-95 ${
              isDocked ? 'animate-ship-float-docked' : 'animate-ship-float'
            }`
      } ${dimensions}`}
    >
      {/* Subtle wake / water splash ring on sail click */}
      {isSailingBurst && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 bottom-1 h-4 rounded-full border border-[#2dd4bf]/70 animate-ping"
        />
      )}

      <svg
        viewBox="0 0 180 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)] overflow-visible"
      >
        <defs>
          <linearGradient id="paperLight" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </linearGradient>
          <linearGradient id="paperMid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e6edf3" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
          <linearGradient id="paperShadow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
        </defs>

        {/* Stage 0: Flat Origami Paper Sheet */}
        <g
          className="origami-layer"
          style={{
            transformOrigin: '90px 66px',
            opacity: foldStage === 0 ? 1 : 0,
            transform:
              foldStage === 0
                ? 'rotateX(0deg) scale(1)'
                : 'rotateX(65deg) scaleY(0.5)',
            pointerEvents: 'none',
          }}
        >
          <rect
            x="40"
            y="18"
            width="100"
            height="92"
            rx="2"
            fill="url(#paperLight)"
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />
          <line x1="90" y1="18" x2="90" y2="110" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="40" y1="64" x2="140" y2="64" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 4" />
        </g>

        {/* Stage 1: Half Fold (folded vertically in half) */}
        <g
          className="origami-layer"
          style={{
            transformOrigin: '90px 72px',
            opacity: foldStage === 1 ? 1 : 0,
            transform:
              foldStage === 1
                ? 'rotateX(0deg) scale(1)'
                : foldStage < 1
                ? 'rotateX(-65deg) scaleY(1.25)'
                : 'rotateX(55deg) scale(0.88)',
            pointerEvents: 'none',
          }}
        >
          <rect
            x="40"
            y="42"
            width="100"
            height="58"
            rx="2"
            fill="url(#paperShadow)"
            stroke="#cbd5e1"
            strokeWidth="1.2"
          />
          <rect
            x="40"
            y="42"
            width="100"
            height="54"
            rx="2"
            fill="url(#paperLight)"
            stroke="#cbd5e1"
            strokeWidth="1.2"
          />
          <line x1="90" y1="42" x2="90" y2="96" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="40" y1="42" x2="90" y2="96" stroke="#64748b" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.55" />
          <line x1="140" y1="42" x2="90" y2="96" stroke="#64748b" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.55" />
        </g>

        {/* Stage 2: Top Corners Folded Inward (House/Roof Pentagon + Bottom Flap) */}
        <g
          className="origami-layer"
          style={{
            transformOrigin: '90px 74px',
            opacity: foldStage === 2 ? 1 : 0,
            transform:
              foldStage === 2
                ? 'rotateY(0deg) scale(1)'
                : foldStage < 2
                ? 'rotateY(-45deg) scale(0.88)'
                : 'rotateX(48deg) scale(0.88)',
            pointerEvents: 'none',
          }}
        >
          {/* Back sheet */}
          <rect x="40" y="42" width="100" height="58" fill="url(#paperShadow)" opacity="0.7" />
          {/* Folded left & right upper flaps */}
          <polygon points="90,34 40,86 90,86" fill="url(#paperLight)" stroke="#cbd5e1" strokeWidth="1" />
          <polygon points="90,34 140,86 90,86" fill="url(#paperMid)" stroke="#cbd5e1" strokeWidth="1" />
          {/* Unfolded bottom strip waiting to fold up */}
          <rect x="40" y="86" width="100" height="16" fill="url(#paperLight)" stroke="#cbd5e1" strokeWidth="1" />
          <line x1="90" y1="34" x2="90" y2="102" stroke="#94a3b8" strokeWidth="1" />
        </g>

        {/* Stage 3: Origami Sailor Hat (Bottom Brim Folded Upward) */}
        <g
          className="origami-layer"
          style={{
            transformOrigin: '90px 80px',
            opacity: foldStage === 3 ? 1 : 0,
            transform:
              foldStage === 3
                ? 'rotateX(0deg) rotateZ(0deg) scale(1)'
                : foldStage < 3
                ? 'rotateX(-50deg) scale(0.84)'
                : 'rotateY(55deg) scale(0.86)',
            pointerEvents: 'none',
          }}
        >
          <polygon points="90,26 34,88 90,88" fill="url(#paperLight)" />
          <polygon points="90,26 146,88 90,88" fill="url(#paperMid)" />
          <polygon points="24,88 156,88 148,106 32,106" fill="url(#paperLight)" stroke="#cbd5e1" strokeWidth="1" />
          <polygon points="90,88 156,88 148,106 90,106" fill="url(#paperMid)" opacity="0.85" />
          <line x1="34" y1="88" x2="146" y2="88" stroke="#94a3b8" strokeWidth="1.2" />
        </g>

        {/* Stage 4: Diamond Pull (Opened from the hat into a square/diamond) */}
        <g
          className="origami-layer"
          style={{
            transformOrigin: '90px 72px',
            opacity: foldStage === 4 ? 1 : 0,
            transform:
              foldStage === 4
                ? 'rotateY(0deg) scale(1)'
                : foldStage < 4
                ? 'rotateY(-65deg) scale(0.82)'
                : 'rotateX(-55deg) scale(0.85)',
            pointerEvents: 'none',
          }}
        >
          {/* Left diamond facets */}
          <polygon points="90,22 44,68 90,114" fill="url(#paperLight)" stroke="#cbd5e1" strokeWidth="1" />
          {/* Right diamond facets */}
          <polygon points="90,22 136,68 90,114" fill="url(#paperMid)" stroke="#cbd5e1" strokeWidth="1" />
          {/* Inner upturned diamond pocket */}
          <polygon points="90,48 56,68 90,106" fill="#ffffff" opacity="0.85" />
          <polygon points="90,48 124,68 90,106" fill="#e2e8f0" opacity="0.85" />
          <line x1="90" y1="22" x2="90" y2="114" stroke="#94a3b8" strokeWidth="1.2" />
        </g>

        {/* Stage 5: Finished Origami Paper Ship + Mini Penguin Captain at the Bow */}
        <g
          className="origami-layer"
          style={{
            transformOrigin: '90px 88px',
            opacity: foldStage === 5 ? 1 : 0,
            transform:
              foldStage === 5
                ? 'rotateX(0deg) scale(1) translateY(0px)'
                : 'rotateX(-65deg) scale(0.76) translateY(12px)',
            pointerEvents: 'none',
          }}
        >
          {/* Back/Inside Hull Wings */}
          <polygon points="22,60 62,74 52,98" fill="#e2e8f0" />
          <polygon points="158,60 118,74 128,98" fill="#cbd5e1" />

          {/* Little Linux Penguin standing proudly at the bow (front right of ship) */}
          <g transform="translate(125, 36)">
            <ellipse cx="10" cy="30" rx="3.2" ry="1.6" fill="#f97316" />
            <ellipse cx="17" cy="30" rx="3.2" ry="1.6" fill="#f97316" />
            <ellipse cx="13.5" cy="21" rx="7.5" ry="9.5" fill="#1e293b" />
            <ellipse cx="6.2" cy="21" rx="2.4" ry="5.5" transform="rotate(14 6.2 21)" fill="#0f172a" />
            <ellipse cx="20.8" cy="20" rx="2.4" ry="5.5" transform="rotate(-18 20.8 20)" fill="#0f172a" />
            <ellipse cx="14.2" cy="22.2" rx="4.8" ry="7" fill="#f8fafc" />
            <circle cx="13.8" cy="10" r="6.2" fill="#1e293b" />
            <circle cx="15.8" cy="9.4" r="2.2" fill="#ffffff" />
            <circle cx="16.4" cy="9.4" r="1.1" fill="#0f172a" />
            <path d="M8.5,14.5 Q14,17 19.2,14.2 L17.8,17.2 Q13.8,18.8 9.6,16.8 Z" fill="#2dd4bf" />
            <polygon points="19,9.2 24.5,11 19,12.8" fill="#fb923c" />
          </g>

          {/* Center Sail - Left Light Face & Right Crease Shadow */}
          <polygon points="90,18 62,74 90,82" fill="#ffffff" />
          <polygon points="90,18 118,74 90,82" fill="#dbe4ee" />

          {/* Lower Hull - Left Bright Face & Right Shaded Face */}
          <polygon points="22,60 90,82 90,106 42,106" fill="#ffffff" />
          <polygon points="158,60 90,82 90,106 138,106" fill="#e6edf3" />

          {/* Crisp Origami Crease Highlights */}
          <line x1="90" y1="18" x2="90" y2="106" stroke="#cbd5e1" strokeWidth="1.2" opacity="0.85" />
          <line x1="22" y1="60" x2="90" y2="82" stroke="#ffffff" strokeWidth="1" opacity="0.9" />
          <line x1="158" y1="60" x2="90" y2="82" stroke="#cbd5e1" strokeWidth="1" opacity="0.8" />
        </g>
      </svg>
    </button>
  );
}
