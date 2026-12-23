import { Check } from "lucide-react";
import { WalkthroughVideo } from "@/components/landing/WalkthroughVideo";
import { Reveal } from "@/components/motion/reveal";
import { videoHighlights } from "@/lib/content";

export function VideoSection() {
  return (
    <section className="video-section" id="see-it-work">
      <div className="container section video-layout">
        <Reveal className="video-copy">
          <p className="eyebrow">SEE IT BEFORE YOU BELIEVE IT</p>
          <h2>
            Watch the agent work.
            <br />
            <em>In 30 seconds.</em>
          </h2>
          <p>
            From showing new arrivals to answering a size question, see how the boutique agent
            keeps the conversation moving — without you typing every line.
          </p>
          <div className="video-highlights">
            {videoHighlights.map((item) => (
              <span key={item}>
                <span className="tick-badge" aria-hidden="true">
                  <Check size={15} strokeWidth={3} />
                </span>
                {item}
              </span>
            ))}
          </div>
          <p className="video-note">
            The demonstration plays automatically, on a loop. Pause it whenever you like.
          </p>
        </Reveal>
        <Reveal className="video-stage" delay={0.1}>
          <WalkthroughVideo />
          <p className="video-caption">30 seconds · Boutique agent demonstration</p>
        </Reveal>
      </div>
    </section>
  );
}
