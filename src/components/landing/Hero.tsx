import { BookButton, WhatsAppButton } from "@/components/landing/BookButton";
import { ChannelDemo } from "@/components/landing/ChannelDemo";
import { ChannelIcon, type ChannelId } from "@/components/landing/ChannelIcon";
import { FadeIn } from "@/components/motion/reveal";
import { Separator } from "@/components/ui/separator";

const channels: { id: ChannelId; label: string }[] = [
  { id: "whatsapp", label: "WhatsApp" },
  { id: "instagram", label: "Instagram" },
  { id: "web", label: "Web" },
];

export function Hero() {
  return (
    <section className="scroll-mt-20 bg-card">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-12 md:px-6 md:py-16 lg:grid-cols-2 lg:gap-12 lg:py-20">
        <div className="flex flex-col gap-6">
          <FadeIn>
            <p className="font-mono text-xs font-medium text-caption">
              For businesses drowning in WhatsApp, Instagram DMs, and web inquiries
            </p>
          </FadeIn>
          <FadeIn delay={0.06}>
            <h1 className="text-4xl font-semibold text-balance md:text-5xl md:leading-[1.08]">
              Never lose another lead on WhatsApp, Instagram, or your site.
            </h1>
          </FadeIn>
          <FadeIn delay={0.12}>
            <p className="max-w-xl text-base leading-7 text-pretty text-muted-foreground md:text-lg md:leading-8">
              Custom agents handle sales, support, customer care, and reminders 24/7. They hand the chat to your team whenever a person needs to step in.
            </p>
          </FadeIn>
          <FadeIn delay={0.18}>
            <div className="flex flex-col items-start gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <BookButton />
                <WhatsAppButton />
              </div>
              <p className="max-w-md text-sm leading-6 text-muted-foreground">
                15-minute live walkthrough. We will map your first agent and show it working on your channel.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.24}>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
              {channels.map((channel) => (
                <span key={channel.id} className="inline-flex items-center gap-2 font-medium">
                  <ChannelIcon channel={channel.id} />
                  {channel.label}
                </span>
              ))}
              <Separator orientation="vertical" className="mx-1 h-4" />
              <span className="text-muted-foreground">24/7 replies</span>
              <span aria-hidden="true" className="text-border">
                ·
              </span>
              <span className="text-muted-foreground">Instant human handoff</span>
            </div>
          </FadeIn>
        </div>
        <FadeIn delay={0.12}>
          <ChannelDemo />
        </FadeIn>
      </div>
    </section>
  );
}
