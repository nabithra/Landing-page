import { AgentsSection } from "@/components/landing/AgentsSection";
import { BookCallSection } from "@/components/landing/BookCallSection";
import { CollectionSection } from "@/components/landing/CollectionSection";
import { Comparison } from "@/components/landing/Comparison";
import { DemoSection } from "@/components/landing/DemoSection";
import { FaqSection } from "@/components/landing/FaqSection";
import { FeatureBenefits } from "@/components/landing/FeatureBenefits";
import { FinalSection } from "@/components/landing/FinalSection";
import { Footer } from "@/components/landing/Footer";
import { GuaranteeSection } from "@/components/landing/GuaranteeSection";
import { Header } from "@/components/landing/Header";
import { LookbookStrip } from "@/components/landing/LookbookStrip";
import { OfferHero } from "@/components/landing/OfferHero";
import { PainSection } from "@/components/landing/PainSection";
import { PromiseStrip } from "@/components/landing/PromiseStrip";
import { QuestionMarquee } from "@/components/landing/QuestionMarquee";
import { RushSection } from "@/components/landing/RushSection";
import { SetupSection } from "@/components/landing/SetupSection";
import { VideoSection } from "@/components/landing/VideoSection";

export default function Home() {
  return (
    <>
      <Header />
      <main id="content">
        <OfferHero />
        <RushSection />
        <QuestionMarquee />
        <FeatureBenefits />
        <GuaranteeSection />
        <BookCallSection />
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
