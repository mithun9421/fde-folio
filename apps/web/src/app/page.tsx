import dynamic from "next/dynamic";
import { Loader } from "@/components/sections/Loader";
import { Nav } from "@/components/layout/Nav";
import { Hero } from "@/components/sections/Hero";
import { MarqueeTrack } from "@/components/ui/MarqueeTrack";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { FDEShowcase } from "@/components/sections/FDEShowcase";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";
import { TerminalLauncher } from "@/components/sections/TerminalLauncher";

const FluidBackground = dynamic(() => import("@/components/canvas/FluidBackground"), {
  loading: () => null,
});

export default function Home() {
  return (
    <>
      <Loader />
      <FluidBackground />
      <Nav />
      <main>
        <Hero />
        <MarqueeTrack />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <FDEShowcase />
        <Contact />
      </main>
      <Footer />
      <TerminalLauncher />
    </>
  );
}
