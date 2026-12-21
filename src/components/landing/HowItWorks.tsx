import { Section, SectionIntro } from "@/components/landing/SectionIntro";
import { Reveal } from "@/components/motion/reveal";

const steps = [
  {
    title: "Map the work",
    body: "On a short call we list the jobs you want off your plate: the questions, the booking rules, and the cases a person must take.",
  },
  {
    title: "We build it and test it",
    body: "We connect the agent to your answers and run it on WhatsApp, Instagram, and web chat before a customer ever sees it.",
  },
  {
    title: "Go live with the handoff on",
    body: "The agent handles conversations day and night. You can read every thread, and your team steps in when the rule says so.",
  },
];

export function HowItWorks() {
  return (
    <Section>
      <SectionIntro eyebrow="No six-month rollout" title="Three steps. Then it is answering.">
        You do not migrate your customers onto a new app. They keep messaging you where they already do.
      </SectionIntro>
      <ol className="grid gap-8 md:grid-cols-3">
        {steps.map((step, index) => (
          <Reveal as="li" key={step.title} delay={index * 0.06} className="flex flex-col gap-3">
            <span className="font-mono text-sm text-caption">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="text-base font-medium">{step.title}</h3>
            <p className="text-sm leading-6 text-pretty text-muted-foreground">{step.body}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
