import { StepConnectors } from "@/components/landing/StepConnectors";
import { WhatsAppButton } from "@/components/landing/WhatsAppButton";
import { Reveal } from "@/components/motion/reveal";
import { setupSteps } from "@/lib/content";

export function SetupSection() {
  return (
    <section className="setup-section">
      <div className="container section">
        <Reveal>
          <div className="section-heading">
            <p className="eyebrow">YOUR COLLECTION. YOUR PERSONALITY.</p>
            <h2>
              Feels like your shop.
              <br />
              <em>Because it is.</em>
            </h2>
            <p>No one-size-fits-all scripts. We start with what makes your boutique special.</p>
          </div>
        </Reveal>
        <div className="steps-grid">
          <StepConnectors />
          {setupSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.08}>
              <div>
                <div className="step-number">{step.number}</div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <div className="centered-cta">
            <WhatsAppButton />
            <p>One conversation is all it takes to see if this fits your shop.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
