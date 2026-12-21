import {
  BadgeDollarSignIcon,
  BellIcon,
  HeartHandshakeIcon,
  LifeBuoyIcon,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Thread } from "@/components/landing/Thread";
import { Section, SectionIntro } from "@/components/landing/SectionIntro";
import { Reveal } from "@/components/motion/reveal";

const agents: {
  name: string;
  icon: LucideIcon;
  kills: string;
  handles: string[];
  messages: { from: "Customer" | "Agent"; text: string }[];
}[] = [
  {
    name: "Sales",
    icon: BadgeDollarSignIcon,
    kills: "Leads that ask one question and never hear back.",
    handles: [
      "Answers product and price questions from what you actually sell",
      "Asks the few things that tell you if they're a fit",
      "Books a call or takes the next step when they're ready",
    ],
    messages: [
      { from: "Customer" as const, text: "Is the larger one worth it for a family of four?" },
      {
        from: "Agent" as const,
        text: "For four people, most customers take the larger one. The smaller one fits a couple and runs out on weekends. Want the price difference and a time to see it?",
      },
    ],
  },
  {
    name: "Support",
    icon: LifeBuoyIcon,
    kills: "The same status and policy questions eating the day.",
    handles: [
      "Looks up order, booking, and delivery status",
      "Answers the how-to and policy questions you already wrote down",
      "Stops and hands off when the case needs a person",
    ],
    messages: [
      { from: "Customer" as const, text: "I was charged twice. Can you just refund it?" },
      {
        from: "Agent" as const,
        text: "I can see two charges an hour apart. I don't refund from this chat. I'm sending this to the team with both amounts, and they'll reply here.",
      },
    ],
  },
  {
    name: "Customer care",
    icon: HeartHandshakeIcon,
    kills: "Silence after the purchase, then a surprise complaint.",
    handles: [
      "Checks in after delivery or the first appointment",
      "Asks for feedback while the visit is still fresh",
      "Walks a new customer through the first steps",
    ],
    messages: [
      { from: "Customer" as const, text: "We came in yesterday. Nobody told us what happens next." },
      {
        from: "Agent" as const,
        text: "Next is the follow-up visit in two weeks. I'll send the prep list here, and a person calls if the first visit flagged anything.",
      },
    ],
  },
  {
    name: "Reminders",
    icon: BellIcon,
    kills: "Forgotten appointments, quiet renewals, and unpaid invoices.",
    handles: [
      "Sends appointment reminders and an easy way to reschedule",
      "Follows up on renewals and payments you would have chased by hand",
      "Nudges once more before a no-show, then tells your team",
    ],
    messages: [
      { from: "Customer" as const, text: "Stop texting me, I'll pay next week." },
      {
        from: "Agent" as const,
        text: "Understood. I won't send another reminder this week. If it isn't paid by Friday, the team gets a note. Reply here if the date should change.",
      },
    ],
  },
];

export function AgentsSection() {
  return (
    <Section id="agents">
      <SectionIntro
        eyebrow="Four jobs. Not a chatbot that does “everything.”"
        title="Pick the work that is burying your team."
      >
        Each agent has a job, a short list of what it will handle, and a line it will not cross. You can start with one.
      </SectionIntro>
      <div className="grid gap-4 md:grid-cols-2">
        {agents.map((agent, index) => {
          const Icon = agent.icon;
          return (
            <Reveal key={agent.name} delay={index * 0.06} lift className="h-full">
              <Card className="h-full shadow-xs ring-border">
                <CardHeader>
                  <Badge variant="secondary">
                    <Icon data-icon="inline-start" />
                    {agent.name}
                  </Badge>
                  <CardTitle>
                    <h3>{agent.name} agent</h3>
                  </CardTitle>
                  <CardDescription>{agent.kills}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <ul className="flex flex-col gap-2">
                    {agent.handles.map((item) => (
                      <li key={item} className="text-sm leading-6 text-pretty">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Thread label={`${agent.name} sample`} messages={agent.messages} />
                </CardContent>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
