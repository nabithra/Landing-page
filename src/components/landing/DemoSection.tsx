import { ConversationCard } from "@/components/landing/ConversationCard";
import { Reveal } from "@/components/motion/reveal";
import { demoPoints } from "@/lib/content";

export function DemoSection() {
  return (
    <section className="container section demo-section">
      <Reveal className="demo-copy">
        <p className="eyebrow">DON’T JUST TAKE OUR WORD FOR IT</p>
        <h2>
          From “just looking” to
          <br />
          <em>“I’ll take it.”</em>
        </h2>
        <p>
          Here’s what a helpful conversation can look like. No complicated menus. No “press 1”.
          Just the right answer, at the right time.
        </p>
        {demoPoints.map((point) => (
          <div className="demo-point" key={point.number}>
            <span className="demo-number">{point.number}</span>
            <div>
              <h3>{point.title}</h3>
              <p>{point.body}</p>
            </div>
          </div>
        ))}
        <p className="sample-disclaimer">
          Illustrative conversation. Demo Boutique is not a real shop.
        </p>
      </Reveal>
      <ConversationCard />
    </section>
  );
}
