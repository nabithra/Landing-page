import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { Section, SectionIntro } from "@/components/landing/SectionIntro";

const slots = ["Client result", "Chat screenshot"];

export function ProofSection() {
  return (
    <Section>
      <SectionIntro eyebrow="Proof, when it is real" title="No invented logos, quotes, or percentages.">
        This block stays empty until a client result is actually ours. If you are reading a draft, the boxes below are placeholders, not testimonials.
      </SectionIntro>
      <div className="grid gap-4 md:grid-cols-2">
        {slots.map((slot) => (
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
