
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { ServiceArchitect } from "@/components/sections/ServiceArchitect";
import { Pricing } from "@/components/sections/Pricing";
import { Portfolio } from "@/components/sections/Portfolio";
import { Contact } from "@/components/sections/Contact";
import { LoadingScreen } from "@/components/ui/loading-screen";

export default function Home() {
  return (
    <main className="relative">
      <LoadingScreen />
      <Navbar />
      <Hero />
      <ServiceArchitect />
      <Services />
      <Pricing />
      <Portfolio />
      <Contact />
      <Footer />
    </main>
  );
}
