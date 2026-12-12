# VERDANT-X — Boutique Flower Nursery

*Grow · Bloom · Thrive*

A single-page website for VERDANT-X, built with Next.js 16 (App Router), React 19, Tailwind CSS v4 and Motion (Framer Motion).

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint
```

Set `NEXT_PUBLIC_SITE_URL` to the production domain (for example `https://verdant-x.com`) so canonical and social-preview URLs are absolute.

## Structure

```
src/
  app/
    layout.tsx            fonts, SEO metadata, JSON-LD, motion provider
    page.tsx              section order
    globals.css           design tokens (palette, type, glass, keyframes)
    icon.png, apple-icon.png, opengraph-image.jpg   generated from logo.png
  components/
    sections/             Navbar, Hero, Collections, Featured, GardenExperience,
                          WhyVerdant, Gallery, FinalCta, Footer
    ui/                   motion primitives (Reveal, LineReveal, MaskReveal, Stagger),
                          ButtonLink, SectionHeading, Logo, Petals, Marquee, botanical SVGs
  lib/content.ts          ALL copy, navigation, contact details and image imports
  assets/photos/          self-hosted photography (Unsplash License)
public/brand/             logo-full.png and logo-mark.png (transparent, cut from logo.png)
```

## Editing content

Everything editable lives in `src/lib/content.ts`.

- **Contact details are placeholders.** Replace `CONTACT` (email, phone, address, hours) before launch.
- **Social links:** fill in each `href` in `SOCIALS`. An empty `href` renders a muted "link coming soon" icon instead of a dead link.
- **Photos:** drop a new file into `src/assets/photos/`, import it in `content.ts` and give it an accurate `alt` text.
- The copyright year is set in `src/components/sections/Footer.tsx`.

## Accessibility & motion

- Every animation respects `prefers-reduced-motion`: Motion components via `MotionConfig reducedMotion="user"`, and CSS animations (petals, marquee, float) are disabled in `globals.css`.
- Semantic landmarks, a skip link, keyboard-operable menu, flower index and lightbox (native `<dialog>`, arrow keys, Escape).
- Accent text uses a deeper rose (`berry`) so it meets contrast on ivory; the lighter pinks are kept decorative.
