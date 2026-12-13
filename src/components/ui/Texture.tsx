import React from "react";

const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.86' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")";

/** Full-page paper tooth. Purely decorative, never intercepts pointer events. */
export const Grain: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none fixed inset-0 z-[60] opacity-[0.13] mix-blend-overlay"
    style={{ backgroundImage: NOISE, backgroundSize: "180px 180px" }}
  />
);

type RingProps = {
  className?: string;
  opacity?: number;
  rotate?: number;
};

/** Hand-drawn-looking coffee stain ring, drawn in SVG for crisp scaling. */
export const CoffeeRing: React.FC<RingProps> = ({ className, opacity = 0.5, rotate = -12 }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 400 400"
    className={className}
    fill="none"
    style={{ transform: `rotate(${rotate}deg)` }}
  >
    <defs>
      <filter id="ring-wobble" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="7" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
    <g filter="url(#ring-wobble)" stroke="currentColor" strokeWidth="3" opacity={opacity}>
      <circle cx="200" cy="200" r="150" />
      <circle cx="200" cy="200" r="143" strokeWidth="1.1" opacity="0.65" />
      <path d="M92 168c14-26 44-44 70-48" strokeWidth="7" strokeLinecap="round" opacity="0.28" />
      <path d="M312 236c-10 22-30 38-52 46" strokeWidth="5" strokeLinecap="round" opacity="0.24" />
    </g>
  </svg>
);

/** Three drifting steam lines. Animation is disabled under reduced motion via CSS. */
export const Steam: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 120 160"
    className={`animate-steam ${className ?? ""}`}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
    strokeLinecap="round"
  >
    <path d="M38 150c-12-18 12-26 2-44-8-14 8-22 2-36" style={{ animationDelay: "0s" }} />
    <path d="M60 152c-10-20 14-28 4-48-8-16 10-24 4-40" style={{ animationDelay: "1.4s" }} />
    <path d="M82 150c-11-17 11-27 1-43-7-13 7-21 2-33" style={{ animationDelay: "2.6s" }} opacity="0.7" />
  </svg>
);
