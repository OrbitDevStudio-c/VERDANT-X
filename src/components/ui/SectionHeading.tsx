import type { ReactNode } from "react";
import { LineReveal, Reveal } from "./motion";
import { FlowerGlyph } from "./botanicals";

type Props = {
  eyebrow: string;
  /** Each entry is one line of the title; may contain <em> for italic accents. */
  title: ReactNode[];
  id?: string;
  align?: "left" | "center";
  className?: string;
  children?: ReactNode;
};

/** Eyebrow label + oversized, line-revealed serif title. */
export function SectionHeading({ eyebrow, title, id, align = "left", className = "", children }: Props) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} ${className}`}>
      <Reveal>
        <p className={`eyebrow flex items-center gap-3 ${centered ? "justify-center" : ""}`}>
          <FlowerGlyph className="size-2.5 text-dusty" />
          {eyebrow}
        </p>
      </Reveal>
      <h2 id={id} className="display mt-5 text-[clamp(2.6rem,6vw,5.4rem)] text-ink">
        <LineReveal lines={title} />
      </h2>
      {children && (
        <Reveal delay={0.2} className={`mt-6 max-w-xl text-[1.02rem] leading-relaxed text-ink-soft ${centered ? "mx-auto" : ""}`}>
          {children}
        </Reveal>
      )}
    </div>
  );
}

/** Italic accent used inside display titles. */
export function Accent({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <em className={`font-light italic text-berry ${className}`}>{children}</em>;
}
