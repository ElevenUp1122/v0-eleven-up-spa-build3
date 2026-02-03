import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { MacBookReveal } from "@/components/landing/macbook-reveal";
import { WhyChoose } from "@/components/landing/why-choose";
import { Marquee } from "@/components/landing/marquee";
import { AllInOne } from "@/components/landing/all-in-one";
import { HowItWorks } from "@/components/landing/how-it-works";
import { AICalculator } from "@/components/landing/ai-calculator";
import { FAQ } from "@/components/landing/faq";
import { Footer } from "@/components/landing/footer";
import { SpaceBackground } from "@/components/landing/space-background";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] relative">
      <SpaceBackground />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <MacBookReveal />
        <WhyChoose />
        <Marquee />
        <AllInOne />
        <HowItWorks />
        <AICalculator />
        <FAQ />
        <Footer />
      </div>
    </main>
  );
}
