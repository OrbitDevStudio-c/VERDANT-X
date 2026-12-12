import Image from "next/image";
import { FEATURES } from "@/lib/content";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { FeatureIcon, FloralDivider } from "@/components/ui/botanicals";

export function WhyVerdant() {
  return (
    <section aria-labelledby="why-title" className="relative overflow-clip bg-cream py-24 sm:pt-32 sm:pb-48">
      <div className="relative mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <SectionHeading
            id="why-title"
            eyebrow="Why VERDANT-X"
            title={["Rooted in Beauty,", <>Grown with <Accent>Love.</Accent></>]}
          >
            We believe flowers are more than decoration — they are little moments of joy. Everything we do is guided by
            a simple wish: to bring a touch of the garden into every day.
          </SectionHeading>

          {/* the brand emblem as a soft watermark */}
          <Reveal delay={0.3} className="relative mt-12 hidden w-72 lg:block">
            <Image src="/brand/logo-mark.png" alt="" width={773} height={484} className="h-auto w-full opacity-25" />
            <FloralDivider className="mt-6" />
          </Reveal>
        </div>

        <Stagger as="ul" className="grid gap-5 sm:grid-cols-2 lg:col-span-7" stagger={0.14}>
          {FEATURES.map((f, i) => (
            <StaggerItem as="li" key={f.title} className={i % 2 === 1 ? "sm:translate-y-16" : ""}>
              <article className="group relative h-full overflow-hidden rounded-[2rem] border border-white bg-ivory/80 p-8 shadow-soft transition-all duration-700 ease-bloom hover:-translate-y-1.5 hover:shadow-petal sm:p-10">
                {/* soft bloom of colour that grows on hover */}
                <div
                  aria-hidden
                  className="absolute -top-16 -right-16 size-40 rounded-full bg-blush/70 blur-2xl transition-transform duration-1000 ease-bloom group-hover:scale-150"
                />
                <span className="relative grid size-16 place-items-center rounded-[50%_50%_50%_12%] bg-pastel text-berry transition-transform duration-1000 ease-bloom group-hover:rotate-[-12deg]">
                  <FeatureIcon name={f.icon} className="size-9" />
                </span>
                <p className="relative mt-8 font-serif text-sm text-botanical italic">0{i + 1} —</p>
                <h3 className="relative mt-1 font-serif text-[1.9rem] leading-tight text-ink">{f.title}</h3>
                <p className="relative mt-3 leading-relaxed text-ink-soft">{f.text}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
