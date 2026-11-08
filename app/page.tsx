import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechMarquee from "@/components/TechMarquee";
import FeaturedWork from "@/components/FeaturedWork";
import Services from "@/components/Services";
import About from "@/components/About";
import ArvenEcosystem from "@/components/ArvenEcosystem";
import Insights from "@/components/Insights";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ZAIVEXAssistant from "@/components/zaivex/ZAIVEXAssistant";
import Preloader from "@/components/Preloader";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-bg-primary text-text-primary selection:bg-primary-accent/30 selection:text-secondary-accent overflow-x-hidden">
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
        <FeaturedWork />
        <Services />
        <About />
        <ArvenEcosystem />
        <Insights />
        <Contact />
      </main>
      <Footer />
      <ZAIVEXAssistant />
    </div>
  );
}
