import { BookButton, WhatsAppButton } from "@/components/landing/BookButton";
import { ChannelDemo } from "@/components/landing/ChannelDemo";
import { ChannelDot, type ChannelId } from "@/components/landing/ChannelDot";
import { DEMO_VIDEO_URL } from "@/lib/config";

const channels: { id: ChannelId; label: string }[] = [
  { id: "whatsapp", label: "WhatsApp" },
  { id: "instagram", label: "Instagram" },
  { id: "web", label: "Web" },
];

export function Hero() {
  return (
    <section className="scroll-mt-20">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-12 md:px-6 md:py-16 lg:grid-cols-2 lg:py-20">
        <div className="flex flex-col gap-6">
          <p className="text-sm font-medium text-muted-foreground">
            For businesses drowning in WhatsApp, Instagram DMs, and web inquiries
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-5xl md:leading-[1.1]">
            Never lose another lead on WhatsApp, Instagram, or your site.
          </h1>
          <p className="max-w-xl text-base leading-7 text-pretty text-muted-foreground md:text-lg md:leading-8">
            Custom agents handle sales, support, customer care, and reminders 24/7. They hand the chat to your team whenever a person needs to step in.
          </p>
          <div className="flex flex-col items-start gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <BookButton />
              <WhatsAppButton />
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground">
              15-minute live walkthrough. We will map your first agent and show it working on your channel.
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
              {channels.map((channel) => (
                <span key={channel.id} className="inline-flex items-center gap-2">
                  <ChannelDot channel={channel.id} />
                  {channel.label}
                </span>
              ))}
              <span aria-hidden className="text-border">
                |
              </span>
              <span>24/7 replies</span>
              <span aria-hidden>·</span>
              <span>Instant human handoff</span>
            </div>
          </div>
        </div>
        <ChannelDemo />
      </div>
      {DEMO_VIDEO_URL ? (
        <div className="mx-auto w-full max-w-6xl px-5 pb-12 md:px-6 md:pb-16">
          <iframe
            src={DEMO_VIDEO_URL}
            title="Actionpackd demo"
            className="mx-auto aspect-video w-full max-w-3xl rounded-xl border border-border"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : null}
    </section>
  );
}
