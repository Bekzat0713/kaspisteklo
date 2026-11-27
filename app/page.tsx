import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Products } from "@/components/sections/Products";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Manufacturing } from "@/components/sections/Manufacturing";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";
import { InstagramBand } from "@/components/sections/InstagramBand";
import { Marquee } from "@/components/sections/Marquee";
import { Configurator } from "@/components/configurator/Configurator";
import { FloatingCalcButton } from "@/components/layout/FloatingCalcButton";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <Products />
        <Configurator />
        <About />
        <Services />
        <Manufacturing />
        <Projects />
        <InstagramBand />
        <Contact />
      </main>
      <Footer />
      <FloatingCalcButton />
    </>
  );
}
