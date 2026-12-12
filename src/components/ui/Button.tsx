import type { ReactNode } from "react";

type Variant = "primary" | "ghost" | "glass";

const VARIANTS: Record<Variant, string> = {
  // Pink gradient with dark ink text keeps the CTA soft while staying readable.
  primary:
    "bg-[linear-gradient(135deg,#f6c3d5_0%,#efa9c2_45%,#d98eaa_100%)] text-ink shadow-petal hover:shadow-[0_28px_60px_-18px_rgb(217_142_170/0.7)]",
  ghost: "border border-ink/20 text-ink hover:border-ink/40 hover:bg-white/60",
  glass: "glass text-ink hover:bg-white/80",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
};

/** Pill-shaped link styled as a button, with a sliding arrow on hover. */
export function ButtonLink({ href, children, variant = "primary", className = "", arrow = true }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-500 ease-bloom hover:-translate-y-0.5 ${VARIANTS[variant]} ${className}`}
    >
      {/* soft sheen sweeping across on hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-white/40 opacity-0 blur-md transition-all duration-700 ease-bloom group-hover:left-full group-hover:opacity-100"
      />
      <span className="relative">{children}</span>
      {arrow && (
        <span
          aria-hidden
          className="relative grid size-6 place-items-center overflow-hidden rounded-full bg-white/50"
        >
          <svg viewBox="0 0 16 16" className="size-3 transition-transform duration-500 ease-bloom group-hover:translate-x-[150%]">
            <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <svg viewBox="0 0 16 16" className="absolute size-3 -translate-x-[150%] transition-transform duration-500 ease-bloom group-hover:translate-x-0">
            <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      )}
    </a>
  );
}
