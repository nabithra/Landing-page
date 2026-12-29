import { Check, Sparkles } from "lucide-react";
import { BookCallButton } from "@/components/landing/BookCallButton";
import { WhatsAppTextLink } from "@/components/landing/WhatsAppTextLink";
import { Reveal } from "@/components/motion/reveal";
import { offerItems } from "@/lib/content";
import { guaranteeName, guaranteePromise } from "@/lib/offer";

export function FinalSection() {
  return (
    <section className="final-section">
      <Reveal className="container final-inner">
        <Sparkles className="final-spark" size={22} aria-hidden="true" />
        <p className="eyebrow">YOUR NEXT CUSTOMER IS ALREADY TYPING</p>
        <h2>
          Try it live.
          <br />
          <em>If it doesn’t blow your mind, walk away.</em>
        </h2>
        <p>
          Pick a time that suits you. We’ll show what a boutique agent could do for your shop,
          explain the setup, and tell you the cost before you change a number or spend a rupee.
        </p>
        <div className="offer-stack">
          <h3>What you get when you book the call</h3>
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
        <p className="offer-guarantee">
          <strong>{guaranteeName}.</strong> {guaranteePromise}
        </p>
        <BookCallButton />
        <WhatsAppTextLink className="guarantee-note" />
        <p className="guarantee-note">
          No mystery price. You stay in control of every customer conversation.
        </p>
        <p className="postscript">
          <strong>P.S.</strong> Every evening the shop closes, new “is this available?” messages
          still arrive. If you wait until you’re less busy, the customer who asked tonight may
          already have bought somewhere else. Book the call and see the conversation for
          yourself.
        </p>
      </Reveal>
    </section>
  );
}
