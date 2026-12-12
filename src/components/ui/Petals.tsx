/**
 * Slowly drifting petals. Pure CSS (transform/opacity only), so it costs no
 * JavaScript and is hidden entirely for visitors who prefer reduced motion.
 * Values are fixed rather than random so server and client markup match.
 */
const PETALS = [
  { left: 6, size: 14, delay: 0, duration: 19, drift: 70, hue: "#efa9c2", opacity: 0.75 },
  { left: 18, size: 10, delay: 6, duration: 23, drift: -50, hue: "#f8dce7", opacity: 0.9 },
  { left: 29, size: 16, delay: 11, duration: 21, drift: 90, hue: "#d98eaa", opacity: 0.55 },
  { left: 41, size: 9, delay: 3, duration: 26, drift: -80, hue: "#efa9c2", opacity: 0.7 },
  { left: 54, size: 13, delay: 14, duration: 20, drift: 60, hue: "#f8dce7", opacity: 0.85 },
  { left: 66, size: 11, delay: 8, duration: 24, drift: -60, hue: "#d98eaa", opacity: 0.5 },
  { left: 77, size: 15, delay: 1.5, duration: 22, drift: 80, hue: "#efa9c2", opacity: 0.65 },
  { left: 88, size: 10, delay: 17, duration: 25, drift: -70, hue: "#f8dce7", opacity: 0.9 },
  { left: 95, size: 12, delay: 9.5, duration: 21, drift: -40, hue: "#efa9c2", opacity: 0.6 },
];

export function Petals({ count = PETALS.length, className = "" }: { count?: number; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {PETALS.slice(0, count).map((p, i) => (
        <span
          key={i}
          className="petal absolute -top-8 block"
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: p.size * 1.3,
              animation: `petal-fall ${p.duration}s linear ${p.delay}s infinite`,
              opacity: 0,
              "--petal-drift": `${p.drift}px`,
              "--petal-opacity": p.opacity,
            } as React.CSSProperties
          }
        >
          <svg viewBox="0 0 20 26" className="h-full w-full">
            <path d="M10 0C15 6 20 13 16 21c-2 4-10 6-12 0C0 13 5 6 10 0Z" fill={p.hue} />
            <path d="M10 3c0 7 0 14-3 20" stroke="#fff" strokeOpacity=".5" strokeWidth=".8" fill="none" />
          </svg>
        </span>
      ))}
    </div>
  );
}
