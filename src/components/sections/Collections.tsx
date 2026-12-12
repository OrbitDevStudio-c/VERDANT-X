import Image from "next/image";
import { COLLECTIONS, type Collection } from "@/lib/content";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { LineFlower, Sparkle } from "@/components/ui/botanicals";

/**
 * Bento placement for each collection (lg+). Each tile gets its own silhouette
 * so the grid reads as a composed arrangement rather than a product listing.
 */
const LAYOUT: { grid: string; shape: string; sizes: string }[] = [
  { grid: "lg:col-span-5 lg:row-span-2", shape: "arch", sizes: "(min-width:1024px) 40vw, (min-width:640px) 50vw, 100vw" },
  { grid: "lg:col-span-4", shape: "rounded-[2rem]", sizes: "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" },
  { grid: "lg:col-span-3 lg:row-span-2", shape: "rounded-[2rem] lg:rounded-[999px]", sizes: "(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" },
  { grid: "lg:col-span-4", shape: "rounded-[2rem] rounded-br-[6rem]", sizes: "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" },
  { grid: "lg:col-span-4", shape: "rounded-[2rem] rounded-tl-[6rem]", sizes: "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" },
  { grid: "lg:col-span-8", shape: "rounded-[2rem] rounded-tr-[10rem]", sizes: "(min-width:1024px) 66vw, (min-width:640px) 50vw, 100vw" },
];

function CollectionCard({ item, index }: { item: Collection; index: number }) {
  const { grid, shape, sizes } = LAYOUT[index];
  const isPill = shape.includes("999px");

  return (
    <StaggerItem as="li" className={`${grid} min-h-[26rem] sm:min-h-[22rem] lg:min-h-0`}>
      <article
        className={`group relative isolate h-full overflow-hidden bg-pastel shadow-soft transition-shadow duration-700 ease-bloom hover:shadow-petal ${shape}`}
      >
        <Image
          src={item.src}
          alt={item.alt}
          fill
          placeholder="blur"
          sizes={sizes}
          className="-z-10 object-cover transition-transform duration-[1.6s] ease-bloom group-hover:scale-[1.08] group-focus-within:scale-[1.08]"
        />
        {/* soft gradient so the glass panel always reads */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/35 via-transparent to-transparent opacity-80" />

        <span className="glass absolute top-5 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-[0.65rem] tracking-[0.25em] text-ink uppercase">
          0{index + 1}
        </span>

        <div
          className={`absolute inset-x-3 bottom-3 rounded-[1.6rem] glass p-5 transition-all duration-700 ease-bloom ${
            isPill ? "lg:rounded-b-[999px] lg:pb-10 lg:text-center" : ""
          }`}
        >
          <p className="text-[0.68rem] tracking-[0.25em] text-berry uppercase">{item.note}</p>
          <h3 className="mt-1 font-serif text-[2rem] leading-none text-ink">
            <em className="italic">{item.name}</em>
          </h3>
          {/* description: always visible on touch screens, revealed on hover/focus on desktop */}
          <div className="grid transition-[grid-template-rows] duration-700 ease-bloom lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr] lg:group-focus-within:grid-rows-[1fr]">
            <div className="overflow-hidden">
              <p className="pt-2 text-sm leading-relaxed text-ink-soft">{item.description}</p>
              <a
                href="#contact"
                className={`mt-3 inline-flex items-center gap-2 text-sm font-medium text-ink after:absolute after:inset-0 after:content-[''] ${
                  isPill ? "lg:justify-center" : ""
                }`}
              >
                Enquire about {item.name}
                <svg viewBox="0 0 16 16" className="size-3 transition-transform duration-500 group-hover:translate-x-1" aria-hidden>
                  <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </article>
    </StaggerItem>
  );
}

export function Collections() {
  return (
    <section id="collections" aria-labelledby="collections-title" className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div aria-hidden className="absolute -top-40 -right-40 size-[36rem] rounded-full bg-blush/60 blur-3xl" />
      <LineFlower className="pointer-events-none absolute top-24 right-[8%] hidden h-56 w-auto text-dusty/40 lg:block" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="collections-title"
            eyebrow="Flower Collections"
            title={["A Little Something", <><Accent>For Every</Accent> Bloom.</>]}
          />
          <p className="max-w-sm text-[1.02rem] leading-relaxed text-ink-soft lg:mb-3">
            <Sparkle className="mr-2 inline size-3 text-dusty" />
            From timeless roses to the season&apos;s newest arrivals — each collection is a small world of colour,
            texture and fragrance waiting to be discovered.
          </p>
        </div>

        <Stagger
          as="ul"
          className="mt-14 grid list-none gap-5 sm:grid-cols-2 lg:mt-20 lg:auto-rows-[17rem] lg:grid-cols-12"
          stagger={0.1}
        >
          {COLLECTIONS.map((item, i) => (
            <CollectionCard key={item.name} item={item} index={i} />
          ))}
        </Stagger>
      </div>
    </section>
  );
}
