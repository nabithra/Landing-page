import { Reveal } from "@/components/motion/reveal";
import { guaranteeCondition, guaranteeHeadline } from "@/lib/offer";

export function GuaranteeSection() {
  return (
    <section className="guarantee-section" id="guarantee">
      <Reveal className="container section guarantee-inner">
        <p className="eyebrow">THE POWER GUARANTEE</p>
        <h2>{guaranteeHeadline}</h2>
        <p>{guaranteeCondition}</p>
        <p>This covers the agreed boutique WhatsApp bot, after the catalogue and access are in.</p>
      </Reveal>
    </section>
  );
}
