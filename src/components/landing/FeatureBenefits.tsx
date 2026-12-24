import { BoldTick } from "@/components/landing/BoldTick";
import { WhatsAppButton } from "@/components/landing/WhatsAppButton";
import { Reveal } from "@/components/motion/reveal";
import { easyCtaLine, featureBenefits } from "@/lib/offer";

export function FeatureBenefits() {
  return (
    <section className="feature-benefits" id="features">
      <div className="container section">
        <Reveal className="section-heading">
          <p className="eyebrow">FEATURES, AND WHAT THEY CHANGE IN THE SHOP</p>
          <h2>
            What the agent does.
            <br />
            <em>What you get back.</em>
          </h2>
        </Reveal>
        <Reveal className="point-compare">
          <article className="point-card point-card-benefit">
            <h3>What you get back</h3>
            <ul>
              {featureBenefits.map((item) => (
                <li key={item.benefit}>
                  <BoldTick />
                  <span>{item.benefit}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="point-card point-card-feature">
            <h3>What the agent does</h3>
            <ul>
              {featureBenefits.map((item) => (
                <li key={item.feature}>
                  <span>{item.feature}</span>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
        <Reveal className="repeat-cta">
          <p className="easy-cta-line">{easyCtaLine}</p>
          <WhatsAppButton />
        </Reveal>
      </div>
    </section>
  );
}
