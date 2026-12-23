import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { sampleCollection } from "@/lib/content";

export function CollectionSection() {
  return (
    <section className="collection-section" id="collection">
      <div className="container section">
        <Reveal className="collection-heading">
          <h2>Sample collection</h2>
          <p>Your own photos go here. The agent sends them to customers.</p>
        </Reveal>
        <div className="collection-grid">
          {sampleCollection.map((item, index) => (
            <Reveal key={item.src} delay={index * 0.1}>
              <figure>
                <div className="collection-frame">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw"
                  />
                </div>
                <figcaption>{item.title}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
