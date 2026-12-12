/**
 * Site content: copy, navigation and imagery live here so sections stay
 * presentational. Photos are self-hosted (Unsplash License) under
 * src/assets/photos and imported statically, which gives next/image their
 * intrinsic size and an automatic blur placeholder.
 */
import type { StaticImageData } from "next/image";

import heroBouquet from "@/assets/photos/hero-bouquet.jpg";
import heroBloom from "@/assets/photos/hero-bloom.jpg";
import colRoses from "@/assets/photos/col-roses.jpg";
import colTulips from "@/assets/photos/col-tulips.jpg";
import colOrchids from "@/assets/photos/col-orchids.jpg";
import colSunflowers from "@/assets/photos/col-sunflowers.jpg";
import colPeonies from "@/assets/photos/col-peonies.jpg";
import colSeasonal from "@/assets/photos/col-seasonal.jpg";
import featRose from "@/assets/photos/feat-rose.jpg";
import featLily from "@/assets/photos/feat-lily.jpg";
import featBlossom from "@/assets/photos/feat-blossom.jpg";
import featTulip from "@/assets/photos/feat-tulip.jpg";
import featDaisy from "@/assets/photos/feat-daisy.jpg";
import gardenPath from "@/assets/photos/garden-path.jpg";
import gardenWisteria from "@/assets/photos/garden-wisteria.jpg";
import gardenNursery from "@/assets/photos/garden-nursery.jpg";
import gardenShop from "@/assets/photos/garden-shop.jpg";
import gardenCloseup from "@/assets/photos/garden-closeup.jpg";
import galCherry from "@/assets/photos/gal-cherry.jpg";
import galTable from "@/assets/photos/gal-table.jpg";
import galTulipSky from "@/assets/photos/gal-tulip-sky.jpg";
import galCosmos from "@/assets/photos/gal-cosmos.jpg";
import galDaisies from "@/assets/photos/gal-daisies.jpg";
import galWhiteTulips from "@/assets/photos/gal-white-tulips.jpg";
import galInHand from "@/assets/photos/gal-in-hand.jpg";
import galPeach from "@/assets/photos/gal-peach.jpg";
import galBedside from "@/assets/photos/gal-bedside.jpg";
import galBouquet from "@/assets/photos/gal-bouquet.jpg";
import ctaTulip from "@/assets/photos/cta-tulip.jpg";

export type Photo = { src: StaticImageData; alt: string };

