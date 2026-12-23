import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { lookbookShots } from "@/lib/content";

export function LookbookStrip() {
  return (
    <section className="lookbook-strip" aria-label="Sample boutique photos the agent can share">
      <div className="container">
        <Reveal>
          <p className="eyebrow">PHOTOS YOUR CUSTOMER CAN ACTUALLY SEE</p>
          <h2>
            Show the piece.
            <br />
            Don’t just describe it.
          </h2>
        </Reveal>
      </div>
      <div className="lookbook-row">
        {lookbookShots.map((shot, index) => (
          <Reveal key={shot.src} delay={index * 0.06}>
            <figure>
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                sizes="(max-width: 700px) 70vw, 240px"
              />
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
