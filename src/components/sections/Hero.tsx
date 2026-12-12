"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { HERO, SITE } from "@/lib/content";
import { ButtonLink } from "@/components/ui/Button";
import { EASE_BLOOM, LineReveal, MaskReveal } from "@/components/ui/motion";
import { FlowerGlyph, Sparkle, Sprig } from "@/components/ui/botanicals";
import { Petals } from "@/components/ui/Petals";

/** A line-art flower whose petals unfurl one by one when the page opens. */
function BloomingFlower({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 45} 60 60)`}>
          {/* origin = bottom-centre of the petal's own box, i.e. the flower's heart */}
          <motion.path
            d="M60 60C50 46 50 26 60 12 70 26 70 46 60 60Z"
            fill="#f8dce7"
            stroke="#d98eaa"
            strokeWidth="0.8"
            style={{ originX: 0.5, originY: 1 }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.1 + i * 0.08, duration: 1.2, ease: EASE_BLOOM }}
          />
        </g>
      ))}
      <motion.circle
        cx="60"
        cy="60"
        r="7"
        fill="#efa9c2"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.8, duration: 0.8, ease: EASE_BLOOM }}
      />
    </svg>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const accentY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], ["0%", "-70%"]);

  return (
    <section
      id="home"
      ref={ref}
      aria-labelledby="hero-title"
      className="grain relative isolate overflow-hidden bg-[radial-gradient(70%_60%_at_85%_20%,#f8dce7_0%,rgba(248,220,231,0)_70%),radial-gradient(50%_50%_at_0%_100%,#fcebf1_0%,rgba(252,235,241,0)_70%),linear-gradient(#fffdf9,#fff9f6)] pt-32 pb-16 sm:pt-36 lg:min-h-svh lg:pb-10"
    >
      <Petals />

      {/* soft botanical line-art in the background */}
      <Sprig className="pointer-events-none absolute -left-6 top-40 hidden h-96 w-auto text-sage/50 animate-sway lg:block" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8">
        {/* ── Copy ── */}
        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="eyebrow flex items-center gap-3"
          >
            {SITE.tagline.map((word, i) => (
              <span key={word} className="flex items-center gap-3">
                {i > 0 && <FlowerGlyph className="size-2 text-dusty" />}
                {word}
              </span>
            ))}
          </motion.p>

          <h1 id="hero-title" className="display relative mt-6 text-[clamp(4.1rem,9.2vw,7.6rem)] lg:whitespace-nowrap text-ink">
            <LineReveal
              immediate
              delay={0.5}
              lines={[
                "Let Life",
                <span key="b" className="flex items-end gap-[0.18em]">
                  <em className="font-light italic text-berry">Bloom</em>
                  <BloomingFlower className="mb-[0.12em] size-[0.42em] shrink-0" />
                </span>,
                <span key="c" className="lg:pl-[0.6em]">
                  Beautifully<span className="text-dusty">.</span>
                </span>,
              ]}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="mt-8 max-w-md text-[1.05rem] leading-relaxed text-ink-soft lg:ml-[0.6em]"
          >
            Discover a world of beautiful blooms, delicate petals and naturally grown plants. Bring the magic of a
            blooming garden into your everyday life.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 1 }}
            className="mt-10 flex flex-wrap items-center gap-4 lg:ml-[0.6em]"
          >
            <ButtonLink href="#flowers">Explore Our Flowers</ButtonLink>
            <ButtonLink href="#about" variant="ghost" arrow={false}>
              Discover Our Garden
            </ButtonLink>
          </motion.div>
        </div>

        {/* ── Visual composition ── */}
        <div className="relative mx-auto w-full max-w-[30rem] lg:max-w-none">
          {/* blush halo behind the arch, slowly rotating ring of text */}
          <div aria-hidden className="absolute -inset-6 -z-10 rounded-full bg-[radial-gradient(closest-side,#f8dce7,rgba(248,220,231,0))]" />

          <MaskReveal immediate delay={0.3} className="arch relative aspect-[4/5] overflow-hidden shadow-petal">
            <motion.div style={{ y: imageY }} className="relative h-[115%] w-full -translate-y-[6%]">
              <Image
                src={HERO.main.src}
                alt={HERO.main.alt}
                fill
                preload
                fetchPriority="high"
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover object-[50%_35%]"
              />
            </motion.div>
          </MaskReveal>

          {/* rotating circular wordmark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.6, duration: 1.2 }}
            className="absolute -top-6 -right-2 hidden size-32 sm:block lg:-right-6"
            aria-hidden
          >
            <svg viewBox="0 0 120 120" className="animate-spin-slow size-full text-berry">
              <defs>
                <path id="hero-circle" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
              </defs>
              <text className="fill-current text-[9.4px] tracking-[0.32em] uppercase">
                <textPath href="#hero-circle">Grow · Bloom · Thrive · VERDANT-X ·</textPath>
              </text>
            </svg>
            <FlowerGlyph className="absolute inset-0 m-auto size-6 text-dusty" />
          </motion.div>

          {/* round accent photo */}
          <motion.div
            style={{ y: accentY }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, duration: 1.2, ease: EASE_BLOOM }}
            className="absolute -bottom-8 -left-4 size-32 overflow-hidden rounded-full border-[6px] border-ivory shadow-soft sm:size-40 lg:-left-16"
          >
            <Image src={HERO.accent.src} alt={HERO.accent.alt} fill placeholder="blur" sizes="160px" className="object-cover" />
          </motion.div>

          {/* floating glass cards */}
          <motion.div style={{ y: cardY }} className="absolute top-[18%] -left-6 sm:-left-14 lg:-left-24">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.7, duration: 1 }}
              className="glass animate-float flex items-center gap-3 rounded-2xl py-3 pr-5 pl-3"
            >
              <span className="grid size-10 place-items-center rounded-full bg-pastel text-botanical">
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden>
                  <path d="M12 21V11M12 13c0-5-3-8-8-8 0 5 3 8 8 8ZM12 11c0-4 3-7 7-7 0 4-3 7-7 7Z" />
                </svg>
              </span>
              <span className="leading-tight">
                <span className="block font-serif text-lg italic text-ink">Made with Nature</span>
                <span className="text-xs text-ink-soft">Grown slowly, gathered gently</span>
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.9, duration: 1 }}
            className="glass-pink animate-float absolute right-2 bottom-[14%] flex items-center gap-2 rounded-full px-4 py-2 text-sm text-ink [animation-delay:-3s] sm:-right-6"
          >
            <Sparkle className="size-3.5 text-berry" />
            <span className="font-serif text-base italic">A Garden of Happiness</span>
          </motion.div>
        </div>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#collections"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="group relative mx-auto mt-20 hidden w-max flex-col items-center gap-3 text-[0.68rem] tracking-[0.3em] text-ink-soft uppercase lg:flex"
      >
        Scroll to bloom
        <span className="relative block h-12 w-px overflow-hidden bg-ink/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-berry"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
