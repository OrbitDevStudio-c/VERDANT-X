import { Fragment } from "react";
import { FlowerGlyph } from "./botanicals";

const WORDS = ["Grow", "Bloom", "Thrive", "Roses", "Peonies", "Tulips", "Orchids", "Sunflowers"];

/** A slow ribbon of words used as a soft transition between sections. */
export function Marquee({ className = "" }: { className?: string }) {
  // The list is rendered twice so the -50% translate loops seamlessly.
  const run = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {WORDS.map((w, i) => (
        <Fragment key={w}>
          <li className={`font-serif text-4xl whitespace-nowrap sm:text-5xl ${i % 2 ? "text-ink italic" : "text-ink/30"}`}>{w}</li>
          <li aria-hidden>
            <FlowerGlyph className="size-4 text-dusty" />
          </li>
        </Fragment>
      ))}
    </ul>
  );

  return (
    <div className={`relative overflow-hidden border-y border-ink/5 bg-pastel/70 py-6 ${className}`}>
      <div className="animate-marquee flex w-max">
        {run(false)}
        {run(true)}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-pastel to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-pastel to-transparent" />
    </div>
  );
}
