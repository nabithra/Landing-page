import { DecisionCountdown } from "@/components/landing/DecisionCountdown";
import { WalkthroughVideo } from "@/components/landing/WalkthroughVideo";
import { WhatsAppButton } from "@/components/landing/WhatsAppButton";
import {
  guaranteeCondition,
  guaranteeName,
  guaranteePromise,
  offerDoes,
  offerGets,
  offerRationale,
} from "@/lib/offer";

export function OfferHero() {
  return (
    <section className="hero-band offer-hero" id="offer">
      <div className="container hero offer-hero-grid">
        <div className="hero-copy offer-intro">
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            FOR BOUTIQUE OWNERS LOSING SALES ON WHATSAPP
          </p>
          <h1>
            Book a call.
            <br />
            See the agent.
            <br />
            <em>Go live in 24 hours.</em>
          </h1>
          <p className="hero-lead">
            Your customer should not wait until morning for a price. Book the call, watch the
            agent answer, and decide if this belongs in your shop.
          </p>
          <DecisionCountdown />
          <WhatsAppButton />
          <p className="offer-rationale">{offerRationale}</p>
          <div className="offer-columns">
            <div>
              <h2>What you get</h2>
              <ul>
                {offerGets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2>What you do</h2>
              <ul>
                {offerDoes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="offer-video video-stage">
          <WalkthroughVideo
            src="/assets/boutique-cinematic.mp4"
            poster="/assets/boutique-cinematic-poster.jpg"
            label="Boutique demonstration"
            keepMuted
            showControls={false}
          />
          <div className="offer-guarantee-note">
            <p className="offer-guarantee">
              <strong>{guaranteeName}.</strong> {guaranteePromise}
            </p>
            <p className="offer-condition">{guaranteeCondition}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
