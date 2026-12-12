"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { GARDEN } from "@/lib/content";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { MaskReveal, Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { FlowerGlyph, Sparkle } from "@/components/ui/botanicals";

const MOMENTS = [
  { title: "Petal-soft mornings", text: "Dew on every leaf and the first light catching open blooms." },
  { title: "Colour in every corner", text: "Blush, ivory, coral and gold — layered like brushstrokes." },
  { title: "A quiet place to breathe", text: "Slow down, wander, and let the scent of flowers lead the way." },
];

export function GardenExperience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const pathY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const archY = useTransform(scrollYProgress, [0, 1], ["10%", "-12%"]);
  const circleY = useTransform(scrollYProgress, [0, 1], ["30%", "-30%"]);

  return (
    <section
      id="about"
      aria-labelledby="garden-title"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#fffdf9_0%,#fcebf1_22%,#f8dce7_60%,#fcebf1_100%)] py-24 sm:py-32"
    >
      {/* organic wave transition from the previous section */}
      <svg aria-hidden viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-16 w-full text-ivory">
        <path d="M0 0h1440v30c-240 40-480 50-720 30S240 20 0 50Z" fill="currentColor" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="garden-title"
            eyebrow="The Garden Experience"
            title={["More Than Flowers.", <>It&apos;s a <Accent>Feeling.</Accent></>]}
            className="lg:col-span-7"
          />
          <Reveal delay={0.2} className="text-[1.02rem] leading-relaxed text-ink-soft lg:col-span-4 lg:col-start-9 lg:mb-3">
            Step inside and the world slows down. Winding paths, tumbling roses, arches of wisteria and the gentle hum
            of a garden in full bloom — every visit is an invitation to feel a little lighter.
          </Reveal>
        </div>

        {/* ── Layered composition ── */}
        <div ref={ref} className="relative mt-16 grid gap-6 lg:mt-24 lg:grid-cols-12">
          <div className="relative lg:col-span-8">
            <MaskReveal from="left" className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-petal sm:aspect-[4/3] lg:aspect-[16/10]">
              <motion.div style={{ y: pathY }} className="absolute -inset-y-[10%] inset-x-0">
                <Image src={GARDEN.path.src} alt={GARDEN.path.alt} fill placeholder="blur" sizes="(min-width:1024px) 66vw, 100vw" className="object-cover" />
              </motion.div>
            </MaskReveal>

            {/* glass quote over the main image */}
            <Reveal delay={0.5} className="glass absolute bottom-4 left-4 z-10 max-w-[16rem] rounded-3xl p-5 sm:bottom-8 sm:left-8 sm:max-w-xs sm:p-6">
              <Sparkle className="size-4 text-berry" />
              <p className="mt-3 font-serif text-xl leading-snug text-ink italic sm:text-2xl">
                “Walk slowly. Breathe in. Let the garden do the rest.”
              </p>
            </Reveal>
          </div>

          <motion.div style={{ y: archY }} className="relative hidden lg:col-span-4 lg:mt-28 lg:block">
            <MaskReveal delay={0.2} className="arch relative aspect-[3/4] overflow-hidden border-[8px] border-white/70 shadow-soft">
              <Image src={GARDEN.wisteria.src} alt={GARDEN.wisteria.alt} fill placeholder="blur" sizes="33vw" className="object-cover" />
            </MaskReveal>
            <p className="mt-4 flex items-center gap-2 font-serif text-lg italic text-ink-soft">
              <FlowerGlyph className="size-2.5 text-dusty" /> Under the wisteria
            </p>
          </motion.div>

          {/* round close-up bridging the two frames */}
          <motion.div
            style={{ y: circleY }}
            className="absolute bottom-[-3rem] left-[56%] z-10 hidden size-44 overflow-hidden rounded-full border-[6px] border-ivory shadow-petal lg:block"
          >
            <Image src={GARDEN.closeup.src} alt={GARDEN.closeup.alt} fill placeholder="blur" sizes="176px" className="object-cover" />
          </motion.div>

        </div>

        {/* ── Moments & nursery frames ── */}
        <div className="mt-28 grid gap-14 lg:mt-36 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <h3 className="display text-[clamp(2rem,4vw,3.4rem)] text-ink">
                A walk through <Accent>our world</Accent>
              </h3>
            </Reveal>
            <Stagger as="ul" className="mt-10 space-y-7">
              {MOMENTS.map((m, i) => (
                <StaggerItem as="li" key={m.title} className="flex gap-5">
                  <span className="font-serif text-3xl leading-none text-dusty italic">0{i + 1}</span>
                  <span>
                    <span className="block font-serif text-2xl text-ink">{m.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{m.text}</span>
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-6 lg:col-start-7">
            <figure>
              <MaskReveal className="relative aspect-[4/5] overflow-hidden rounded-[2rem] rounded-tr-[6rem] shadow-soft">
                <Image src={GARDEN.nursery.src} alt={GARDEN.nursery.alt} fill placeholder="blur" sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
              </MaskReveal>
              <figcaption className="mt-3 text-xs tracking-[0.2em] text-ink-soft uppercase">Among the greens</figcaption>
            </figure>
            <figure className="mt-16">
              <MaskReveal delay={0.15} className="relative aspect-[4/5] overflow-hidden rounded-[2rem] rounded-bl-[6rem] shadow-soft">
                <Image src={GARDEN.shop.src} alt={GARDEN.shop.alt} fill placeholder="blur" sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
              </MaskReveal>
              <figcaption className="mt-3 text-xs tracking-[0.2em] text-ink-soft uppercase">Buckets of blooms</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
