import { ChatDemo } from "@/components/landing/ChatDemo";
import { ClosingCta } from "@/components/landing/ClosingCta";
import { Collection } from "@/components/landing/Collection";
import { DemoVideo } from "@/components/landing/DemoVideo";
import { FaqSection } from "@/components/landing/FaqSection";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { Navbar } from "@/components/landing/Navbar";
import { TeamSection } from "@/components/landing/TeamSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="content">
        <Hero />
        <ChatDemo />
        <Collection />
        <TeamSection />
        <DemoVideo />
        <FaqSection />
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
