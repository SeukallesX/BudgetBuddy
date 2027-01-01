import { useId } from "react";

// ==========================================
// BUDGETBUDDY HOLO 3.0 — CRYSTAL EDITION
// Savings Crystal Geometry
// ==========================================

export type CrystalPalette =
  | "emerald"
  | "gold"
  | "glacier"
  | "jade";

type SavingsCrystalProps = {
  progress: number;
  palette?: CrystalPalette;
};

const palettes = {
  emerald: {
    light: "#b8f1dc",
    main: "#58bda4",
    dark: "#287d70",
  },

  gold: {
    light: "#fff0c9",
    main: "#d4b77d",
    dark: "#a58a51",
  },

  glacier: {
    light: "#e2f5ff",
    main: "#a7cedf",
    dark: "#548da6",
  },

  jade: {
    light: "#d5ebcc",
    main: "#9dc5a8",
    dark: "#527c5d",
  },
};

// ==========================================
// SAVINGS CRYSTAL
// ==========================================

export default function SavingsCrystal({
  progress,
  palette = "emerald",
}: SavingsCrystalProps) {
  const id = useId();

  const safeProgress = Number.isFinite(progress)
    ? Math.max(0, Math.min(100, progress))
    : 0;

  const completed = safeProgress >= 100;

  const colors = palettes[palette];

  const fillHeight =
    (safeProgress / 100) * 170;

  const fillY = 190 - fillHeight;

  const gradientId = `${id}-gradient`;
  const clipId = `${id}-clip`;
  const glowId = `${id}-glow`;
  const baseId = `${id}-base`;

  const crystalShape =
    "M100 20 L155 72 L142 158 L100 190 L58 158 L45 72 Z";

  return (
    <svg
      className="savings-crystal-svg"
      viewBox="0 0 200 240"
      aria-hidden="true"
    >

      {/* CRYSTAL MATERIALS */}

      <defs>
        <linearGradient
          id={gradientId}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop
            offset="0%"
            stopColor={colors.light}
          />

          <stop
            offset="50%"
            stopColor={colors.main}
          />

          <stop
            offset="100%"
            stopColor={colors.dark}
          />
        </linearGradient>

        <radialGradient id={glowId}>
          <stop
            offset="0%"
            stopColor={colors.main}
            stopOpacity={0.3}
          />

          <stop
            offset="100%"
            stopColor={colors.main}
            stopOpacity={0}
          />
        </radialGradient>

        <linearGradient
          id={baseId}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop
            offset="0%"
            stopColor="#f2e3bd"
          />

          <stop
            offset="100%"
            stopColor="#b49a65"
          />
        </linearGradient>

        <clipPath id={clipId}>
          <path d={crystalShape} />
        </clipPath>
      </defs>

      {/* STATIC AMBIENT LIGHT */}

      <ellipse
        cx="100"
        cy="110"
        rx="90"
        ry="105"
        fill={`url(#${glowId})`}
      />

      {/* PORCELAIN FOUNDATION */}

      <path
        d="M28 210 L100 187 L172 210 L100 234 Z"
        fill="#e8e7df"
        stroke="#b49a65"
        strokeWidth="0.7"
      />

      <path
        d="M28 210 L28 216 L100 240 L100 234 Z"
        fill="#c7cec2"
      />

      <path
        d="M172 210 L172 216 L100 240 L100 234 Z"
        fill="#d6dcd0"
      />

      {/* CHAMPAGNE GOLD PLATFORM */}

      <path
        d="M35 204 L100 184 L165 204 L100 225 Z"
        fill={`url(#${baseId})`}
      />

      {/* EMPTY CRYSTAL SHELL */}

      <path
        d={crystalShape}
        fill={colors.main}
        fillOpacity={0.08}
        stroke={colors.main}
        strokeWidth="1.5"
      />

      {/* ACTUAL SAVINGS PROGRESS */}

      <g clipPath={`url(#${clipId})`}>
        <rect
          className="savings-crystal-liquid"
          x="40"
          y={fillY}
          width="120"
          height={fillHeight}
          fill={`url(#${gradientId})`}
        />

        {/* INTERNAL CRYSTAL FACETS */}

        <path
          d="M100 20 L100 190 L58 158 L45 72 Z"
          fill="#ffffff"
          opacity={0.12}
        />

        <path
          d="M100 20 L155 72 L100 96 Z"
          fill="#ffffff"
          opacity={0.18}
        />

        <path
          d="M100 96 L155 72 L142 158 L100 190 Z"
          fill={colors.dark}
          opacity={0.2}
        />

        {/* SAVINGS LEVEL INDICATOR */}

        {safeProgress > 0 &&
          safeProgress < 100 && (
            <line
              x1="40"
              x2="160"
              y1={fillY}
              y2={fillY}
              stroke={colors.light}
              strokeWidth="2"
            />
          )}
      </g>

      {/* FACET OUTLINES */}

      <path
        d="M100 20 L100 190"
        stroke={colors.light}
        strokeOpacity={0.5}
        fill="none"
      />

      <path
        d="M45 72 L100 96 L155 72"
        stroke={colors.light}
        strokeOpacity={0.6}
        fill="none"
      />

      <path
        d="M58 158 L100 96 L142 158"
        stroke={colors.main}
        strokeOpacity={0.4}
        fill="none"
      />

      {/* COMPLETED CRYSTAL GOLD OUTLINE */}

      {completed && (
        <path
          d={crystalShape}
          fill="none"
          stroke="#d4b77d"
          strokeWidth="3"
        />
      )}

    </svg>
  );
}