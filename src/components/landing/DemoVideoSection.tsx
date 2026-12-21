import { PlayIcon } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { DEMO_VIDEO_URL } from "@/lib/config";

const title = "See an Actionpackd agent handle WhatsApp, Instagram, and Web in 90 seconds";

export function DemoVideoSection() {
  return (
    <section className="bg-card" aria-labelledby="walkthrough-title">
      <div className="mx-auto w-full max-w-6xl px-5 pb-16 md:px-6 md:pb-20">
        <Reveal>
          {DEMO_VIDEO_URL ? (
            <>
              <h2 id="walkthrough-title" className="sr-only">
                {title}
              </h2>
              <iframe
                src={DEMO_VIDEO_URL}
                title={title}
                className="aspect-video w-full rounded-xl border border-border shadow-xs"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </>
          ) : (
            <div className="flex aspect-video w-full flex-col items-center justify-center gap-4 rounded-xl border border-border bg-linear-to-br from-muted to-card px-6 text-center shadow-xs">
              <span
                aria-hidden="true"
                className="flex size-14 items-center justify-center rounded-full bg-card shadow-sm ring-1 ring-border"
              >
                <PlayIcon className="ml-0.5 size-5 fill-foreground text-foreground" />
              </span>
              <h2 id="walkthrough-title" className="max-w-md text-base font-medium text-balance md:text-lg">
                {title}
              </h2>
              <Badge variant="outline">TODO: Add DEMO_VIDEO_URL in src/lib/config.ts</Badge>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
