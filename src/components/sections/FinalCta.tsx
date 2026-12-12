import Image from "next/image";
import { CTA } from "@/lib/content";
import { ButtonLink } from "@/components/ui/Button";
import { LineReveal, Reveal } from "@/components/ui/motion";
import { FloralDivider, Sparkle } from "@/components/ui/botanicals";
import { Petals } from "@/components/ui/Petals";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative px-3 py-6 sm:px-6">
      <div className="relative isolate mx-auto flex min-h-[38rem] max-w-7xl items-center overflow-hidden rounded-[2.5rem] sm:rounded-[3.5rem]">
        <Image
          src={CTA.image.src}
          alt={CTA.image.alt}
          fill
          placeholder="blur"
          sizes="100vw"
          className="-z-20 object-cover object-[60%_50%]"
        />
        {/* blush wash keeps the copy readable over the photograph */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(252,235,241,0.92)_0%,rgba(248,220,231,0.55)_45%,rgba(248,220,231,0)_75%)]" />
        <Petals count={6} />

        <div className="relative w-full px-5 py-16 sm:px-12 lg:px-20">
          <Reveal className="glass max-w-2xl rounded-[2rem] p-8 sm:p-12">
            <FloralDivider />
            <h2 id="cta-title" className="display mt-6 text-[clamp(2.6rem,5.5vw,4.8rem)] text-ink">
              <LineReveal
                lines={[
                  "Bring Home a Little",
                  <span key="b">
                    <em className="font-light text-berry italic">More Bloom.</em>
                  </span>,
                ]}
              />
            </h2>
            <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-ink-soft">
              Every space deserves a touch of nature. Let beautiful flowers make yours unforgettable.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <ButtonLink href="#collections">Explore the Garden</ButtonLink>
              <span className="flex items-center gap-2 font-serif text-lg text-ink-soft italic">
                <Sparkle className="size-3 text-berry" /> Grow · Bloom · Thrive
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
