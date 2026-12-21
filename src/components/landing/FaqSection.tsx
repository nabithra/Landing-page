"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Section, SectionIntro } from "@/components/landing/SectionIntro";
import { Reveal } from "@/components/motion/reveal";

const faqs = [
  {
    value: "robotic",
    question: "Will it sound robotic?",
    answer:
      "It sounds like your business, not like a phone tree. We write replies from how you already answer customers. Short questions get a short answer. If you want a person on a topic, it says so and hands the chat over.",
  },
  {
    value: "complex",
    question: "What happens when a customer asks something complicated?",
    answer:
      "You decide which topics it must not guess on. A refund over a limit, an angry customer, a custom quote. It stops, tells them a person will take it, and sends your team the thread.",
  },
  {
    value: "setup",
    question: "How long does setup take?",
    answer:
      "The audit is 15 minutes. A first agent on one channel is usually live within a couple of weeks, once we have your answers, your prices, and the handoff rules. We don't turn on every channel on day one unless you ask for that.",
  },
  {
    value: "number",
    question: "Do we need a new WhatsApp number, or do we lose our Instagram inbox?",
    answer:
      "No new number. The agent sits on the WhatsApp account you already use, and Instagram stays your account. Your team can still open the same chats. Nothing moves to a separate inbox you have to remember.",
  },
  {
    value: "pricing",
    question: "How does pricing work?",
    answer:
      "You pay for the agents you run, not for a pile of seats. On the audit we tell you the price for the first agent before any build starts. The number isn't hidden behind the demo.",
  },
  {
    value: "data",
    question: "Is our customer data safe?",
    answer:
      "Conversations stay on the channels your customers already use. We don't sell their data. Access is limited to the people building and running your agent. Before you go live we walk through what is stored and who can see it.",
  },
];

export function FaqSection() {
  return (
    <Section id="faq" surface="white">
      <SectionIntro eyebrow="Questions people ask before they book" title="Straight answers, before the call.">
        If your question is not here, bring it to the audit. Fifteen minutes is enough to say whether an agent should touch that workflow.
      </SectionIntro>
      <Accordion className="max-w-3xl">
        {faqs.map((item, index) => (
          <Reveal
            key={item.value}
            delay={index * 0.04}
            className="border-b border-border last:border-b-0"
          >
            <AccordionItem value={item.value} className="border-b-0">
              <AccordionTrigger className="cursor-pointer py-4 transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-brand/40">
                {item.question}
              </AccordionTrigger>
              <AccordionContent>
                <p className="max-w-2xl text-sm leading-6 text-pretty text-muted-foreground">
                  {item.answer}
                </p>
              </AccordionContent>
            </AccordionItem>
          </Reveal>
        ))}
      </Accordion>
    </Section>
  );
}