export const SITE = {
  name: "VERDANT-X",
  tagline: ["Grow", "Bloom", "Thrive"],
  description:
    "VERDANT-X is a boutique flower nursery celebrating roses, tulips, orchids, peonies and seasonal blooms — naturally grown and thoughtfully nurtured.",
  credit: { label: "OrbitDevStudio", href: "https://orbit-dev-studio.vercel.app/" },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Our Flowers", href: "#flowers" },
  { label: "Collections", href: "#collections" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO = {
  main: { src: heroBouquet, alt: "A hand-tied bouquet of blush garden roses and carnations wrapped in soft paper" },
  accent: { src: heroBloom, alt: "A single delicate pink flower on a slender stem against a pale grey wall" },
} satisfies Record<string, Photo>;

export type Collection = Photo & { name: string; description: string; note: string };

export const COLLECTIONS: Collection[] = [
  {
    name: "Roses",
    note: "Romantic classics",
    description: "Layered petals in blush, cream and rose — the language of love, in bloom.",
    src: colRoses,
    alt: "Pastel pink and cream roses arranged loosely in a glass vase",
  },
  {
    name: "Tulips",
    note: "Spring's first hello",
    description: "Graceful stems and cupped petals that lean towards the light.",
    src: colTulips,
    alt: "Pink tulips in a clear glass vase in a bright, airy room",
  },
  {
    name: "Orchids",
    note: "Quiet elegance",
    description: "Sculptural, long-lasting blooms with an air of calm sophistication.",
    src: colOrchids,
    alt: "A stem of vivid pink orchid flowers on a cream background",
  },
  {
    name: "Sunflowers",
    note: "Pure sunshine",
    description: "Golden faces that follow the sun and brighten every corner.",
    src: colSunflowers,
    alt: "A tall sunflower in full bloom above a sunflower field under a blue sky",
  },
  {
    name: "Peonies",
    note: "Lush & lavish",
    description: "Generous, ruffled blossoms with a soft, sweet fragrance.",
    src: colPeonies,
    alt: "A single pink peony bloom casting a soft shadow on a white background",
  },
  {
    name: "Seasonal Blooms",
    note: "Ever-changing",
    description: "A rotating celebration of whatever the season loves most.",
    src: colSeasonal,
    alt: "Rows of colourful tulips in pink, yellow, purple and white at a flower market",
  },
];

export type FeaturedFlower = Photo & {
  name: string;
  botanical: string;
  description: string;
  details: { label: string; value: string }[];
};

export const FEATURED: FeaturedFlower[] = [
  {
    name: "Garden Rose",
    botanical: "Rosa",
    description:
      "Densely petalled and softly cupped, garden roses carry an old-world romance — every bloom unfurls slowly, revealing layer after layer of blush.",
    details: [
      { label: "Family", value: "Rosaceae" },
      { label: "Mood", value: "Romantic" },
    ],
    src: featRose,
    alt: "A cluster of full, ruffled pink garden roses with green leaves",
  },
  {
    name: "Oriental Lily",
    botanical: "Lilium",
    description:
      "Star-shaped blooms with freckled petals and a dramatic presence. A single stem is enough to fill a room with grace.",
    details: [
      { label: "Family", value: "Liliaceae" },
      { label: "Mood", value: "Statement" },
    ],
    src: featLily,
    alt: "A pink and white oriental lily in a slim glass vase",
  },
  {
    name: "Cherry Blossom",
    botanical: "Prunus serrulata",
    description:
      "Fleeting and poetic — clouds of pale pink blossom that remind us to pause and savour every passing season.",
    details: [
      { label: "Family", value: "Rosaceae" },
      { label: "Mood", value: "Dreamy" },
    ],
    src: featBlossom,
    alt: "Branches heavy with soft pink cherry blossom against a pale blue sky",
  },
  {
    name: "Tulip",
    botanical: "Tulipa",
    description:
      "Clean lines and silken petals. Tulips keep growing after they are cut, gently bending and turning towards the light.",
    details: [
      { label: "Family", value: "Liliaceae" },
      { label: "Mood", value: "Fresh" },
    ],
    src: featTulip,
    alt: "Close-up of two coral-pink tulips opening on their stems",
  },
  {
    name: "White Daisy",
    botanical: "Leucanthemum",
    description:
      "Simple, cheerful and endlessly charming — the daisy is a small reminder that beauty often lives in the simplest things.",
    details: [
      { label: "Family", value: "Asteraceae" },
      { label: "Mood", value: "Joyful" },
    ],
    src: featDaisy,
    alt: "A single white daisy with a golden centre against a dark background",
  },
];

export const GARDEN = {
  path: { src: gardenPath, alt: "A sunlit garden path lined with rose bushes and clipped hedges" },
  wisteria: { src: gardenWisteria, alt: "A tunnel of lilac wisteria arching over a garden walkway" },
  nursery: { src: gardenNursery, alt: "Potted plants and leafy greens gathered together in a bright room" },
  shop: { src: gardenShop, alt: "A flower stall overflowing with buckets of fresh blooms" },
  closeup: { src: gardenCloseup, alt: "A single creamy white rose resting on weathered wood" },
} satisfies Record<string, Photo>;

export const FEATURES = [
  {
    title: "Naturally Beautiful",
    text: "A celebration of nature's finest blooms.",
    icon: "bloom",
  },
  {
    title: "A World of Colours",
    text: "Discover flowers in beautiful colours and varieties.",
    icon: "palette",
  },
  {
    title: "Grown with Care",
    text: "Celebrate the beauty of thoughtfully nurtured plants.",
    icon: "sprout",
  },
  {
    title: "Blooming Moments",
    text: "Make everyday moments feel special.",
    icon: "sparkle",
  },
] as const;

export type GalleryItem = Photo & { caption: string };

export const GALLERY: GalleryItem[] = [
  { src: galTable, caption: "Morning bouquet", alt: "A pastel bouquet of roses and peonies in a vase on a wooden table" },
  { src: galCherry, caption: "Blossom season", alt: "A cherry tree trunk beneath a canopy of pink blossom" },
  { src: galTulipSky, caption: "Tulips & sky", alt: "Red-and-white striped tulips reaching up into a blue sky" },
  { src: galBedside, caption: "Quiet corners", alt: "White tulips in a white jug on a rustic wooden bedside table" },
  { src: galCosmos, caption: "Cosmos drift", alt: "Delicate white cosmos flowers against a soft blue sky" },
  { src: galPeach, caption: "Peach & blush", alt: "A bouquet of peach and coral roses in a glass vase" },
  { src: galDaisies, caption: "Daisy meadow", alt: "A field of white daisies under a bright sky" },
  { src: galInHand, caption: "A gift of sunshine", alt: "A hand holding a kraft-wrapped bouquet with a sunflower" },
  { src: galWhiteTulips, caption: "Pure white", alt: "A bunch of white tulips wrapped in pale paper" },
  { src: galBouquet, caption: "Wild & gathered", alt: "A lush mixed bouquet of roses, ranunculus and greenery" },
];

export const CTA = {
  image: { src: ctaTulip, alt: "A single pink tulip against a soft blush background" } satisfies Photo,
};

/**
 * Contact details are placeholders: replace them with the nursery's real
 * information before launch. Social links with an empty href render as
 * non-interactive "coming soon" badges rather than dead links.
 */
export const CONTACT = {
  email: "hello@your-domain.example",
  phone: "+91 00000 00000",
  address: ["Your Nursery Address", "City, State, India"],
  hours: "Opening hours — to be announced",
};

export const SOCIALS = [
  { name: "Instagram", href: "" },
  { name: "Pinterest", href: "" },
  { name: "Facebook", href: "" },
] as const;
