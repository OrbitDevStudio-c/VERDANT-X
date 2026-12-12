import Image from "next/image";
import { CONTACT, NAV_LINKS, SITE, SOCIALS } from "@/lib/content";
import { FlowerGlyph, LineFlower, Sparkle } from "@/components/ui/botanicals";
import { Reveal } from "@/components/ui/motion";

function SocialIcon({ name }: { name: (typeof SOCIALS)[number]["name"] }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (name) {
    case "Instagram":
      return (
        <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden {...common}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
        </svg>
      );
    case "Pinterest":
      return (
        <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M10.5 20l2-8.5M9.6 13.6c-.9-2.6.8-5.6 3.4-5.6 2.2 0 3.4 1.4 3.4 3.3 0 2.4-1.3 4.4-3.1 4.4-1 0-1.6-.8-1.4-1.8" />
        </svg>
      );
    case "Facebook":
      return (
        <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden {...common}>
          <path d="M15 3h-2a4 4 0 0 0-4 4v3H6v4h3v7h4v-7h3l1-4h-4V8a1 1 0 0 1 1-1h3V3Z" />
        </svg>
      );
  }
}

export function Footer() {
  return (
    <footer id="contact" aria-labelledby="footer-title" className="relative overflow-hidden bg-[linear-gradient(180deg,#fffdf9_0%,#fcebf1_35%,#f8dce7_100%)] pt-24">
      <h2 id="footer-title" className="sr-only">
        Contact VERDANT-X
      </h2>
      <LineFlower className="pointer-events-none absolute -right-10 bottom-24 h-80 w-auto text-dusty/30" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* brand */}
          <Reveal className="lg:col-span-5">
            <Image src="/brand/logo-full.png" alt="VERDANT-X — Grow, Bloom, Thrive" width={1058} height={687} className="h-auto w-64 sm:w-72" />
            <p className="mt-6 max-w-sm leading-relaxed text-ink-soft">{SITE.description}</p>
            <ul className="mt-8 flex gap-3" aria-label="Social media">
              {SOCIALS.map((s) =>
                s.href ? (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`VERDANT-X on ${s.name}`}
                      className="grid size-11 place-items-center rounded-full bg-white/70 text-ink shadow-soft transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:text-berry"
                    >
                      <SocialIcon name={s.name} />
                    </a>
                  </li>
                ) : (
                  // Placeholder until the real profile link is added in src/lib/content.ts
                  <li key={s.name}>
                    <span
                      title={`${s.name} — link coming soon`}
                      aria-label={`${s.name} (link coming soon)`}
                      role="img"
                      className="grid size-11 place-items-center rounded-full bg-white/50 text-ink/50"
                    >
                      <SocialIcon name={s.name} />
                    </span>
                  </li>
                ),
              )}
            </ul>
          </Reveal>

          {/* navigation */}
          <Reveal delay={0.1} className="lg:col-span-2 lg:col-start-7">
            <h3 className="eyebrow">Explore</h3>
            <ul className="mt-6 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="group relative inline-flex items-center font-serif text-xl text-ink transition-colors hover:text-berry">
                    <FlowerGlyph className="absolute top-1/2 -left-4 size-2 -translate-x-2 -translate-y-1/2 text-dusty opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#gallery" className="group relative inline-flex items-center font-serif text-xl text-ink transition-colors hover:text-berry">
                  <FlowerGlyph className="absolute top-1/2 -left-4 size-2 -translate-x-2 -translate-y-1/2 text-dusty opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                  Gallery
                </a>
              </li>
            </ul>
          </Reveal>

          {/* contact (placeholders) */}
          <Reveal delay={0.2} className="lg:col-span-3 lg:col-start-10">
            <h3 className="eyebrow">Visit &amp; Say Hello</h3>
            <address className="mt-6 space-y-4 not-italic text-ink-soft">
              <p>
                {CONTACT.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <p>
                <a href={`mailto:${CONTACT.email}`} className="text-ink underline decoration-dusty/50 underline-offset-4 transition-colors hover:text-berry">
                  {CONTACT.email}
                </a>
              </p>
              <p>
                <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="text-ink underline decoration-dusty/50 underline-offset-4 transition-colors hover:text-berry">
                  {CONTACT.phone}
                </a>
              </p>
              <p className="text-sm">{CONTACT.hours}</p>
            </address>
          </Reveal>
        </div>

        {/* oversized wordmark */}
        <p
          aria-hidden
          className="mt-20 text-center font-sans text-[clamp(3.2rem,13vw,11.5rem)] leading-none font-light tracking-[0.12em] text-white/80 select-none [text-shadow:0_1px_0_rgb(217_142_170/0.25)]"
        >
          VERDANT<span className="text-rose/70">-X</span>
        </p>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-ink/10 py-8 text-sm text-ink-soft md:flex-row">
          <p>© 2026 VERDANT-X. All rights reserved.</p>
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center">
            <Sparkle className="size-3 text-dusty" />
            <span>A Blooming Vision</span>
            <span aria-hidden>·</span>
            <span>
              Proudly Crafted by{" "}
              <a
                href={SITE.credit.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline decoration-dusty/60 underline-offset-4 transition-colors hover:text-berry"
              >
                {SITE.credit.label}
              </a>
            </span>
            <span aria-hidden>·</span>
            <span>in India</span>
          </p>
          <a href="#home" className="group inline-flex items-center gap-2 transition-colors hover:text-ink">
            Back to top
            <span className="grid size-8 place-items-center rounded-full bg-white/70 transition-transform duration-500 group-hover:-translate-y-1">
              <svg viewBox="0 0 16 16" className="size-3" aria-hidden>
                <path d="M8 13V3M4 7l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
