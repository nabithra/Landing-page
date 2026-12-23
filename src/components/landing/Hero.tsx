import { ShieldCheck } from "lucide-react";
import { ComparisonTick } from "@/components/landing/ComparisonTick";
import { HeroVisual } from "@/components/landing/HeroVisual";
import { WhatsAppButton } from "@/components/landing/WhatsAppButton";
import { HeroEntrance } from "@/components/motion/hero-entrance";

const checks = ["Answers after hours", "Sounds like your shop", "You stay in control"];

export function Hero() {
  return (
    <section className="hero-band">
      <div className="container hero">
        <div className="hero-copy">
        <HeroEntrance delay={0.04}>
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            FOR BOUTIQUE OWNERS LOSING SALES ON WHATSAPP
          </p>
        </HeroEntrance>
        <HeroEntrance delay={0.14}>
          <h1>
            Keep your boutique
            <br />
            selling after
            <br />
            <em>closing time.</em>
          </h1>
        </HeroEntrance>
        <HeroEntrance delay={0.24}>
          <p className="hero-lead">
            Your next customer should not have to wait until you are free to reply.
          </p>
        </HeroEntrance>
        <HeroEntrance delay={0.32}>
          <p className="hero-description">
            A WhatsApp team answers questions, shares your collection, and follows up —
            while you get back to fittings, fabric, and the customer standing in front of you.
          </p>
        </HeroEntrance>
        <HeroEntrance delay={0.42}>
          <WhatsAppButton />
          <p className="cta-note">
            <ShieldCheck size={14} aria-hidden="true" />
            See it for your shop. Cost explained before you commit.
          </p>
        </HeroEntrance>
        <HeroEntrance delay={0.52}>
          <div className="hero-checks">
            {checks.map((item) => (
              <span key={item}>
                <ComparisonTick />
                {item}
              </span>
            ))}
          </div>
        </HeroEntrance>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}
