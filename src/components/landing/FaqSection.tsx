"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/motion/reveal";

const faqs = [
  {
    value: "robotic",
    question: "Will it sound like a bot?",
    answer:
      "It replies the way your shop already talks. Short questions get a short answer. If a person should take over, it says so and hands the chat to you.",
  },
  {
    value: "number",
    question: "Do I need a new WhatsApp number?",
    answer:
      "No. The agent sits on the WhatsApp you already use. You can still open every chat.",
  },
  {
    value: "setup",
    question: "How long does setup take?",
    answer:
      "We set it up with your photos, prices, and pickup rules. A first version can be ready in a day.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 md:px-6 md:py-16">
        <Reveal>
          <h2 className="text-3xl font-bold">Questions boutique owners ask</h2>
        </Reveal>
        <Accordion className="mt-6 max-w-3xl">
          {faqs.map((item, index) => (
            <Reveal key={item.value} delay={index * 0.04}>
              <AccordionItem value={item.value} className="mb-2 rounded-[14px] border-0 bg-card px-4">
                <AccordionTrigger className="py-4 text-base font-bold hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent>
                  <p className="max-w-2xl text-sm leading-6 text-muted-foreground">{item.answer}</p>
                </AccordionContent>
              </AccordionItem>
            </Reveal>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
