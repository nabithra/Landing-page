import { Reveal } from "@/components/motion/reveal";
import { rushHeadline } from "@/lib/offer";

export function RushSection() {
  return (
    <section className="rush-section" id="rush">
      <Reveal className="container rush-inner">
        <h2>{rushHeadline}</h2>
      </Reveal>
    </section>
  );
}
