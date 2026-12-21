import { BookButton } from "@/components/landing/BookButton";
import { ChannelDemo } from "@/components/landing/ChannelDemo";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

export function Hero() {
  return (
    <section className="scroll-mt-20">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 md:px-6 md:py-16 lg:grid-cols-2 lg:items-start lg:py-20">
        <div className="flex flex-col gap-6">
          <p className="text-sm font-medium text-muted-foreground">
            For businesses drowning in WhatsApp, Instagram DMs, and web inquiries
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-5xl md:leading-[1.1]">
            Sales, support, care, and reminders. Answered 24/7 on WhatsApp, Instagram, and your site.
          </h1>
          <p className="max-w-xl text-base leading-7 text-pretty text-muted-foreground md:text-lg md:leading-8">
            Someone writes at 11pm, or five people write during a rush. They get a straight reply that qualifies the lead, answers the usual question, or books the next step. You do not add a person to sit in the inbox.
          </p>
          <div className="flex flex-col items-start gap-2">
            <BookButton />
            <p className="max-w-md text-sm leading-6 text-muted-foreground">
              15-minute live walkthrough. We will map your first agent and show it working on your channel.
            </p>
          </div>
        </div>
        <ChannelDemo />
      </div>
      <div className="mx-auto w-full max-w-6xl px-5 pb-12 md:px-6 md:pb-16">
        <Empty className="mx-auto aspect-video w-full max-w-3xl border">
          <EmptyHeader>
            <EmptyTitle>Demo video</EmptyTitle>
            <EmptyDescription>[TODO: add VSL/demo video URL]</EmptyDescription>
          </EmptyHeader>
        </Empty>
      </div>
    </section>
  );
}
