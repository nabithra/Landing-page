import { Building2Icon, ShoppingBagIcon, StethoscopeIcon, WrenchIcon, type LucideIcon } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Section, SectionIntro } from "@/components/landing/SectionIntro";
import { Reveal } from "@/components/motion/reveal";

const verticals: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: "Clinics and healthcare",
    icon: StethoscopeIcon,
    body: "A patient asks to move Thursday. The agent offers the open slots and books one, then hands the chat over if they need to speak to the clinic.",
  },
  {
    title: "Real estate",
    icon: Building2Icon,
    body: "Someone asks the price and whether Saturday viewings are open. The agent answers from the listing and books the visit.",
  },
  {
    title: "Boutiques and retail",
    icon: ShoppingBagIcon,
    body: "A customer asks if the piece is in stock and when it can arrive. The agent answers from your catalog and passes a refund to your team.",
  },
  {
    title: "Local services",
    icon: WrenchIcon,
    body: "The day before a job, the agent confirms the time. If they cannot make it, it offers the next open slot.",
  },
];

const proofSlots = ["First client", "Second client", "Third client"];

export function ProofSection() {
  return (
    <Section surface="white">
      <SectionIntro
        eyebrow="The same jobs, in the inboxes we see every week"
        title="Built for businesses that live in DMs."
      >
        One concrete workflow for each kind of business. Not a slogan. The thing the agent actually does.
      </SectionIntro>
      <div className="grid gap-4 sm:grid-cols-2">
        {verticals.map((vertical, index) => {
          const Icon = vertical.icon;
          return (
            <Reveal key={vertical.title} delay={index * 0.05} lift className="h-full">
              <Card className="h-full shadow-xs ring-border">
                <CardHeader>
                  <span
                    aria-hidden="true"
                    className="mb-2 flex size-9 items-center justify-center rounded-lg bg-muted text-foreground"
                  >
                    <Icon className="size-4" />
                  </span>
                  <CardTitle>
                    <h3>{vertical.title}</h3>
                  </CardTitle>
                  <CardDescription>{vertical.body}</CardDescription>
                </CardHeader>
              </Card>
            </Reveal>
          );
        })}
      </div>
      <Reveal className="flex max-w-2xl flex-col gap-3">
        <p className="font-mono text-xs font-medium text-caption">Drop in real proof when you have it</p>
        <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">Real client results</h3>
        <p className="text-base leading-7 text-pretty text-muted-foreground">
          Three slots. Each one holds a metric, a quote, and a chat screenshot. Nothing here is invented.
        </p>
      </Reveal>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {proofSlots.map((slot, index) => (
          <Reveal key={slot} delay={index * 0.06} lift className="h-full">
            <Card className="h-full shadow-xs ring-border">
              <CardHeader>
                <p className="font-mono text-xs font-medium text-caption">{slot}</p>
                <CardTitle className="font-mono text-lg leading-snug">
                  [TODO: add real client metric]
                </CardTitle>
                <CardDescription>[TODO: add real client quote]</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex aspect-[4/3] items-center justify-center rounded-lg border border-border bg-muted px-4 text-center text-sm text-caption">
                  [TODO: add real client screenshot]
                </div>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
