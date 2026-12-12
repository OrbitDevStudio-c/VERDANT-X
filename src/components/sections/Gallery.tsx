"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { GALLERY } from "@/lib/content";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { EASE_BLOOM, Stagger, StaggerItem } from "@/components/ui/motion";
import { Sparkle } from "@/components/ui/botanicals";

const RADII = ["rounded-[1.75rem]", "rounded-[1.75rem] rounded-tl-[5rem]", "rounded-[1.75rem]", "rounded-[1.75rem] rounded-br-[5rem]"];

/** Accessible lightbox built on the native <dialog> element. */
function Lightbox({ index, onClose, onStep }: { index: number | null; onClose: () => void; onStep: (dir: 1 | -1) => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) dialog.showModal();
    if (index === null && dialog.open) dialog.close();
  }, [index]);

  const item = index !== null ? GALLERY[index] : null;

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") onStep(1);
        if (e.key === "ArrowLeft") onStep(-1);
      }}
      // clicking the backdrop (the dialog itself, not its content) closes it
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-label={item ? item.caption : "Gallery image"}
      className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-ink/60 backdrop:backdrop-blur-md"
    >
      {item && (
        <div className="relative flex h-[100svh] w-[100vw] items-center justify-center p-4 sm:p-10" onClick={(e) => e.target === e.currentTarget && onClose()}>
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.45, ease: EASE_BLOOM }}
              className="relative flex max-h-full flex-col items-center"
            >
              <Image
                src={item.src}
                alt={item.alt}
                placeholder="blur"
                sizes="90vw"
                loading="eager"
                className="h-auto max-h-[78svh] w-auto rounded-[1.75rem] object-contain shadow-2xl"
              />
              <figcaption className="glass mt-4 rounded-full px-5 py-2 font-serif text-lg text-ink italic">{item.caption}</figcaption>
            </motion.figure>
          </AnimatePresence>

          <button type="button" onClick={onClose} aria-label="Close gallery" className="glass absolute top-5 right-5 grid size-12 place-items-center rounded-full text-ink">
            <svg viewBox="0 0 16 16" className="size-4" aria-hidden>
              <path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          <button type="button" onClick={() => onStep(-1)} aria-label="Previous image" className="glass absolute left-3 grid size-12 place-items-center rounded-full text-ink sm:left-8">
            <svg viewBox="0 0 16 16" className="size-4" aria-hidden>
              <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" onClick={() => onStep(1)} aria-label="Next image" className="glass absolute right-3 grid size-12 place-items-center rounded-full text-ink sm:right-8">
            <svg viewBox="0 0 16 16" className="size-4" aria-hidden>
              <path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      )}
    </dialog>
  );
}

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const step = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + GALLERY.length) % GALLERY.length)),
    [],
  );

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="gallery-title" eyebrow="Floral Gallery" title={["A Garden in", <Accent key="a">Every Frame.</Accent>]} />
          <p className="flex items-center gap-2 font-serif text-2xl text-berry italic lg:mb-4">
            <Sparkle className="size-4 text-dusty" />
            #VerdantXBlooms
          </p>
        </div>

        <Stagger as="ul" className="mt-14 columns-2 gap-4 sm:gap-5 md:columns-3 lg:mt-20 lg:columns-4" stagger={0.07}>
          {GALLERY.map((item, i) => (
            <StaggerItem as="li" key={item.caption} className="mb-4 break-inside-avoid sm:mb-5">
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open “${item.caption}” in full view`}
                className={`group relative block w-full overflow-hidden bg-pastel shadow-soft ${RADII[i % RADII.length]}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  placeholder="blur"
                  sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
                  className="h-auto w-full transition-transform duration-[1.4s] ease-bloom group-hover:scale-[1.07] group-focus-visible:scale-[1.07]"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-ink/45 via-ink/0 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <span className="glass absolute bottom-3 left-3 translate-y-3 rounded-full px-4 py-1.5 font-serif text-base text-ink italic opacity-0 transition-all duration-700 ease-bloom group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  {item.caption}
                </span>
              </button>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      <Lightbox index={open} onClose={() => setOpen(null)} onStep={step} />
    </section>
  );
}
