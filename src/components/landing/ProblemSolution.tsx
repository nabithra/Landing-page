import { Section, SectionIntro } from "@/components/landing/SectionIntro";
import { Reveal } from "@/components/motion/reveal";

const leaks = [
  {
    title: "A slow reply is a lost sale",
    body: "They ask the price on WhatsApp. You answer after lunch. They already bought from the shop that replied in two minutes.",
  },
  {
    title: "Your staff answers the same twenty questions",
    body: "Hours, delivery, stock, “where's my order.” The inbox fills with questions a written answer could have handled.",
  },
  {
    title: "Reminders depend on someone remembering",
    body: "Appointments, renewals, and unpaid invoices slip when the day gets busy. No-shows and late payments follow.",
  },
  {
    title: "Three inboxes, no shared picture",
    body: "WhatsApp on a phone, Instagram in the app, web chat in another tab. A customer who started on one channel has to start over on the next.",
  },
];

const fails = [
  "A menu that says “press 1 for sales.” People type the way they text a person.",
  "A different bot on each app, with different prices and different dead ends.",
  "“I didn't get that.” Then silence. No path to a person who can actually help.",
];

const works = [
  "Trained on your products, prices, policies, and the way you already reply.",
  "The same rules on WhatsApp, Instagram, and web chat, so the thread doesn't reset.",
  "A handoff you define. Messy questions go to your team with the conversation attached.",
];

export function ProblemSolution() {
  return (
    <>
      <Section>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <SectionIntro
            eyebrow="What the inbox is costing you"
            title="Leads go cold while your team retypes the same answers."
          >
            The leak is unanswered messages, missed nudges, and a staff day spent on questions that never needed a person.
          </SectionIntro>
          <ol className="flex flex-col gap-6">
            {leaks.map((leak, index) => (
              <Reveal
                as="li"
                key={leak.title}
                delay={index * 0.05}
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3"
              >
                <span className="pt-0.5 font-mono text-sm text-caption">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-base font-medium">{leak.title}</h3>
                  <p className="text-sm leading-6 text-pretty text-muted-foreground">{leak.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>
      <Section surface="white">
        <SectionIntro eyebrow="Why the last bot got switched off" title="One brain, every channel.">
          Generic chatbots trap people in menus and give up. Actionpackd builds an agent around your business, then runs that same agent wherever customers already write to you.
        </SectionIntro>
        <div className="grid gap-10 md:grid-cols-2">
          <Reveal>
            <div className="flex flex-col gap-4">
              <h3 className="text-base font-medium">What people ignore</h3>
              <ul className="flex flex-col gap-3">
                {fails.map((item) => (
                  <li key={item} className="text-sm leading-6 text-pretty text-muted-foreground">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="flex flex-col gap-4">
              <h3 className="text-base font-medium">What we put in place</h3>
              <ul className="flex flex-col gap-3">
                {works.map((item) => (
                  <li key={item} className="text-sm leading-6 text-pretty">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
