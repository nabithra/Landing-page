import { BagIcon } from "@/components/landing/BagIcon";
import { ClockIcon } from "@/components/landing/ClockIcon";
import { Mark } from "@/components/landing/Mark";
import { MessageIcon } from "@/components/landing/MessageIcon";
import { Reveal } from "@/components/motion/reveal";
import { painCards } from "@/lib/content";

export function PainSection() {
  return (
    <section className="container section">
      <Reveal>
        <div className="section-heading">
          <p className="eyebrow">THIS IS WHERE THE SALE GOES QUIET</p>
          <h2>
            The order was yours at 11 pm.
            <br />
            By 9 am, it was <em>someone else’s.</em>
          </h2>
          <p>Beautiful products. Happy customers in the shop. And a phone that never lets you finish a fitting.</p>
        </div>
      </Reveal>
      <div className="pain-grid">
        {painCards.map((card, index) => {
          return (
            <Reveal key={card.number} delay={index * 0.08} lift>
              <article className="pain-card">
                {card.icon === "message" ? <MessageIcon /> : null}
                {card.icon === "clock" ? <ClockIcon /> : null}
                {card.icon === "bag" ? <BagIcon /> : null}
                <span className="pain-number">{card.number}</span>
                <h3>
                  <Mark>{card.title}</Mark>
                </h3>
                <p>{card.body}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
      <Reveal delay={0.12}>
        <p className="pain-bottom">
          You don’t need longer hours. <strong>You need a first reply that doesn’t wait for you.</strong>
        </p>
      </Reveal>
    </section>
  );
}
