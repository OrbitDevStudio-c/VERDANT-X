/**
 * Hand-drawn style botanical line illustrations, used as decoration.
 * All are aria-hidden and inherit `currentColor`.
 */
type SvgProps = { className?: string };

/** A small four-petal flower mark, echoing the separators in the logo. */
export function FlowerGlyph({ className = "size-3" }: SvgProps) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden>
      <g fill="currentColor">
        <ellipse cx="10" cy="5" rx="3" ry="4.2" />
        <ellipse cx="10" cy="15" rx="3" ry="4.2" />
        <ellipse cx="5" cy="10" rx="4.2" ry="3" />
        <ellipse cx="15" cy="10" rx="4.2" ry="3" />
      </g>
      <circle cx="10" cy="10" r="2" fill="#fffdf9" />
    </svg>
  );
}

/** Four-point sparkle, as in the logo. */
export function Sparkle({ className = "size-4" }: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" fill="currentColor" />
    </svg>
  );
}

/** A tall leafy sprig drawn in a single fine line. */
export function Sprig({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 120 320" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
      <path d="M60 318C62 250 58 180 64 110 68 70 74 40 70 4" />
      {[
        [62, 270, -1],
        [61, 230, 1],
        [61, 190, -1],
        [63, 150, 1],
        [65, 112, -1],
        [68, 76, 1],
        [70, 44, -1],
      ].map(([x, y, dir], i) => {
        const s = 1 - i * 0.08;
        const dx = 40 * s * dir;
        return (
          <g key={i}>
            <path d={`M${x} ${y}c${dx * 0.3} ${-14 * s} ${dx * 0.9} ${-22 * s} ${dx} ${-34 * s}c${-dx * 0.55} ${2 * s} ${-dx * 0.95} ${16 * s} ${-dx} ${34 * s}Z`} />
            <path d={`M${x} ${y}c${dx * 0.35} ${-10 * s} ${dx * 0.6} ${-20 * s} ${dx * 0.85} ${-30 * s}`} strokeWidth="0.6" />
          </g>
        );
      })}
    </svg>
  );
}

/** A delicate open flower in line-art, used as an ornament. */
export function LineFlower({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 200 260" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M100 258c-2-40 4-80 0-128" />
      <path d="M100 205c-18-10-40-8-52 4 16 8 36 8 52-4Z" />
      <path d="M101 175c16-12 38-14 52-4-14 10-36 12-52 4Z" />
      {Array.from({ length: 6 }).map((_, i) => (
        <path
          key={i}
          d="M100 100c-14-18-14-44 0-62 14 18 14 44 0 62Z"
          transform={`rotate(${i * 60} 100 100)`}
        />
      ))}
      <circle cx="100" cy="100" r="9" />
      <circle cx="100" cy="100" r="3" fill="currentColor" />
    </svg>
  );
}

/** Thin decorative divider: line · flower · line. */
export function FloralDivider({ className = "" }: SvgProps) {
  return (
    <div className={`flex items-center gap-3 text-dusty ${className}`} aria-hidden>
      <span className="h-px w-12 bg-current opacity-60" />
      <FlowerGlyph className="size-3" />
      <span className="h-px w-12 bg-current opacity-60" />
    </div>
  );
}

/** Feature icons for the "Why VERDANT-X" section. */
export function FeatureIcon({ name, className = "size-10" }: { name: "bloom" | "palette" | "sprout" | "sparkle"; className?: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (name) {
    case "bloom":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden {...common}>
          {Array.from({ length: 5 }).map((_, i) => (
            <path key={i} d="M24 22c-5-5-5-13 0-17 5 4 5 12 0 17Z" transform={`rotate(${i * 72} 24 22)`} />
          ))}
          <circle cx="24" cy="22" r="3" />
          <path d="M24 30v15M24 40c-4-4-9-4-11-2 3 3 8 3 11 2Z" />
        </svg>
      );
    case "palette":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden {...common}>
          <circle cx="18" cy="20" r="10" />
          <circle cx="30" cy="20" r="10" />
          <circle cx="24" cy="30" r="10" />
        </svg>
      );
    case "sprout":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden {...common}>
          <path d="M24 44V24" />
          <path d="M24 26c0-9-6-15-16-15 0 10 6 15 16 15Z" />
          <path d="M24 22c0-8 5-13 14-13 0 9-5 13-14 13Z" />
          <path d="M14 44h20" />
        </svg>
      );
    case "sparkle":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden {...common}>
          <path d="M22 6c1 9 6 14 15 15-9 1-14 6-15 15-1-9-6-14-15-15 9-1 14-6 15-15Z" />
          <path d="M38 32c.4 3 2 5 5 5-3 .4-4.6 2-5 5-.4-3-2-4.6-5-5 3 0 4.6-2 5-5Z" />
        </svg>
      );
  }
}
