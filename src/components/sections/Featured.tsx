"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { FEATURED, type FeaturedFlower } from "@/lib/content";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { EASE_BLOOM, Reveal } from "@/components/ui/motion";
import { Sprig } from "@/components/ui/botanicals";

function Details({ flower }: { flower: FeaturedFlower }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {flower.details.map((d) => (
        <li key={d.label} className="rounded-full border border-sage/60 bg-sage/10 px-3 py-1 text-xs text-botanical">
          <span className="opacity-70">{d.label} · </span>
          {d.value}
        </li>
      ))}
    </ul>
  );
}

/** Desktop: an interactive index — names on the left drive the framed image on the right. */
function FlowerIndex() {
  const [active, setActive] = useState(0);
  const flower = FEATURED[active];

  return (
    <div className="mt-20 hidden grid-cols-[0.95fr_1.05fr] items-center gap-16 lg:grid">
      <Reveal>
        <ol className="border-t border-ink/10" aria-label="Featured flowers">
          {FEATURED.map((f, i) => {
            const isActive = i === active;
            return (
              <li key={f.name} className="border-b border-ink/10">
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={isActive}
                  className="group flex w-full items-baseline gap-6 py-5 text-left"
                >
                  <span className={`w-8 text-xs tracking-widest transition-colors duration-500 ${isActive ? "text-berry" : "text-ink/40"}`}>
                    0{i + 1}
                  </span>
                  <span
                    className={`font-serif text-[clamp(2rem,3.4vw,3.4rem)] leading-none transition-all duration-700 ease-bloom ${
                      isActive ? "translate-x-3 italic text-ink" : "text-ink/45 group-hover:text-ink/70"
                    }`}
                  >
                    {f.name}
                  </span>
                  <span
                    className={`ml-auto font-serif text-sm italic text-botanical transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    {f.botanical}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </Reveal>

      <Reveal delay={0.15} className="relative">
        <div className="relative ml-auto aspect-[4/5] w-full max-w-[34rem] overflow-hidden rounded-[2.5rem] rounded-tl-[12rem] bg-pastel shadow-petal">
          <AnimatePresence initial={false}>
            <motion.div
              key={flower.name}
              className="absolute inset-0"
              initial={{ clipPath: "inset(0% 0% 100% 0%)", scale: 1.12 }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.6, delay: 0.5 } }}
              transition={{ duration: 1.1, ease: EASE_BLOOM }}
            >
              <Image
                src={flower.src}
                alt={flower.alt}
                fill
                placeholder="blur"
                sizes="(min-width:1024px) 34rem, 100vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* floating glass caption */}
        <div className="glass absolute -bottom-10 -left-6 w-[22rem] rounded-3xl p-6" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={flower.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45 }}
            >
              <p className="font-serif text-sm italic text-botanical">{flower.botanical}</p>
              <h3 className="mt-1 font-serif text-3xl text-ink">{flower.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{flower.description}</p>
              <div className="mt-4">
                <Details flower={flower} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </div>
  );
}

/** Mobile & tablet: a swipeable, snap-scrolling strip of editorial cards. */
function FlowerCarousel() {
  return (
    <ul
      className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:hidden [&::-webkit-scrollbar]:hidden"
      aria-label="Featured flowers"
    >
      {FEATURED.map((f, i) => (
        <li key={f.name} className="w-[80%] max-w-sm shrink-0 snap-center">
          <article>
            <div className={`relative aspect-[4/5] overflow-hidden shadow-soft ${i % 2 ? "rounded-[2rem]" : "arch"}`}>
              <Image src={f.src} alt={f.alt} fill placeholder="blur" sizes="80vw" className="object-cover" />
            </div>
            <p className="mt-5 font-serif text-sm italic text-botanical">{f.botanical}</p>
            <h3 className="font-serif text-3xl text-ink">{f.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{f.description}</p>
            <div className="mt-4">
              <Details flower={f} />
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}

export function Featured() {
  return (
    <section id="flowers" aria-labelledby="featured-title" className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      <Sprig className="pointer-events-none absolute -right-4 bottom-10 hidden h-[28rem] w-auto -scale-x-100 text-sage/50 lg:block" />
      <div aria-hidden className="absolute -bottom-32 -left-32 size-[30rem] rounded-full bg-sage/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 pb-10 sm:px-8">
        <SectionHeading
          id="featured-title"
          eyebrow="Featured Flowers"
          title={[<>Nature&apos;s Most</>, <><Accent>Beautiful</Accent> Creations.</>]}
        >
          A closer look at the blooms we adore most — each one with its own character, story and quiet kind of magic.
        </SectionHeading>

        <FlowerIndex />
        <FlowerCarousel />
      </div>
    </section>
  );
}
