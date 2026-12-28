// Shared pieces of the Frogo pond world. Each piece is an SVG group, placed by
// its parent scene with `transform`. The frog's origin is bottom-centre.

interface PieceProps {
  transform?: string;
}

interface FrogProps extends PieceProps {
  pose?: "sit" | "catch" | "cover";
  look?: "front" | "up" | "down";
}

const PUPIL_OFFSET = {
  front: [0, 0],
  up: [5, -6],
  down: [0, 7],
} as const;

export function Frog({ transform, pose = "sit", look = "front" }: FrogProps) {
  const [dx, dy] = PUPIL_OFFSET[look];

  return (
    <g transform={transform}>
      {/* Back legs */}
      <g className="fill-art-frog-dark">
        <ellipse cx="-78" cy="-36" rx="34" ry="36" />
        <ellipse cx="78" cy="-36" rx="34" ry="36" />
        <path d="M-120-2c0-9 14-12 22-9 4-6 16-6 20 0 8-3 22 0 22 9Z" />
        <path d="M120-2c0-9-14-12-22-9-4-6-16-6-20 0-8-3-22 0-22 9Z" />
      </g>

      {/* Body, belly, head */}
      <path
        d="M-66-6C-90-50-76-110 0-110S90-50 66-6Q0 4-66-6Z"
        className="fill-art-frog"
      />
      <path
        d="M-44-6C-58-40-40-72 0-72S58-40 44-6Q0 1-44-6Z"
        className="fill-art-belly"
      />
      <circle cx="-46" cy="-142" r="28" className="fill-art-frog" />
      <circle cx="46" cy="-142" r="28" className="fill-art-frog" />
      <ellipse cx="0" cy="-104" rx="86" ry="46" className="fill-art-frog" />

      {/* Eyes: not drawn behind the hands, so nothing peeks through */}
      {(pose === "cover" ? [] : [-46, 46]).map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="-144" r="20" className="fill-art-paper" />
          <circle cx={cx + dx} cy={-144 + dy} r="12" className="fill-art-ink" />
          <circle
            cx={cx + dx + 4}
            cy={-149 + dy}
            r="4"
            className="fill-art-paper"
          />
        </g>
      ))}

      {/* Face */}
      <g className="fill-art-bloom">
        <ellipse cx="-62" cy="-96" rx="11" ry="7" />
        <ellipse cx="62" cy="-96" rx="11" ry="7" />
      </g>
      <g className="fill-art-frog-dark">
        <circle cx="-8" cy="-118" r="2.5" />
        <circle cx="8" cy="-118" r="2.5" />
      </g>
      {pose === "catch" ? (
        <path
          d="M-38-98Q0-108 38-98 30-70 0-70T-38-98Z"
          className="fill-art-ink"
        />
      ) : (
        <path
          d="M-44-98Q0-70 44-98"
          fill="none"
          strokeWidth="5"
          strokeLinecap="round"
          className="stroke-art-ink"
        />
      )}

      {/* Arms */}
      {pose === "cover" ? (
        <g className="fill-art-frog-dark stroke-art-frog-dark">
          <path
            d="M-72-44C-112-70-100-120-58-140M72-44C112-70 100-120 58-140"
            fill="none"
            strokeWidth="18"
            strokeLinecap="round"
          />
          <path
            d="M-60-132-28-158M-60-134-24-142M-58-130-28-126M60-132 28-158M60-134 24-142M58-130 28-126"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <circle cx="-54" cy="-140" r="17" stroke="none" />
          <circle cx="54" cy="-140" r="17" stroke="none" />
        </g>
      ) : (
        <g className="fill-art-frog-dark stroke-art-frog-dark">
          <path
            d="M-50-54C-54-34-48-20-42-8M50-54C54-34 48-20 42-8"
            fill="none"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M-62 1c0-8 9-10 14-7 3-5 11-5 14 0 6-3 14-1 14 7ZM62 1c0-8-9-10-14-7-3-5-11-5-14 0-6-3-14-1-14 7Z"
            stroke="none"
          />
        </g>
      )}
    </g>
  );
}

/** Lily pad, about 200 x 68, origin at its centre. */
export function LilyPad({ transform }: PieceProps) {
  return (
    <g transform={transform}>
      <path d="M94-4A100 34 0 1 0 97 16L12 7Z" className="fill-art-pad-dark" />
      <path d="M94-12A100 34 0 1 0 97 8L12-1Z" className="fill-art-pad" />
      <path
        d="M4-2-74-14M2 0-62 20M10 2 20 30M8-4 28-32"
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="stroke-art-pad-dark"
      />
    </g>
  );
}

/** Water lily blossom, about 90 x 60, origin at its base. */
export function Blossom({ transform }: PieceProps) {
  const petal = "M0 0C-15-16-13-40 0-54 13-40 15-16 0 0Z";
  return (
    <g transform={transform}>
      <g className="fill-art-bloom-dark">
        <path d={petal} transform="rotate(-68)" />
        <path d={petal} transform="rotate(68)" />
        <path d={petal} transform="rotate(-24)" />
        <path d={petal} transform="rotate(24)" />
      </g>
      <g className="fill-art-bloom">
        <path d={petal} transform="rotate(-46) scale(.94)" />
        <path d={petal} transform="rotate(46) scale(.94)" />
        <path d={petal} />
      </g>
      <ellipse cx="0" cy="-5" rx="11" ry="6" className="fill-art-sun" />
    </g>
  );
}

/** Concentric water rings, origin at centre. */
export function Ripples({
  transform,
  animated = false,
}: PieceProps & { animated?: boolean }) {
  return (
    <g
      transform={transform}
      fill="none"
      strokeWidth="2.5"
      className="stroke-pond-line"
    >
      <ellipse rx="130" ry="44" />
      <ellipse
        rx="170"
        ry="58"
        className={
          animated ? "art-origin motion-safe:animate-ripple" : undefined
        }
      />
    </g>
  );
}

/** A URL with wings: the "fly" the frog is after. Origin at its centre. */
export function LinkFly({
  transform,
  label = "https://",
}: PieceProps & { label?: string }) {
  return (
    <g transform={transform}>
      <g className="fill-art-mist" opacity="0.9">
        <ellipse
          cx="-16"
          cy="-32"
          rx="13"
          ry="25"
          transform="rotate(-24 -16 -32)"
        />
        <ellipse
          cx="16"
          cy="-32"
          rx="13"
          ry="25"
          transform="rotate(24 16 -32)"
        />
      </g>
      <rect
        x="-64"
        y="-20"
        width="128"
        height="40"
        rx="20"
        className="fill-art-sun"
      />
      <text
        y="7"
        textAnchor="middle"
        fontSize="20"
        fontWeight="600"
        className="fill-art-ink font-mono"
      >
        {label}
      </text>
    </g>
  );
}

/** Cattail reeds, origin at the waterline. */
export function Reeds({ transform }: PieceProps) {
  return (
    <g transform={transform}>
      <path
        d="M0 0C-2-60 4-110 0-170M26 0C28-50 22-80 30-126M-24 0C-26-40-34-66-42-96"
        fill="none"
        strokeWidth="6"
        strokeLinecap="round"
        className="stroke-art-pad"
      />
      <g className="fill-art-sun">
        <rect x="-8" y="-206" width="16" height="48" rx="8" />
        <rect x="23" y="-158" width="14" height="42" rx="7" />
      </g>
    </g>
  );
}
