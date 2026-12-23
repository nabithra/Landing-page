import { Check, Sparkles } from "lucide-react";
import { WhatsAppButton } from "@/components/landing/WhatsAppButton";
import { Reveal } from "@/components/motion/reveal";
import { offerItems } from "@/lib/content";

export function FinalSection() {
  return (
    <section className="final-section">
      <Reveal className="container final-inner">
        <Sparkles className="final-spark" size={22} aria-hidden="true" />
        <p className="eyebrow">YOUR NEXT CUSTOMER IS ALREADY TYPING</p>
        <h2>
          See it on WhatsApp.
          <br />
          <em>Before you commit to anything.</em>
        </h2>
        <p>
          Message us. We’ll show what a boutique agent could do for your shop, explain the
          setup, and tell you the cost before you change a number or spend a rupee.
        </p>
        <div className="offer-stack">
          <h3>What you get when you message us</h3>
          <ul>
            {offerItems.map((item) => (
              <li key={item}>
                <span className="tick-badge" aria-hidden="true">
                  <Check size={15} strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <WhatsAppButton />
        <p className="guarantee-note">
          No pressure. No mystery price. You stay in control of every customer conversation.
        </p>
        <p className="postscript">
          <strong>P.S.</strong> Every evening the shop closes, new “is this available?” messages
          still arrive. If you wait until you’re less busy, the customer who asked tonight may
          already have bought somewhere else. Message us on WhatsApp and see the conversation
          for yourself.
        </p>
      </Reveal>
    </section>
  );
}
