import { ComparisonCross } from "@/components/landing/ComparisonCross";
import { ComparisonTick } from "@/components/landing/ComparisonTick";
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
        <Reveal>
          <article className="comparison-card before">
            <p className="eyebrow">WITHOUT A HELPING HAND</p>
            <h3>Your phone runs the day.</h3>
            {beforeItems.map((item) => (
              <p key={item}>
                <ComparisonCross />
                {item}
              </p>
            ))}
          </article>
        </Reveal>
        <Reveal delay={0.1}>
          <article className="comparison-card after">
            <p className="eyebrow">WITH ACTIONPACKD</p>
            <h3>You get the shop floor back.</h3>
            {afterItems.map((item) => (
              <p key={item}>
                <ComparisonTick />
                {item}
              </p>
            ))}
          </article>
        </Reveal>
      </div>
      </div>
    </section>
  );
}
