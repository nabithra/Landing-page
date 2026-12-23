import { Reveal } from "@/components/motion/reveal";
import { faqs } from "@/lib/content";

export function FaqSection() {
  return (
    <section className="container section faq-section" id="faq">
      <Reveal className="faq-heading">
        <p className="eyebrow">A FEW THINGS YOU MIGHT BE WONDERING</p>
        <h2>
          Good questions.
          <br />
          <em>Honest answers.</em>
        </h2>
        <p>It’s your business. You should feel comfortable with every part of it.</p>
      </Reveal>
      <Reveal className="faq-list" delay={0.1}>
        {faqs.map((item) => (
          <details key={item.question}>
            <summary>
              {item.question}
              <span className="faq-plus" aria-hidden="true">
                +
              </span>
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </Reveal>
    </section>
  );
}
