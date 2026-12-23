import { Bell, CreditCard, ShoppingBag, UserCheck } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { agentCards } from "@/lib/content";

const icons = {
  bag: ShoppingBag,
  card: CreditCard,
  bell: Bell,
};

export function AgentsSection() {
  return (
    <section className="agents-section" id="team">
      <div className="container section">
        <Reveal>
          <div className="section-heading">
            <p className="eyebrow">THE TEAM THAT WORKS WHILE YOU WORK</p>
            <h2>
              Three jobs off your phone.
              <br />
              <em>Your boutique stays yours.</em>
            </h2>
            <p>Three helpful roles. One WhatsApp conversation your customer already knows how to use.</p>
          </div>
        </Reveal>
        <div className="agent-grid">
          {agentCards.map((card, index) => {
            const Icon = icons[card.icon];
            return (
              <Reveal key={card.eyebrow} delay={index * 0.08} lift>
                <article className="agent-card">
                  <div className="agent-icon">
                    <Icon size={24} aria-hidden="true" />
                  </div>
                  <p className="eyebrow">{card.eyebrow}</p>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                  <p className="agent-tag">
                    <UserCheck size={14} aria-hidden="true" />
                    {card.tag}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
        <Reveal delay={0.1}>
          <div className="owner-note">
            <UserCheck size={22} aria-hidden="true" />
            <p>
              <strong>And you? You’re still the owner.</strong> Review conversations, step in when
              needed, and keep the personal touch that makes your shop yours.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
