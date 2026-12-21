import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChannelIcon, type ChannelId } from "@/components/landing/ChannelIcon";
import { Section, SectionIntro } from "@/components/landing/SectionIntro";
import { Reveal } from "@/components/motion/reveal";

const coverage: { id: ChannelId; title: string; body: string }[] = [
  {
    id: "whatsapp",
    title: "WhatsApp",
    body: "Replies in the chat you already use. No second number, and no copying the thread into another tool before a person can see it.",
  },
  {
    id: "instagram",
    title: "Instagram",
    body: "DMs get an answer while the comment is still warm. Your team can open the same conversation and take it without a second inbox.",
  },
  {
    id: "web",
    title: "Web",
    body: "The chat on your site uses the same prices, policies, and handoff rules. A visitor does not get a different story than someone who texted you.",
  },
];

export function ChannelsSection() {
  return (
    <Section id="channels" surface="white">
      <SectionIntro
        eyebrow="Same answer, whichever app they used"
        title="One thread of context. A person when it needs one."
      >
        The agent does not restart the conversation because the customer switched apps. When a question is outside the rules you set, your team gets the chat with what was already said.
      </SectionIntro>
      <div className="grid gap-4 md:grid-cols-3">
        {coverage.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.06} lift className="h-full">
            <Card className="h-full shadow-xs ring-border">
              <CardHeader>
                <CardTitle>
                  <h3 className="flex items-center gap-2.5">
                    <ChannelIcon channel={item.id} className="size-8" />
                    {item.title}
                  </h3>
                </CardTitle>
                <CardDescription>{item.body}</CardDescription>
              </CardHeader>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
