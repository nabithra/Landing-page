import { AgentsSection } from "@/components/landing/AgentsSection";
import { CollectionSection } from "@/components/landing/CollectionSection";
import { Comparison } from "@/components/landing/Comparison";
import { DemoSection } from "@/components/landing/DemoSection";
import { FaqSection } from "@/components/landing/FaqSection";
import { FinalSection } from "@/components/landing/FinalSection";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { LookbookStrip } from "@/components/landing/LookbookStrip";
import { PainSection } from "@/components/landing/PainSection";
import { PromiseStrip } from "@/components/landing/PromiseStrip";
import { QuestionMarquee } from "@/components/landing/QuestionMarquee";
import { SetupSection } from "@/components/landing/SetupSection";
import { VideoSection } from "@/components/landing/VideoSection";

export default function Home() {
  return (
    <>
      <Header />
      <main id="content">
        <Hero />
        <QuestionMarquee />
        <PromiseStrip />
        <PainSection />
        <AgentsSection />
        <DemoSection />
        <CollectionSection />
        <LookbookStrip />
        <VideoSection />
        <SetupSection />
        <Comparison />
        <FaqSection />
        <FinalSection />
      </main>
      <Footer />
    </>
  );
}
