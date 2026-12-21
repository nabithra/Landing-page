import { AgentsSection } from "@/components/landing/AgentsSection";
import { ChannelsSection } from "@/components/landing/ChannelsSection";
import { DemoVideoSection } from "@/components/landing/DemoVideoSection";
import { FaqSection } from "@/components/landing/FaqSection";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Navbar } from "@/components/landing/Navbar";
import { OfferCta } from "@/components/landing/OfferCta";
import { ProblemSolution } from "@/components/landing/ProblemSolution";
import { ProofSection } from "@/components/landing/ProofSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="content">
        <Hero />
        <DemoVideoSection />
        <ProblemSolution />
        <AgentsSection />
        <ChannelsSection />
        <HowItWorks />
        <ProofSection />
        <OfferCta />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
