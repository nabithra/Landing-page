import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";

const items = [
  {
    src: "/samples/sample-silk-saree.webp",
    title: "Silk saree",
    alt: "Sample photo of a folded maroon silk saree with a gold border.",
  },
  {
    src: "/samples/sample-teal-blouse.webp",
    title: "Embroidered blouse",
    alt: "Sample photo of a teal blouse with gold embroidery.",
  },
  {
    src: "/samples/sample-kurti-set.webp",
    title: "Cotton kurti set",
    alt: "Sample photo of an ivory printed cotton kurti set.",
  },
];

export function Collection() {
  return (
    <section id="collection" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 md:px-6 md:py-16">
        <Reveal>
          <h2 className="text-3xl font-bold">Sample collection</h2>
          <p className="mt-3 max-w-xl text-base leading-7 text-muted-foreground">
            Your own photos go here. The agent sends them to customers.
          </p>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {items.map((item, index) => (
            <Reveal key={item.src} delay={index * 0.05}>
              <figure>
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={800}
                  height={800}
                  className="aspect-square w-full rounded-xl object-cover"
                />
                <figcaption className="mt-2 text-sm text-muted-foreground">{item.title}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
