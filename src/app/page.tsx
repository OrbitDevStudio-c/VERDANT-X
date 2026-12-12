import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Collections } from "@/components/sections/Collections";
import { Featured } from "@/components/sections/Featured";
import { GardenExperience } from "@/components/sections/GardenExperience";
import { WhyVerdant } from "@/components/sections/WhyVerdant";
import { Gallery } from "@/components/sections/Gallery";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";
import { Marquee } from "@/components/ui/Marquee";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <Collections />
        <Featured />
        <GardenExperience />
        <WhyVerdant />
        <Gallery />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
