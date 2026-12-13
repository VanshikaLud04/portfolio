import React from "react";

type ArtProps = {
  className?: string;
};

/**
 * Line-art cassette. Drawn by hand in SVG so it stays crisp at any size and
 * costs a few kilobytes instead of a photograph. Reels rotate slowly unless
 * the visitor prefers reduced motion (handled globally in index.css).
 */
export const Cassette: React.FC<
  ArtProps & { label?: string; sublabel?: string; animate?: boolean }
> = ({ className, label = "Systems", sublabel = "Side B — coffee", animate = true }) => (
  <svg
    viewBox="0 0 420 280"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {/* shell */}
    <rect x="6" y="6" width="408" height="268" rx="12" />
    <rect x="14" y="14" width="392" height="252" rx="8" opacity="0.45" />

    {/* paper label */}
    <rect x="26" y="24" width="368" height="148" rx="5" opacity="0.9" />
    <path d="M26 58h368" opacity="0.35" />
    <text
      x="44"
      y="47"
      fill="currentColor"
      stroke="none"
      style={{ font: "600 11px var(--font-mono)", letterSpacing: "0.24em" }}
    >
      SIDE A
    </text>
    <text
      x="376"
      y="47"
      textAnchor="end"
      fill="currentColor"
      stroke="none"
      style={{ font: "10px var(--font-mono)", letterSpacing: "0.18em", opacity: 0.7 }}
    >
      33⅓ RPM
    </text>
    <text
      x="44"
      y="86"
      fill="currentColor"
      stroke="none"
      style={{ font: "italic 30px var(--font-display)", letterSpacing: "0.01em" }}
    >
      {label}
    </text>
    <text
      x="44"
      y="104"
      fill="currentColor"
      stroke="none"
      style={{ font: "9px var(--font-mono)", letterSpacing: "0.2em", opacity: 0.65 }}
    >
      {sublabel}
    </text>

    {/* window */}
    <rect x="112" y="114" width="196" height="46" rx="23" opacity="0.85" />
    <path d="M160 137h100" opacity="0.4" />

    {/* reels */}
    <g className={animate ? "animate-reel" : undefined} style={{ transformOrigin: "160px 137px" }}>
      <circle cx="160" cy="137" r="20" />
      <circle cx="160" cy="137" r="8" />
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <line
          key={angle}
          x1="160"
          y1="137"
          x2={160 + 17 * Math.cos((angle * Math.PI) / 180)}
          y2={137 + 17 * Math.sin((angle * Math.PI) / 180)}
          opacity="0.55"
        />
      ))}
    </g>
    <g className={animate ? "animate-reel" : undefined} style={{ transformOrigin: "260px 137px" }}>
      <circle cx="260" cy="137" r="20" />
      <circle cx="260" cy="137" r="8" />
      {[30, 90, 150, 210, 270, 330].map((angle) => (
        <line
          key={angle}
          x1="260"
          y1="137"
          x2={260 + 17 * Math.cos((angle * Math.PI) / 180)}
          y2={137 + 17 * Math.sin((angle * Math.PI) / 180)}
          opacity="0.55"
        />
      ))}
    </g>

    {/* spindle access + direction notch */}
    <rect x="146" y="204" width="42" height="30" rx="4" opacity="0.7" />
    <rect x="232" y="204" width="42" height="30" rx="4" opacity="0.7" />
    <path d="M196 196h28l-14 16z" opacity="0.7" />

    {/* screws */}
    {[
      [24, 24],
      [396, 24],
      [24, 256],
      [396, 256],
    ].map(([cx, cy]) => (
      <g key={`${cx}-${cy}`} opacity="0.5">
        <circle cx={cx} cy={cy} r="3.4" />
        <path d={`M${cx - 2.2} ${cy}h4.4`} />
      </g>
    ))}

  </svg>
);

/** An espresso machine, drawn as a single-weight line illustration. */
export const EspressoMachine: React.FC<ArtProps & { grinding?: boolean }> = ({ className, grinding = false }) => (
  <svg
    viewBox="0 0 300 300"
    className={`${grinding ? "machine-grinding" : ""} ${className ?? ""}`}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {/* body */}
    <rect x="36" y="54" width="228" height="196" rx="12" />
    <path d="M36 86h228" opacity="0.55" />

    {/* pressure gauge */}
    <circle cx="196" cy="116" r="18" />
    <path
      d="M196 116l8-8"
      className="machine-needle"
      style={{ transformOrigin: "196px 116px" }}
    />
    <path d="M182 108a18 18 0 0 1 6-6" opacity="0.5" />
    <path d="M204 108a18 18 0 0 1 6 6" opacity="0.5" />

    {/* group head + portafilter */}
    <rect x="104" y="132" width="64" height="22" rx="4" />
    <path d="M168 143h22" />
    <path d="M190 143h16" strokeWidth="4" opacity="0.75" />

    {/* cup under the head */}
    <path d="M118 170h36l-4 24h-28z" />
    <path d="M112 198h48" opacity="0.6" />

    {/* drip tray */}
    <rect x="60" y="214" width="180" height="14" rx="3" />
    <path d="M78 218v6M96 218v6M114 218v6M132 218v6M150 218v6M168 218v6M186 218v6M204 218v6M222 218v6" opacity="0.45" />

    {/* steam wand */}
    <path d="M236 150c16 10 12 36-4 44" />
    <path d="M232 194h8" opacity="0.6" />

    {/* dials */}
    <circle cx="66" cy="120" r="9" />
    <path d="M66 120l0-6" />
    <circle cx="66" cy="152" r="9" />
    <path d="M66 152l5-4" />

    {/* feet */}
    <path d="M56 250v10M244 250v10" opacity="0.6" />
  </svg>
);

/** A cup of coffee, drawn as a single-weight line illustration. */
export const CoffeeCup: React.FC<ArtProps & { crema?: string }> = ({ className, crema = "currentColor" }) => (
  <svg
    viewBox="0 0 260 230"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {/* saucer */}
    <ellipse cx="130" cy="196" rx="96" ry="18" opacity="0.75" />
    <ellipse cx="130" cy="196" rx="62" ry="11" opacity="0.35" />

    {/* handle */}
    <path d="M186 106c26-4 32 30 2 40" />

    {/* body */}
    <path d="M74 84c0 62 18 88 56 88s56-26 56-88" />
    <path d="M84 118c10 26 24 38 46 38s36-12 46-38" opacity="0.25" />

    {/* rim + coffee surface */}
    <ellipse cx="130" cy="84" rx="56" ry="15" />
    <ellipse cx="130" cy="86" rx="47" ry="11" fill={crema} fillOpacity="0.16" stroke="none" />
    <path d="M96 88c12-8 26-2 34 4s18 4 30-4" opacity="0.55" />
    <path d="M110 80c8-4 16-1 22 3" opacity="0.35" />

    {/* highlight */}
    <path d="M92 104c-2 18 2 34 10 46" opacity="0.3" />
  </svg>
);
