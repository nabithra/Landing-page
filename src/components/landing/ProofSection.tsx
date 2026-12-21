import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { Section, SectionIntro } from "@/components/landing/SectionIntro";
import { SHOW_CLIENT_PROOF } from "@/lib/config";

const verticals = [
  {
    title: "Clinics and healthcare",
    body: "A patient asks to move Thursday. The agent offers the open slots and books one, then hands the chat over if they need to speak to the clinic.",
  },
  {
    title: "Real estate",
    body: "Someone asks the price and whether Saturday viewings are open. The agent answers from the listing and books the visit.",
  },
  {
    title: "Boutiques and retail",
    body: "A customer asks if the piece is in stock and when it can arrive. The agent answers from your catalog and passes a refund to your team.",
  },
  {
    title: "Local services",
    body: "The day before a job, the agent confirms the time. If they cannot make it, it offers the next open slot.",
  },
];

const proofSlots = ["Client result", "Chat screenshot"];

function ClientProof() {
  return (
    <Section>
      <SectionIntro eyebrow="Proof, when it is real" title="No invented logos, quotes, or percentages.">
        This block stays empty until a client result is actually ours.
      </SectionIntro>
      <div className="grid gap-4 md:grid-cols-2">
        {proofSlots.map((slot) => (
          <Empty key={slot} className="min-h-44 border">
            <EmptyHeader>
              <EmptyTitle>{slot}</EmptyTitle>
              <EmptyDescription>
                [TODO: replace with real client result / screenshot]
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ))}
      </div>
    </Section>
  );
}

export function ProofSection() {
  if (SHOW_CLIENT_PROOF) return <ClientProof />;

  return (
    <Section>
      <SectionIntro
        eyebrow="The same jobs, in the inboxes we see every week"
        title="Built for businesses that live in DMs."
      >
        One concrete workflow for each kind of business. Not a slogan. The thing the agent actually does.
      </SectionIntro>
      <div className="grid gap-4 sm:grid-cols-2">
        {verticals.map((vertical) => (
          <Card key={vertical.title}>
            <CardHeader>
              <CardTitle>
                <h3>{vertical.title}</h3>
              </CardTitle>
              <CardDescription>{vertical.body}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </Section>
  );
}
