import { CameraIcon, GlobeIcon, MessageCircleIcon } from "lucide-react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Section, SectionIntro } from "@/components/landing/SectionIntro";

const coverage = [
  {
    icon: MessageCircleIcon,
    title: "WhatsApp",
    body: "Replies in the chat you already use. No second number, and no copying the thread into another tool before a person can see it.",
  },
  {
    icon: CameraIcon,
    title: "Instagram",
    body: "DMs get an answer while the comment is still warm. Your team can open the same conversation and take it without a second inbox.",
  },
  {
    icon: GlobeIcon,
    title: "Web",
    body: "The chat on your site uses the same prices, policies, and handoff rules. A visitor does not get a different story than someone who texted you.",
  },
];

export function ChannelsSection() {
  return (
    <Section id="channels">
      <SectionIntro
        eyebrow="Same answer, whichever app they used"
        title="One thread of context. A person when it needs one."
      >
        The agent does not restart the conversation because the customer switched apps. When a question is outside the rules you set, your team gets the chat with what was already said.
      </SectionIntro>
      <div className="grid gap-4 md:grid-cols-3">
        {coverage.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title}>
              <CardHeader>
                <Icon aria-hidden />
                <CardTitle>
                  <h3>{item.title}</h3>
                </CardTitle>
                <CardDescription>{item.body}</CardDescription>
              </CardHeader>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
