import Image from "next/image";

/**
 * The official VERDANT-X logo. The emblem (V, lily and orbit) is cut from
 * the brand artwork in /public/brand; the wordmark is set in type so it
 * stays crisp at small sizes, matching the logo's wide tracking and pink X.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#home" className={`group flex items-center gap-2.5 ${className}`} aria-label="VERDANT-X — back to top">
      <Image
        src="/brand/logo-mark.png"
        alt=""
        width={773}
        height={484}
        className="h-8 w-auto transition-transform duration-700 ease-bloom group-hover:-rotate-6 group-hover:scale-110 sm:h-9"
        preload
      />
      <span className="font-sans text-[0.95rem] font-medium tracking-[0.32em] text-ink">
        VERDANT<span className="text-dusty">-X</span>
      </span>
    </a>
  );
}
