import { useState } from 'react';

interface MiniKrakenProps {
  onClick?: () => void;
  ariaLabel?: string;
}

/**
 * Cute mini Kraken peeking out from the ocean waves with swaying tentacles
 * and an interactive splash pulse when clicked.
 */
export function MiniKraken({
  onClick,
  ariaLabel = 'Little ocean kraken',
}: MiniKrakenProps) {
  const [splash, setSplash] = useState(false);

  const handlePress = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setSplash(true);
    window.setTimeout(() => setSplash(false), 550);
    onClick?.();
  };

  return (
    <button
      type="button"
      onClick={handlePress}
      aria-label={ariaLabel}
      className="animate-kraken-bob group relative w-20 h-16 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2dd4bf] rounded-full transition-transform duration-200 hover:scale-110 active:scale-95"
    >
      {splash && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-1 bottom-1 h-4 rounded-full border border-[#2dd4bf]/80 animate-ping"
        />
      )}

      <svg
        viewBox="0 0 96 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)] overflow-visible"
      >
        {/* Left & Right Waving Tentacles */}
        <g className="animate-tentacle-sway">
          <path
            d="M24,52 C14,48 8,36 14,28 C17,24 22,26 20,31 C18,36 22,42 29,44"
            stroke="#14b8a6"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M32,54 C24,50 22,40 28,35"
            stroke="#0d9488"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M72,52 C82,48 88,36 82,28 C79,24 74,26 76,31 C78,36 74,42 67,44"
            stroke="#14b8a6"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M64,54 C72,50 74,40 68,35"
            stroke="#0d9488"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>

        {/* Kraken Head Dome rising from the sea */}
        <path
          d="M29,52 C29,28 36,16 48,16 C60,16 67,28 67,52 Z"
          fill="#0f766e"
          stroke="#2dd4bf"
          strokeWidth="1.5"
        />
        {/* Subtle forehead highlight */}
        <ellipse cx="43" cy="25" rx="5" ry="3" fill="#5eead4" opacity="0.35" />

        {/* Friendly Expressive Kraken Eyes */}
        <circle cx="41" cy="37" r="3.4" fill="#071525" />
        <circle cx="55" cy="37" r="3.4" fill="#071525" />
        <circle cx="42" cy="35.8" r="1.2" fill="#e6edf3" />
        <circle cx="56" cy="35.8" r="1.2" fill="#e6edf3" />

        {/* Cute smile */}
        <path
          d="M44.5,43 Q48,46 51.5,43"
          stroke="#5eead4"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
