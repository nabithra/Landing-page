import { BoldTick } from "@/components/landing/BoldTick";
import { Reveal } from "@/components/motion/reveal";
import { afterItems, beforeItems } from "@/lib/content";

export function Comparison() {
  return (
    <section>
      <div className="container section">
        <Reveal>
          <div className="section-heading">
            <p className="eyebrow">SAME BEAUTIFUL BOUTIQUE. A DIFFERENT KIND OF DAY.</p>
            <h2>
              Less chasing.
              <br />
              <em>More selling.</em>
            </h2>
          </div>
        </Reveal>
        <div className="comparison-grid">
          <Reveal className="comparison-card before">
            <p className="eyebrow">WITHOUT A HELPING HAND</p>
            <h3>Your phone runs the day.</h3>
            <ul>
              {beforeItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="comparison-card after" delay={0.1}>
            <p className="eyebrow">WITH ACTIONPACKD</p>
            <h3>You get the shop floor back.</h3>
            <ul>
              {afterItems.map((item) => (
                <li key={item}>
                  <BoldTick />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
